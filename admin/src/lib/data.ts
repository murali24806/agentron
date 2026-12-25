import { useEffect, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  writeBatch,
  type DocumentData,
} from 'firebase/firestore';
import { getFirebase } from './firebase';
import {
  DEFAULT_DEADLINES,
  DEFAULT_LOCKS,
  type Announcement,
  type BoardDoc,
  type Locks,
  type ProblemStatement,
  type QueryDoc,
  type QueryStatus,
  type StaffDoc,
  type StaffRole,
  type TeamDoc,
} from './types';

// ---------- reading ----------

export function useAuthUser(): User | null | undefined {
  const [user, setUser] = useState<User | null | undefined>(undefined);
  useEffect(() => onAuthStateChanged(getFirebase().auth, setUser), []);
  return user;
}

type Loadable<T> = { data: T; loading: boolean; error: string | null };

function useLive<T>(subscribe: (set: (v: T) => void, fail: (e: Error) => void) => () => void, initial: T, deps: unknown[]): Loadable<T> {
  const [state, setState] = useState<Loadable<T>>({ data: initial, loading: true, error: null });
  useEffect(() => {
    setState((s) => ({ ...s, loading: true }));
    return subscribe(
      (data) => setState({ data, loading: false, error: null }),
      (e) => setState((s) => ({ ...s, loading: false, error: e.message })),
    );
  }, deps);
  return state;
}

export function useStaffRecord(uid: string | null): Loadable<StaffDoc | null> {
  return useLive<StaffDoc | null>(
    (set, fail) => {
      if (!uid) {
        set(null);
        return () => {};
      }
      return onSnapshot(
        doc(getFirebase().db, 'admins', uid),
        (snap) => set(snap.exists() ? ({ uid, ...(snap.data() as Omit<StaffDoc, 'uid'>) }) : null),
        fail,
      );
    },
    null,
    [uid],
  );
}

export function useTeams(): Loadable<TeamDoc[]> {
  return useLive<TeamDoc[]>(
    (set, fail) =>
      onSnapshot(
        query(collection(getFirebase().db, 'teams'), orderBy('teamCode')),
        (snap) => set(snap.docs.map((d) => d.data() as TeamDoc)),
        fail,
      ),
    [],
    [],
  );
}

export function useBoard(): Loadable<BoardDoc | null> {
  return useLive<BoardDoc | null>(
    (set, fail) =>
      onSnapshot(
        doc(getFirebase().db, 'board', 'live'),
        (snap) => set(snap.exists() ? normaliseBoard(snap.data()) : null),
        fail,
      ),
    null,
    [],
  );
}

export function useDraftProblems(): Loadable<ProblemStatement[]> {
  return useLive<ProblemStatement[]>(
    (set, fail) =>
      onSnapshot(
        doc(getFirebase().db, 'secret', 'problems'),
        (snap) => set(snap.exists() ? ((snap.data().items as ProblemStatement[]) ?? []) : []),
        fail,
      ),
    [],
    [],
  );
}

export function useQueries(): Loadable<QueryDoc[]> {
  return useLive<QueryDoc[]>(
    (set, fail) =>
      onSnapshot(
        query(collection(getFirebase().db, 'queries'), orderBy('createdAt', 'desc')),
        (snap) => set(snap.docs.map((d) => ({ ...(d.data() as Omit<QueryDoc, 'id'>), id: d.id }))),
        fail,
      ),
    [],
    [],
  );
}

export function useStaffList(enabled: boolean): Loadable<StaffDoc[]> {
  return useLive<StaffDoc[]>(
    (set, fail) => {
      if (!enabled) {
        set([]);
        return () => {};
      }
      return onSnapshot(
        collection(getFirebase().db, 'admins'),
        (snap) => set(snap.docs.map((d) => ({ ...(d.data() as Omit<StaffDoc, 'uid'>), uid: d.id }))),
        fail,
      );
    },
    [],
    [enabled],
  );
}

function normaliseBoard(raw: DocumentData): BoardDoc {
  return {
    locks: { ...DEFAULT_LOCKS, ...(raw.locks ?? {}) },
    deadlines: { ...DEFAULT_DEADLINES, ...(raw.deadlines ?? {}) },
    announcements: Array.isArray(raw.announcements) ? raw.announcements : [],
    problemStatements: Array.isArray(raw.problemStatements) ? raw.problemStatements : [],
    problemIds: Array.isArray(raw.problemIds) ? raw.problemIds : [],
    problemsReleased: raw.problemsReleased === true,
  };
}

