// Everything that talks to Firebase. Loaded on demand (only on /login and /team), so the
// public pages never download the Firebase SDK.
import {
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import {
  addDoc,
  collection,
  doc,
  limit,
  onSnapshot,
  query,
  serverTimestamp,
  updateDoc,
  where,
  type DocumentData,
  type Timestamp,
} from 'firebase/firestore';
import { getFirebase } from './firebaseApp';
import type {
  AdminLocks,
  CommandCenterState,
  ProblemStatement,
  StoreAnnouncement,
  SubmissionEntry,
  TeamQueryRecord,
  TeamRecord,
} from './adminStore';

type Patch = (patch: Partial<CommandCenterState>) => void;

const STAMP = new Intl.DateTimeFormat('en-IN', {
  month: 'short',
  day: 'numeric',
  hour: 'numeric',
  minute: '2-digit',
  timeZone: 'Asia/Kolkata',
});

function stamp(ts: Timestamp | null | undefined): string {
  return ts && typeof ts.toDate === 'function' ? STAMP.format(ts.toDate()) : '';
}

function toSubmission(raw: DocumentData | undefined): SubmissionEntry {
  if (!raw || raw.status !== 'Submitted') return { url: raw?.url ?? '', submittedAt: null, status: 'Not Submitted' };
  return { url: raw.url ?? '', submittedAt: stamp(raw.submittedAt) || 'just now', status: 'Submitted' };
}

function toTeam(raw: DocumentData): TeamRecord {
  return {
    teamCode: raw.teamCode,
    teamName: raw.teamName ?? '',
    leadName: raw.leadName ?? '',
    leadEmail: raw.leadEmail ?? '',
    track: raw.track ?? 'Agentic AI',
    room: raw.room || 'Assigned at check-in',
    desk: raw.desk || '—',
    checkInStatus: raw.checkInStatus === 'Checked In' ? 'Checked In' : 'Pending',
    disabled: raw.disabled === true,
    members: Array.isArray(raw.members) ? raw.members : [],
    selectedProblemId: raw.selectedProblemId ?? null,
    pptSubmission: toSubmission(raw.pptSubmission),
    driveSubmission: toSubmission(raw.driveSubmission),
    githubSubmission: toSubmission(raw.githubSubmission),
  };
}

const DEFAULT_LOCKS: AdminLocks = {
  problemSelectionLocked: false,
  pptSubmissionLocked: false,
  finalSubmissionLocked: false,
  submissionsLocked: false,
};

let current: User | null = null;
let stopData: (() => void)[] = [];

function stopAll() {
  stopData.forEach((fn) => fn());
  stopData = [];
}

export function start(patch: Patch) {
  const { auth, db } = getFirebase();

  onAuthStateChanged(auth, (user) => {
    stopAll();
    current = user;
    if (!user) {
      patch({ status: 'signed-out', authEmail: null, team: null, queries: [], error: null });
      return;
    }
    patch({ status: 'loading', authEmail: user.email, error: null });

    // Google accounts come back verified and match on leadEmail. Password logins made by an
    // organiser are unverified and match on leadUid instead. The rules enforce the same split.
    const teams = collection(db, 'teams');
    const teamQuery = user.emailVerified && user.email
      ? query(teams, where('leadEmail', '==', user.email.toLowerCase()), where('disabled', '==', false), limit(1))
      : query(teams, where('leadUid', '==', user.uid), where('disabled', '==', false), limit(1));

    let boardReady = false;
    let teamResolved = false;
    const settle = (team: TeamRecord | null) => {
      if (!teamResolved) return;
      if (!team) patch({ status: 'no-team', team: null });
      else if (boardReady) patch({ status: 'ready', team });
      else patch({ team });
    };

    let latestTeam: TeamRecord | null = null;

    stopData.push(
      onSnapshot(
        teamQuery,
        (snap) => {
          teamResolved = true;
          latestTeam = snap.empty ? null : toTeam(snap.docs[0].data({ serverTimestamps: 'estimate' }));
          settle(latestTeam);
        },
        (err) => patch({ status: 'no-team', team: null, error: err.message }),
      ),
    );

    stopData.push(
      onSnapshot(
        doc(db, 'board', 'live'),
        (snap) => {
          const raw = snap.data() ?? {};
          boardReady = true;
          patch({
            locks: { ...DEFAULT_LOCKS, ...(raw.locks ?? {}) },
            announcements: Array.isArray(raw.announcements)
              ? (raw.announcements as StoreAnnouncement[]).filter((a) => a.published !== false)
              : [],
            problemStatements: raw.problemsReleased === true && Array.isArray(raw.problemStatements)
              ? (raw.problemStatements as ProblemStatement[])
              : [],
            problemsReleased: raw.problemsReleased === true,
          });
          settle(latestTeam);
        },
        (err) => {
          boardReady = true;
          patch({ error: err.message });
          settle(latestTeam);
        },
      ),
    );

    stopData.push(
      onSnapshot(
        query(collection(db, 'queries'), where('authorUid', '==', user.uid)),
        (snap) => {
          const rows = snap.docs.map((d) => {
            const raw = d.data({ serverTimestamps: 'estimate' });
            const sortKey = (raw.createdAt as Timestamp | null)?.toMillis?.() ?? Date.now();
            const record: TeamQueryRecord = {
              id: d.id,
              teamCode: raw.teamCode,
              teamName: raw.teamName,
              leadName: raw.leadName,
              category: raw.category,
              priority: raw.priority,
              message: raw.message,
              status: raw.status,
              adminReply: raw.adminReply ?? null,
              createdAt: stamp(raw.createdAt),
              updatedAt: stamp(raw.updatedAt),
            };
            return { record, sortKey };
          });
          rows.sort((a, b) => b.sortKey - a.sortKey);
          patch({ queries: rows.map((r) => r.record) });
        },
        () => patch({ queries: [] }),
      ),
    );
  });
}

export async function signInWithGoogle(): Promise<void> {
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });
  await signInWithPopup(getFirebase().auth, provider);
}

export async function signInWithPassword(email: string, password: string): Promise<void> {
  await signInWithEmailAndPassword(getFirebase().auth, email.trim(), password);
}

export async function signOutLead(): Promise<void> {
  await signOut(getFirebase().auth);
}

/**
 * Firestore resolves a write only once the server confirms it. On a dropped connection that can take a
 * while, but the write is already queued locally and will sync, so stop waiting after a few seconds.
 */
async function commit(write: Promise<unknown>): Promise<'saved' | 'queued'> {
  const result = await Promise.race([
    write.then(() => 'saved' as const),
    new Promise<'queued'>((resolve) => setTimeout(() => resolve('queued'), 8000)),
  ]);
  return result;
}

export async function updateTeam(teamCode: string, fields: Record<string, unknown>) {
  return commit(updateDoc(doc(getFirebase().db, 'teams', teamCode), fields));
}

export function linkPayload(url: string) {
  return { url, submittedAt: serverTimestamp(), status: 'Submitted' };
}

export async function addQuery(fields: Omit<TeamQueryRecord, 'id' | 'createdAt' | 'updatedAt' | 'adminReply' | 'status'>) {
  if (!current) throw new Error('Signed out. Log in again.');
  return commit(
    addDoc(collection(getFirebase().db, 'queries'), {
      ...fields,
      authorUid: current.uid,
      status: 'Open',
      adminReply: null,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    }),
  );
}
