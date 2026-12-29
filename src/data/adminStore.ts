import { useEffect, useSyncExternalStore } from 'react';
import { trackById, trackHasDepartment } from './tracks';

// Team-lead data layer. Data lives in Firestore (see admin/ in this repo for the rules and the
// organiser app). Firebase itself is loaded on demand from ./firebaseSession, only on /login and /team.


export type CheckInStatus = 'Checked In' | 'Pending';

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  isLead: boolean;
  avengerName: string;
  avatarSrc: string;
}

export interface TeamRecord {
  teamCode: string;
  teamName: string;
  leadName: string;
  leadEmail: string;
  /** One of TRACKS (src/data/tracks.ts), picked by the lead; null until they pick. */
  trackId: string | null;
  problemStatement: string | null;
  problemStatementFinalized: boolean;
  room: string;
  desk: string;
  checkInStatus: CheckInStatus;
  disabled: boolean;
  members: TeamMember[];
}

export interface StoreAnnouncement {
  id: string;
  tag: string;
  title: string;
  summary: string;
  meta: string;
  category: 'Theme' | 'Check-In' | 'Evaluation' | 'Submission' | 'Admin Dispatch';
  publishedAt: string;
  published: boolean;
  pinned?: boolean;
  accent: string;
}

export type QueryCategory =
  | 'Technical'
  | 'Wi-Fi & Power'
  | 'Mentor Request'
  | 'Rules & Judging'
  | 'Logistics'
  | 'Others';

export type QueryPriority = 'Normal' | 'High' | 'Urgent';
export type QueryStatus = 'Open' | 'In Progress' | 'Resolved';