// ---------- writing ----------

const db = () => getFirebase().db;
const boardRef = () => doc(db(), 'board', 'live');

export async function initialiseBoard(): Promise<'created' | 'exists'> {
  const snap = await getDoc(boardRef());
  if (snap.exists()) return 'exists';
  const fresh: BoardDoc & { updatedAt: unknown } = {
    locks: DEFAULT_LOCKS,
    deadlines: DEFAULT_DEADLINES,
    announcements: [],
    problemStatements: [],
    problemIds: [],
    problemsReleased: false,
    updatedAt: serverTimestamp(),
  };
  await setDoc(boardRef(), fresh);
  return 'created';
}

export function updateLocks(patch: Partial<Locks>) {
  const fields: Record<string, unknown> = { updatedAt: serverTimestamp() };
  for (const [k, v] of Object.entries(patch)) fields[`locks.${k}`] = v;
  return updateDoc(boardRef(), fields);
}

export function updateDeadlines(deadlines: BoardDoc['deadlines']) {
  return updateDoc(boardRef(), { deadlines, updatedAt: serverTimestamp() });
}

export function saveAnnouncements(announcements: Announcement[]) {
  return updateDoc(boardRef(), { announcements, updatedAt: serverTimestamp() });
}

export function saveDraftProblems(items: ProblemStatement[]) {
  return setDoc(doc(db(), 'secret', 'problems'), { items, updatedAt: serverTimestamp() });
}

export function releaseProblems(items: ProblemStatement[]) {
  return updateDoc(boardRef(), {
    problemStatements: items,
    problemIds: items.map((p) => p.id),
    problemsReleased: true,
    updatedAt: serverTimestamp(),
  });
}

export function withdrawProblems() {
  return updateDoc(boardRef(), {
    problemStatements: [],
    problemIds: [],
    problemsReleased: false,
    updatedAt: serverTimestamp(),
  });
}

export function updateTeam(teamCode: string, patch: Partial<TeamDoc>) {
  return updateDoc(doc(db(), 'teams', teamCode), patch as DocumentData);
}

export function setCheckIn(teamCode: string, checkedIn: boolean) {
  return updateDoc(doc(db(), 'teams', teamCode), {
    checkInStatus: checkedIn ? 'Checked In' : 'Pending',
    checkedInAt: checkedIn ? serverTimestamp() : null,
  });
}

export function deleteTeam(teamCode: string) {
  return deleteDoc(doc(db(), 'teams', teamCode));
}

/** Writes teams in batches of 400 (Firestore allows 500 writes per batch). Existing codes are overwritten. */
export async function writeTeams(teams: TeamDoc[]) {
  for (let i = 0; i < teams.length; i += 400) {
    const batch = writeBatch(db());
    for (const team of teams.slice(i, i + 400)) batch.set(doc(db(), 'teams', team.teamCode), team);
    await batch.commit();
  }
}

export function replyToQuery(id: string, adminReply: string | null, status: QueryStatus) {
  return updateDoc(doc(db(), 'queries', id), { adminReply, status, updatedAt: serverTimestamp() });
}

export function upsertStaff(uid: string, email: string, name: string, role: StaffRole) {
  return setDoc(doc(db(), 'admins', uid), { email: email.trim().toLowerCase(), name: name.trim(), role });
}

export function removeStaff(uid: string) {
  return deleteDoc(doc(db(), 'admins', uid));
}

export async function exportBackup(): Promise<string> {
  const [teams, queries, board, secret] = await Promise.all([
    getDocs(collection(db(), 'teams')),
    getDocs(collection(db(), 'queries')),
    getDoc(boardRef()),
    getDoc(doc(db(), 'secret', 'problems')),
  ]);
  const plain = (v: unknown): unknown =>
    JSON.parse(
      JSON.stringify(v, (_k, value) =>
        value && typeof value === 'object' && typeof (value as { toDate?: unknown }).toDate === 'function'
          ? (value as { toDate: () => Date }).toDate().toISOString()
          : value,
      ),
    );
  return JSON.stringify(
    {
      exportedAt: new Date().toISOString(),
      board: plain(board.data() ?? null),
      draftProblems: plain(secret.data() ?? null),
      teams: teams.docs.map((d) => plain(d.data())),
      queries: queries.docs.map((d) => plain({ id: d.id, ...d.data() })),
    },
    null,
    2,
  );
}
