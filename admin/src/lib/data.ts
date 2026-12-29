import { useEffect, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocFromServer,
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
  DEFAULT_FORMS,
  DEFAULT_LOCKS,
  type Announcement,
  type BoardDoc,
  type Locks,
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

export function useStaffRecord(
  uid: string | null,
  email?: string | null,
  emailVerified?: boolean,
): Loadable<StaffDoc | null> & { meta?: string } {
  const [meta, setMeta] = useState<string>('');
  const cleanEmail = email?.trim().toLowerCase() ?? '';
  const state = useLive<StaffDoc | null>(
    (set, fail) => {
      if (!uid) {
        setMeta('no-uid');
        set(null);
        return () => {};
      }
      const { db } = getFirebase();
      const uidRef = doc(db, 'admins', uid);
      const inviteRef = cleanEmail && emailVerified ? doc(db, 'staffInvites', cleanEmail) : null;
      let active = true;
      let unsubUid: (() => void) | null = null;
      let unsubInvite: (() => void) | null = null;
      let uidRecord: StaffDoc | null = null;
      let inviteRecord: StaffDoc | null = null;

      const emit = (source: string) => {
        if (!active) return;
        setMeta(`${source}:uid=${Boolean(uidRecord)},invite=${Boolean(inviteRecord)}`);
        set(uidRecord ?? inviteRecord);
      };

      Promise.all([
        getDocFromServer(uidRef),
        inviteRef ? getDocFromServer(inviteRef) : Promise.resolve(null),
      ])
        .then(([uidFresh, inviteFresh]) => {
          if (!active) return;
          uidRecord = uidFresh.exists()
            ? { uid, ...(uidFresh.data() as Omit<StaffDoc, 'uid'>), source: 'uid' }
            : null;
          inviteRecord = inviteFresh?.exists()
            ? { uid, ...(inviteFresh.data() as Omit<StaffDoc, 'uid'>), source: 'invite' }
            : null;
          emit('server');

          unsubUid = onSnapshot(
            uidRef,
            (snap) => {
              if (!active) return;
              if (snap.exists()) {
                uidRecord = { uid, ...(snap.data() as Omit<StaffDoc, 'uid'>), source: 'uid' };
                emit(`live(cache=${snap.metadata.fromCache})`);
              } else if (!snap.metadata.fromCache) {
                uidRecord = null;
                emit('live(server)');
              }
            },
            fail,
          );

          if (inviteRef) {
            unsubInvite = onSnapshot(
              inviteRef,
              (snap) => {
                if (!active) return;
                if (snap.exists()) {
                  inviteRecord = { uid, ...(snap.data() as Omit<StaffDoc, 'uid'>), source: 'invite' };
                  emit(`live(cache=${snap.metadata.fromCache})`);
                } else if (!snap.metadata.fromCache) {
                  inviteRecord = null;
                  emit('live(server)');
                }
              },
              fail,
            );
          }
        })
        .catch((err) => {
          if (!active) return;
          const msg = err instanceof Error ? err.message : String(err);
          setMeta(`server-err:${msg}`);
          fail(err instanceof Error ? err : new Error(msg));
        });

      return () => {
        active = false;
        unsubUid?.();
        unsubInvite?.();
      };
    },
    null,
    [uid, cleanEmail, Boolean(emailVerified)],
  );
  return { ...state, meta };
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
      const firestore = getFirebase().db;
      let uidRows: StaffDoc[] | null = null;
      let inviteRows: StaffDoc[] | null = null;
      const emit = () => {
        if (uidRows !== null && inviteRows !== null) {
          set([...uidRows, ...inviteRows]);
        }
      };
      const u1 = onSnapshot(
        collection(firestore, 'admins'),
        (snap) => {
          uidRows = snap.docs.map((d) => ({ ...(d.data() as Omit<StaffDoc, 'uid'>), uid: d.id, source: 'uid' as const }));
          emit();
        },
        fail,
      );
      const u2 = onSnapshot(
        collection(firestore, 'staffInvites'),
        (snap) => {
          inviteRows = snap.docs.map((d) => ({ ...(d.data() as Omit<StaffDoc, 'uid'>), uid: d.id, source: 'invite' as const }));
          emit();
        },
        fail,
      );
      return () => {
        u1();
        u2();
      };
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
    forms: { ppt: raw.forms?.ppt || DEFAULT_FORMS.ppt, final: raw.forms?.final || DEFAULT_FORMS.final },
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
    forms: DEFAULT_FORMS,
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
  const publicItems = announcements
    .filter((a) => a.published && a.showOnHome)
    .map((a) => ({
      id: a.id,
      tag: a.tag,
      title: a.title,
      summary: a.summary,
      meta: a.meta,
      accent: a.accent,
      showRegister: Boolean(a.showRegister),
    }));
  const batch = writeBatch(db());
  batch.update(boardRef(), { announcements, updatedAt: serverTimestamp() });
  batch.set(doc(db(), 'board', 'public'), { announcements: publicItems, updatedAt: serverTimestamp() });
  return batch.commit();
}

export function updateForms(forms: BoardDoc['forms']) {
  return updateDoc(boardRef(), { forms, updatedAt: serverTimestamp() });
}

function commitWrite(write: Promise<unknown>, ms = 5000): Promise<void> {
  return Promise.race([
    write.then(() => undefined),
    new Promise<void>((resolve) => setTimeout(resolve, ms)),
  ]);
}

export function updateTeam(teamCode: string, patch: Partial<TeamDoc>) {
  return commitWrite(updateDoc(doc(db(), 'teams', teamCode), patch as DocumentData));
}

export function setCheckIn(teamCode: string, checkedIn: boolean) {
  return commitWrite(
    updateDoc(doc(db(), 'teams', teamCode), {
      checkInStatus: checkedIn ? 'Checked In' : 'Pending',
      checkedInAt: checkedIn ? serverTimestamp() : null,
    }),
  );
}

export function deleteTeam(teamCode: string) {
  return deleteDoc(doc(db(), 'teams', teamCode));
}

/** Writes new teams and patches existing teams in batches of 400 (Firestore limit is 500 per batch). */
export async function saveImportedTeams(create: TeamDoc[], updates: { teamCode: string; patch: Partial<TeamDoc> }[]) {
  const ops: Array<{ kind: 'set'; team: TeamDoc } | { kind: 'update'; teamCode: string; patch: Partial<TeamDoc> }> = [
    ...create.map((team) => ({ kind: 'set' as const, team })),
    ...updates.map((u) => ({ kind: 'update' as const, ...u })),
  ];
  for (let i = 0; i < ops.length; i += 400) {
    const batch = writeBatch(db());
    for (const op of ops.slice(i, i + 400)) {
      if (op.kind === 'set') batch.set(doc(db(), 'teams', op.team.teamCode), op.team);
      else batch.update(doc(db(), 'teams', op.teamCode), op.patch as DocumentData);
    }
    await batch.commit();
  }
}

export function writeTeams(teams: TeamDoc[]) {
  return saveImportedTeams(teams, []);
}

export function replyToQuery(id: string, adminReply: string | null, status: QueryStatus) {
  return updateDoc(doc(db(), 'queries', id), { adminReply, status, updatedAt: serverTimestamp() });
}

export function inviteStaffByEmail(email: string, name: string, role: StaffRole) {
  const cleanEmail = email.trim().toLowerCase();
  return setDoc(doc(db(), 'staffInvites', cleanEmail), { email: cleanEmail, name: name.trim(), role });
}

export function upsertStaff(uid: string, email: string, name: string, role: StaffRole) {
  return setDoc(doc(db(), 'admins', uid), { email: email.trim().toLowerCase(), name: name.trim(), role });
}

export function removeStaff(staff: Pick<StaffDoc, 'uid' | 'email' | 'source'>) {
  if (staff.source === 'invite') {
    return deleteDoc(doc(db(), 'staffInvites', staff.email.trim().toLowerCase()));
  }
  return deleteDoc(doc(db(), 'admins', staff.uid));
}

export async function exportBackup(): Promise<string> {
  const [teams, queries, board] = await Promise.all([
    getDocs(collection(db(), 'teams')),
    getDocs(collection(db(), 'queries')),
    getDoc(boardRef()),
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
      teams: teams.docs.map((d) => plain(d.data())),
      queries: queries.docs.map((d) => plain({ id: d.id, ...d.data() })),
    },
    null,
    2,
  );
}
