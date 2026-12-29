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
  type Timestamp,
} from 'firebase/firestore';
import { getFirebase } from './firebaseApp';
import { DEFAULT_DEADLINES, DEFAULT_FORMS, isValidHttpUrl } from './adminStore';
import type { AdminLocks, CommandCenterState, StoreAnnouncement, TeamQueryRecord, TeamRecord } from './adminStore';
import { trackById, trackHasDepartment } from './tracks';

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
  const trackId = trackById(raw.trackId) ? raw.trackId : null;
  const problemStatement =
    typeof raw.problemStatement === 'string' && trackHasDepartment(trackId, raw.problemStatement)
      ? raw.problemStatement
      : null;
  return {
    teamCode: raw.teamCode,
    teamName: raw.teamName ?? '',
    leadName: raw.leadName ?? '',
    leadEmail: raw.leadEmail ?? '',
    trackId,
    problemStatement,
    problemStatementFinalized: Boolean(raw.problemStatementFinalized && trackId && problemStatement),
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

function withTimeout<T>(promise: Promise<T>, ms: number, label: string): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const id = window.setTimeout(() => reject(new Error(`${label} timed out. Check your Wi-Fi and try again.`)), ms);
    promise.then(
      (value) => {
        window.clearTimeout(id);
        resolve(value);
      },
      (err) => {
        window.clearTimeout(id);
        reject(err);
      },
    );
  });
}

function fromFsValue(v: Record<string, unknown> | undefined): unknown {
  if (!v) return null;
  if ('stringValue' in v) return v.stringValue;
  if ('booleanValue' in v) return v.booleanValue;
  if ('nullValue' in v) return null;
  if ('integerValue' in v) return Number(v.integerValue);
  if ('doubleValue' in v) return Number(v.doubleValue);
  if ('arrayValue' in v) {
    const arr = (v.arrayValue as { values?: Record<string, unknown>[] } | undefined)?.values ?? [];
    return arr.map((item) => fromFsValue(item));
  }
  if ('mapValue' in v) {
    const fields = (v.mapValue as { fields?: Record<string, Record<string, unknown>> } | undefined)?.fields ?? {};
    const out: Record<string, unknown> = {};
    for (const [k, val] of Object.entries(fields)) out[k] = fromFsValue(val);
    return out;
  }
  return null;
}

async function fetchTeamViaRest(user: User, projectId: string): Promise<TeamRecord | null> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), 7000);
  try {
    const token = await user.getIdToken();
    const useEmail = Boolean(user.emailVerified && user.email);
    const res = await fetch(
      `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(projectId)}/databases/(default)/documents:runQuery`,
      {
        method: 'POST',
        signal: controller.signal,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          structuredQuery: {
            from: [{ collectionId: 'teams' }],
            where: {
              compositeFilter: {
                op: 'AND',
                filters: [
                  {
                    fieldFilter: {
                      field: { fieldPath: useEmail ? 'leadEmail' : 'leadUid' },
                      op: 'EQUAL',
                      value: { stringValue: useEmail ? user.email!.toLowerCase() : user.uid },
                    },
                  },
                  {
                    fieldFilter: {
                      field: { fieldPath: 'disabled' },
                      op: 'EQUAL',
                      value: { booleanValue: false },
                    },
                  },
                ],
              },
            },
            limit: 1,
          },
        }),
      },
    );
    if (!res.ok) throw new Error(`Server returned ${res.status} while checking your team.`);
    const rows = (await res.json()) as Array<{ document?: { fields?: Record<string, Record<string, unknown>> } }>;
    const docFields = rows.find((r) => r.document?.fields)?.document?.fields;
    if (!docFields) return null;
    const raw: Record<string, unknown> = {};
    for (const [k, val] of Object.entries(docFields)) raw[k] = fromFsValue(val);
    return toTeam(raw);
  } finally {
    window.clearTimeout(timer);
  }
}

async function fetchTeamOnce(teamQuery: Query<DocumentData>, user: User, projectId: string): Promise<TeamRecord | null> {
  try {
    const snap = await withTimeout(getDocsFromServer(teamQuery), 6000, 'Checking your team');
    return snap.empty ? null : toTeam(snap.docs[0].data({ serverTimestamps: 'estimate' }));
  } catch (err) {
    // Campus/mobile Wi-Fi often blocks Firestore WebChannel; fall back to local cache then plain HTTPS REST.
    const cached = await getDocs(teamQuery).catch(() => null);
    if (cached && !cached.empty) return toTeam(cached.docs[0].data({ serverTimestamps: 'estimate' }));
    if (projectId && projectId !== 'demo-agentron') {
      return await fetchTeamViaRest(user, projectId);
    }
    const code = (err as { code?: string })?.code ?? '';
    if (code === 'unavailable' || code === 'failed-precondition') {
      return null;
    }
    throw err;
  }
}

export function hasSignedInUser(): boolean {
  return current !== null;
}

async function loadUser(user: User | null, patch: Patch) {
  const { db } = getFirebase();
  const projectId = db.app.options.projectId ?? '';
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

  let loadedTeam: TeamRecord | null = null;
  try {
    const [team, boardSnap] = await Promise.all([
      fetchTeamOnce(teamQuery, user, projectId),
      withTimeout(getDocFromServer(boardDocRef), 4500, 'board').catch(() => getDoc(boardDocRef).catch(() => null)),
    ]);
    if (run !== authRun) return;
    loadedTeam = team;

    applyBoard(boardSnap?.exists() ? boardSnap.data() : {}, patch);

    if (!team) {
      patch({ status: 'no-team', team: null, error: null });
    } else {
      patch({
        status: 'ready',
        team,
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
        if (run === authRun && !loadedTeam) patch({ status: 'no-team', team: null, error: err.message });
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