export interface TeamQueryRecord {
  id: string;
  teamCode: string;
  teamName: string;
  leadName: string;
  category: QueryCategory;
  priority: QueryPriority;
  message: string;
  status: QueryStatus;
  adminReply: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface AdminLocks {
  trackSelectionLocked: boolean;
  pptSubmissionLocked: boolean;
  finalSubmissionLocked: boolean;
  submissionsLocked?: boolean;
}

export type SessionStatus = 'unconfigured' | 'idle' | 'loading' | 'signed-out' | 'no-team' | 'ready';

export interface CommandCenterState {
  status: SessionStatus;
  authEmail: string | null;
  team: TeamRecord | null;
  announcements: StoreAnnouncement[];
  queries: TeamQueryRecord[];
  locks: AdminLocks;
  /** Submission form links set by the organisers; teams submit there, not on this site. */
  forms: SubmissionForms;
  deadlines: { ppt: string; final: string };
  error: string | null;
}

export interface SubmissionForms {
  ppt: string;
  final: string;
}

// The organisers' submission forms. The admin app can replace them on the live board; until it
// does, these are what teams see. Each has a printed QR in public/assets/submissions/.
export const DEFAULT_FORMS: SubmissionForms = {
  ppt: 'https://script.google.com/macros/s/AKfycbzFrs1pkfZiMHs6786fkP1s3wuVYDxEfr_Kt0S5ZMxSZD_ca7e9Jf1LX6I8U-69oJt_/exec',
  final: 'https://script.google.com/macros/s/AKfycbyNQNyoL2cJwLfse7KT8QAZmPE11h2W8mDL4QGJlMlDo8oYOWE7G24hYJsQA89MOJ1Vrw/exec',
};

export const FORM_QR: Record<string, string> = {
  [DEFAULT_FORMS.ppt]: '/assets/submissions/round-1-form-qr.jpeg',
  [DEFAULT_FORMS.final]: '/assets/submissions/round-2-form-qr.jpeg',
};

export const DEFAULT_DEADLINES = {
  ppt: '2026-12-29T18:00:00+05:30',
  final: '2026-12-30T05:00:00+05:30',
};

export interface ScheduleMilestone {
  day: 'Dec 29' | 'Dec 30';
  time: string;
  title: string;
  detail: string;
  accent: string;
}

export const TEAM_TIMELINE_MILESTONES: ScheduleMilestone[] = [
  {
    day: 'Dec 29',
    time: '9:00 AM',
    title: 'Check-In',
    detail: 'Report at venue registration desk with valid college ID cards and receive squad badges.',
    accent: '#38BDF8',
  },
  {
    day: 'Dec 29',
    time: '10:00 AM',
    title: 'Start',
    detail: 'Official 24-hour Agentic AI hackathon kickoff and workspace launch.',
    accent: '#FACC15',
  },
  {
    day: 'Dec 29',
    time: '6:30 PM',
    title: 'Idea Evaluation',
    detail: 'Round-1 architecture review with panel mentors (submit your deck on the Round 1 form by 6:00 PM).',
    accent: '#22C55E',
  },
  {
    day: 'Dec 30',
    time: '5:00 AM',
    title: 'Prototype Submission',
    detail: 'Submit your final demo and GitHub repository on the Round 2 form.',
    accent: '#EF4444',
  },
  {
    day: 'Dec 30',
    time: '9:00 AM',
    title: 'Pitching',
    detail: 'Live 3-minute product demonstration and Q&A before the judging panel.',
    accent: '#A855F7',
  },
  {
    day: 'Dec 30',
    time: '10:00 AM',
    title: 'Results',
    detail: 'Final verdict, prize distribution, and closing ceremony at main auditorium.',
    accent: '#FACC15',
  },
];

export const QUERY_CATEGORIES: QueryCategory[] = [
  'Technical',
  'Wi-Fi & Power',
  'Mentor Request',
  'Rules & Judging',
  'Logistics',
  'Others',
];

export const QUERY_PRIORITIES: QueryPriority[] = ['Normal', 'High', 'Urgent'];

export const firebaseConfigured = true;

// ---------- store ----------

let state: CommandCenterState = {
  status: firebaseConfigured ? 'idle' : 'unconfigured',
  authEmail: null,
  team: null,
  announcements: [],
  queries: [],
  locks: {
    trackSelectionLocked: false,
    pptSubmissionLocked: false,
    finalSubmissionLocked: false,
    submissionsLocked: false,
  },
  forms: DEFAULT_FORMS,
  deadlines: DEFAULT_DEADLINES,
  error: null,
};

const listeners = new Set<() => void>();

function patchState(patch: Partial<CommandCenterState>) {
  state = { ...state, ...patch };
  listeners.forEach((fn) => fn());
}

let sessionModule: Promise<typeof import('./firebaseSession')> | null = null;

function session() {
  if (!sessionModule) {
    patchState({ status: 'loading' });
    sessionModule = import('./firebaseSession').then((m) => {
      m.start(patchState);
      return m;
    });
  }
  return sessionModule;
}

/** Live team-lead state. Pass enabled=false on public pages so Firebase is not loaded. */
export function useCommandCenter(enabled = true): CommandCenterState {
  const snapshot = useSyncExternalStore(
    (fn) => {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
    () => state,
  );
  useEffect(() => {
    if (enabled && firebaseConfigured) void session();
  }, [enabled]);
  return snapshot;
}

export function getAuthenticatedTeam(s: CommandCenterState): TeamRecord | null {
  return s.status === 'ready' && s.team && !s.team.disabled ? s.team : null;
}

function waitForSettled(): Promise<CommandCenterState> {
  if (state.status === 'ready' || state.status === 'no-team') {
    return Promise.resolve(state);
  }
  return new Promise((resolve) => {
    let timer = 0;
    const check = () => {
      if (state.status === 'ready' || state.status === 'no-team') {
        window.clearTimeout(timer);
        listeners.delete(check);
        resolve(state);
      }
    };
    timer = window.setTimeout(() => {
      listeners.delete(check);
      resolve({
        ...state,
        status: 'no-team',
        error: state.error || 'Timed out checking your team on the server. Check your Wi-Fi and try again.',
      });
    }, 10000);
    listeners.add(check);
  });
}

// ---------- sign-in ----------

export type LoginResult = { ok: true; team: TeamRecord } | { ok: false; error: string };

function authErrorText(e: unknown): string {
  const code = (e as { code?: string })?.code ?? '';
  if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') return 'Sign-in was cancelled.';
  if (code === 'auth/popup-blocked') return 'Your browser blocked the sign-in window. Allow pop-ups and try again.';
  if (code === 'auth/invalid-credential' || code === 'auth/wrong-password' || code === 'auth/user-not-found' || code === 'auth/invalid-email') {
    return 'Incorrect email or password.';
  }
  if (code === 'auth/too-many-requests') return 'Too many attempts. Wait a minute and try again.';
  if (code === 'auth/network-request-failed') return 'No connection. Check the Wi-Fi and try again.';
  return code ? `Could not sign in (${code}). Try again or ask a coordinator.` : 'Could not sign in. Try again or ask a coordinator.';
}

async function finishSignIn(signIn: () => Promise<void>): Promise<LoginResult> {
  if (!firebaseConfigured) return { ok: false, error: 'Team login is not open yet.' };
  const m = await session();
  patchState({ status: 'loading', error: null });
  try {
    await signIn();
  } catch (e) {
    if (!m.hasSignedInUser()) patchState({ status: 'signed-out', team: null });
    else await Promise.race([m.ensureLoaded(), new Promise<void>((r) => setTimeout(r, 8000))]);
    return { ok: false, error: authErrorText(e) };
  }
  if (state.status === 'loading') {
    await Promise.race([m.ensureLoaded(), new Promise<void>((r) => setTimeout(r, 10000))]);
  }
  const settled = await waitForSettled();
  if (settled.status === 'ready' && settled.team) return { ok: true, team: settled.team };
  const email = settled.authEmail;
  const err = settled.error;
  await m.signOutLead();
  if (err && /timed out|permission|offline|network/i.test(err)) {
    return { ok: false, error: err };
  }
  return {
    ok: false,
    error: email
      ? `No team is registered with ${email}, or its access is paused. Use the team lead's email from the registration form.`
      : 'No team is linked to this login. Contact a coordinator.',
  };
}

export function signInTeamLeadWithGoogle(): Promise<LoginResult> {
  return finishSignIn(async () => (await session()).signInWithGoogle());
}

export function authenticateTeamLead(email: string, password: string): Promise<LoginResult> {
  return finishSignIn(async () => (await session()).signInWithPassword(email, password));
}

export async function logoutTeamLead(): Promise<void> {
  if (!sessionModule) return;
  await (await sessionModule).signOutLead();
}

// ---------- team actions ----------

export type ActionResult = { ok: true; queued: boolean } | { ok: false; error: string };

const PAUSED = "Your team's access is paused. Contact a coordinator.";

function writeErrorText(e: unknown): string {
  const code = (e as { code?: string })?.code ?? '';
  if (code === 'permission-denied') return 'Not saved: this is locked by the organisers or your access changed. Refresh to see the latest.';
  return 'Not saved. Check your connection and try again.';
}

async function guarded(teamCode: string, work: (m: typeof import('./firebaseSession')) => Promise<'saved' | 'queued'>): Promise<ActionResult> {
  const team = state.team;
  if (!team || team.teamCode !== teamCode) return { ok: false, error: 'Team record not found. Log in again.' };
  if (team.disabled) return { ok: false, error: PAUSED };
  try {
    const outcome = await work(await session());
    return { ok: true, queued: outcome === 'queued' };
  } catch (e) {
    return { ok: false, error: writeErrorText(e) };
  }
}

export function updateTeammateNames(teamCode: string, draftNames: Record<string, string>): Promise<ActionResult> {
  const team = state.team;
  if (team) {
    for (const member of team.members) {
      if (member.isLead) continue;
      const trimmed = (draftNames[member.id] ?? member.name).trim();
      if (!trimmed) return Promise.resolve({ ok: false, error: 'Teammate names cannot be empty.' });
      if (trimmed.length > 40) return Promise.resolve({ ok: false, error: 'Teammate names must be 40 characters or fewer.' });
    }
  }
  return guarded(teamCode, (m) =>
    m.updateTeam(teamCode, {
      members: state.team!.members.map((member) =>
        member.isLead ? member : { ...member, name: (draftNames[member.id] ?? member.name).trim() },
      ),
    }),
  );
}

export function selectTeamTrack(teamCode: string, trackId: string): Promise<ActionResult> {
  if (state.locks.trackSelectionLocked) {
    return Promise.resolve({ ok: false, error: 'Track selection is locked by the organisers.' });
  }
  if (state.team?.problemStatementFinalized) {
    return Promise.resolve({ ok: false, error: 'Your problem statement is finalized. Ask an organiser to unlock it before switching tracks.' });
  }
  if (!trackById(trackId)) return Promise.resolve({ ok: false, error: 'That track is not available.' });
  const keepProblem = trackHasDepartment(trackId, state.team?.problemStatement);
  return guarded(teamCode, (m) =>
    m.updateTeam(teamCode, {
      trackId,
      problemStatement: keepProblem ? state.team?.problemStatement ?? null : null,
      problemStatementFinalized: false,
    }),
  );
}

export function selectProblemStatement(teamCode: string, problemStatement: string): Promise<ActionResult> {
  if (state.locks.trackSelectionLocked) {
    return Promise.resolve({ ok: false, error: 'Track and problem statement selection is locked by the organisers.' });
  }
  if (state.team?.problemStatementFinalized) {
    return Promise.resolve({ ok: false, error: 'Your problem statement is already finalized.' });
  }
  if (!state.team?.trackId || !trackHasDepartment(state.team.trackId, problemStatement)) {
    return Promise.resolve({ ok: false, error: 'Select a valid problem statement from your chosen track.' });
  }
  return guarded(teamCode, (m) =>
    m.updateTeam(teamCode, {
      problemStatement,
      problemStatementFinalized: false,
    }),
  );
}

export function finalizeProblemStatement(teamCode: string, problemStatement: string): Promise<ActionResult> {
  if (state.locks.trackSelectionLocked) {
    return Promise.resolve({ ok: false, error: 'Track and problem statement selection is locked by the organisers.' });
  }
  if (state.team?.problemStatementFinalized) {
    return Promise.resolve({ ok: false, error: 'Your problem statement is already finalized.' });
  }
  const trackId = state.team?.trackId;
  if (!trackId || !trackHasDepartment(trackId, problemStatement)) {
    return Promise.resolve({ ok: false, error: 'Pick a track and problem statement before finalizing.' });
  }
  return guarded(teamCode, (m) =>
    m.updateTeam(teamCode, {
      trackId,
      problemStatement,
      problemStatementFinalized: true,
    }),
  );
}

export function isValidHttpUrl(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed || trimmed.length > 500 || /\s/.test(trimmed)) return false;
  try {
    const parsed = new URL(trimmed);
    return (parsed.protocol === 'https:' || parsed.protocol === 'http:') && parsed.hostname.includes('.');
  } catch {
    return false;
  }
}

export function createTeamQuery(
  teamCode: string,
  category: QueryCategory,
  priority: QueryPriority,
  messageInput: string,
): Promise<ActionResult> {
  const message = messageInput.trim();
  if (!message) return Promise.resolve({ ok: false, error: 'Describe your issue or question first.' });
  if (message.length > 500) return Promise.resolve({ ok: false, error: 'Keep the message to 500 characters or fewer.' });
  const team = state.team;
  return guarded(teamCode, (m) =>
    m.addQuery({ teamCode, teamName: team!.teamName, leadName: team!.leadName, category, priority, message }),
  );
}
