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
  getDoc,
  getDocFromServer,
  getDocs,
  getDocsFromServer,
  limit,
  onSnapshot,
  query,
  serverTimestamp,
  updateDoc,
  where,
  type DocumentData,
  type Query,
  type QuerySnapshot,
  type Timestamp,
} from 'firebase/firestore';
import { getFirebase } from './firebaseApp';
import { DEFAULT_DEADLINES, DEFAULT_FORMS, isValidHttpUrl } from './adminStore';
import type { AdminLocks, CommandCenterState, StoreAnnouncement, TeamQueryRecord, TeamRecord } from './adminStore';
import { trackById } from './tracks';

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

function toTeam(raw: DocumentData): TeamRecord {
  return {
    teamCode: raw.teamCode,
    teamName: raw.teamName ?? '',
    leadName: raw.leadName ?? '',
    leadEmail: raw.leadEmail ?? '',
    trackId: trackById(raw.trackId) ? raw.trackId : null,
    room: raw.room || 'Assigned at check-in',
    desk: raw.desk || '—',
    checkInStatus: raw.checkInStatus === 'Checked In' ? 'Checked In' : 'Pending',
    disabled: raw.disabled === true,
    members: Array.isArray(raw.members) ? raw.members : [],
  };
}

const DEFAULT_LOCKS: AdminLocks = {
  trackSelectionLocked: false,
  pptSubmissionLocked: false,
  finalSubmissionLocked: false,
  submissionsLocked: false,
};

let current: User | null = null;
let stopData: (() => void)[] = [];
let authRun = 0;
let activePatch: Patch | null = null;
let inflightLoad: Promise<void> | null = null;

function stopAll() {
  stopData.forEach((fn) => fn());
  stopData = [];
}

function applyBoard(raw: DocumentData, patch: Patch) {
  patch({
    locks: { ...DEFAULT_LOCKS, ...(raw.locks ?? {}) },
    announcements: Array.isArray(raw.announcements)
      ? (raw.announcements as StoreAnnouncement[]).filter((a) => a.published !== false)
      : [],
    // Only ever open web links, whatever ends up in the board doc; fall back to the default forms.
    forms: {
      ppt: isValidHttpUrl(raw.forms?.ppt ?? '') ? raw.forms.ppt.trim() : DEFAULT_FORMS.ppt,
      final: isValidHttpUrl(raw.forms?.final ?? '') ? raw.forms.final.trim() : DEFAULT_FORMS.final,
    },
    deadlines: { ...DEFAULT_DEADLINES, ...(raw.deadlines ?? {}) },
  });
}

async function fetchTeamOnce(teamQuery: Query<DocumentData>): Promise<QuerySnapshot<DocumentData>> {
  try {
    return await getDocsFromServer(teamQuery);
  } catch (err) {
    const code = (err as { code?: string })?.code ?? '';
    if (code === 'unavailable' || code === 'failed-precondition') {
      return await getDocs(teamQuery);
    }
    throw err;
  }
}

export function hasSignedInUser(): boolean {
  return current !== null;
}

async function loadUser(user: User | null, patch: Patch) {
  const { db } = getFirebase();
  const run = ++authRun;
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

  const boardDocRef = doc(db, 'board', 'live');

  try {
    const [teamSnap, boardSnap] = await Promise.all([
      fetchTeamOnce(teamQuery),
      getDocFromServer(boardDocRef).catch(() => getDoc(boardDocRef).catch(() => null)),
    ]);
    if (run !== authRun) return;

    applyBoard(boardSnap?.exists() ? boardSnap.data() : {}, patch);

    if (teamSnap.empty) {
      patch({ status: 'no-team', team: null, error: null });
    } else {
      patch({
        status: 'ready',
        team: toTeam(teamSnap.docs[0].data({ serverTimestamps: 'estimate' })),
        error: null,
      });
    }
  } catch (err) {
    if (run !== authRun) return;
    const msg = err instanceof Error ? err.message : String(err);
    patch({ status: 'no-team', team: null, error: msg });
    return;
  }

  stopData.push(
    onSnapshot(
      teamQuery,
      (snap) => {
        if (run !== authRun) return;
        if (!snap.empty) {
          patch({ status: 'ready', team: toTeam(snap.docs[0].data({ serverTimestamps: 'estimate' })) });
        } else if (!snap.metadata.fromCache) {
          patch({ status: 'no-team', team: null });
        }
      },
      (err) => {
        if (run === authRun) patch({ status: 'no-team', team: null, error: err.message });
      },
    ),
  );

  stopData.push(
    onSnapshot(
      boardDocRef,
      (snap) => {
        if (run === authRun && snap.exists()) applyBoard(snap.data(), patch);
      },
      (err) => {
        if (run === authRun) patch({ error: err.message });
      },
    ),
  );

  stopData.push(
    onSnapshot(
      query(collection(db, 'queries'), where('authorUid', '==', user.uid)),
      (snap) => {
        if (run !== authRun) return;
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
      () => {
        if (run === authRun) patch({ queries: [] });
      },
    ),
  );
}

export async function ensureLoaded() {
  if (inflightLoad) {
    await inflightLoad;
    return;
  }
  if (activePatch) await startUserLoad(getFirebase().auth.currentUser, activePatch);
}

function startUserLoad(user: User | null, patch: Patch): Promise<void> {
  const task = loadUser(user, patch).finally(() => {
    if (inflightLoad === task) inflightLoad = null;
  });
  inflightLoad = task;
  return task;
}

export function start(patch: Patch) {
  activePatch = patch;
  onAuthStateChanged(getFirebase().auth, (user) => {
    void startUserLoad(user, patch);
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
