import { useEffect, useSyncExternalStore } from 'react';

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

export interface SubmissionEntry {
  url: string;
  submittedAt: string | null;
  status: 'Not Submitted' | 'Submitted';
}

export interface TeamRecord {
  teamCode: string;
  teamName: string;
  leadName: string;
  leadEmail: string;
  track: string;
  room: string;
  desk: string;
  checkInStatus: CheckInStatus;
  disabled: boolean;
  members: TeamMember[];
  selectedProblemId: string | null;
  pptSubmission: SubmissionEntry;
  driveSubmission: SubmissionEntry;
  githubSubmission: SubmissionEntry;
}

export interface ProblemStatement {
  id: string;
  code: string;
  title: string;
  description: string;
  difficulty: 'Beginner-Intermediate' | 'Intermediate' | 'Advanced';
  deliverables: string[];
  accent: string;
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
  problemSelectionLocked: boolean;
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
  problemStatements: ProblemStatement[];
  problemsReleased: boolean;
  error: string | null;
}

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
    detail: 'Round-1 architecture review with panel mentors (submit PPT link by 6:00 PM).',
    accent: '#22C55E',
  },
  {
    day: 'Dec 30',
    time: '5:00 AM',
    title: 'Prototype Submission',
    detail: 'Lock final Drive demo & GitHub repository links inside Submission Portal.',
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

const env = import.meta.env;
export const firebaseConfigured =
  Boolean(env.VITE_FIREBASE_API_KEY && env.VITE_FIREBASE_PROJECT_ID) || env.VITE_USE_EMULATORS === 'true';

// ---------- store ----------

let state: CommandCenterState = {
  status: firebaseConfigured ? 'idle' : 'unconfigured',
  authEmail: null,
  team: null,
  announcements: [],
  queries: [],
  locks: {
    problemSelectionLocked: false,
    pptSubmissionLocked: false,
    finalSubmissionLocked: false,
    submissionsLocked: false,
  },
  problemStatements: [],
  problemsReleased: false,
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
  return new Promise((resolve) => {
    const check = () => {
      if (state.status === 'ready' || state.status === 'no-team' || state.status === 'signed-out') {
        listeners.delete(check);
        resolve(state);
      }
    };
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
  return 'Could not sign in. Try again or ask a coordinator.';
}

async function finishSignIn(signIn: () => Promise<void>): Promise<LoginResult> {
  if (!firebaseConfigured) return { ok: false, error: 'Team login is not open yet.' };
  const m = await session();
  try {
    await signIn();
  } catch (e) {
    return { ok: false, error: authErrorText(e) };
  }
  const settled = await waitForSettled();
  if (settled.status === 'ready' && settled.team) return { ok: true, team: settled.team };
  const email = settled.authEmail;
  await m.signOutLead();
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

export function selectTeamProblemStatement(teamCode: string, problemId: string): Promise<ActionResult> {
  if (state.locks.problemSelectionLocked) {
    return Promise.resolve({ ok: false, error: 'Problem statement selection is locked by the organisers.' });
  }
  if (!state.problemStatements.some((ps) => ps.id === problemId)) {
    return Promise.resolve({ ok: false, error: 'That problem statement is not available.' });
  }
  return guarded(teamCode, (m) => m.updateTeam(teamCode, { selectedProblemId: problemId }));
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

export function submitTeamPptLink(teamCode: string, pptUrlInput: string): Promise<ActionResult> {
  if (state.locks.submissionsLocked || state.locks.pptSubmissionLocked) {
    return Promise.resolve({ ok: false, error: 'Deck submissions are closed.' });
  }
  const url = pptUrlInput.trim();
  if (!isValidHttpUrl(url)) return Promise.resolve({ ok: false, error: 'Enter a valid http:// or https:// link.' });
  return guarded(teamCode, (m) => m.updateTeam(teamCode, { pptSubmission: m.linkPayload(url) }));
}

export function submitTeamFinalLinks(teamCode: string, driveUrlInput: string, githubUrlInput: string): Promise<ActionResult> {
  if (state.locks.submissionsLocked || state.locks.finalSubmissionLocked) {
    return Promise.resolve({ ok: false, error: 'Final submissions are closed.' });
  }
  const drive = driveUrlInput.trim();
  const github = githubUrlInput.trim();
  if (!isValidHttpUrl(drive)) return Promise.resolve({ ok: false, error: 'Enter a valid Google Drive link (https://...).' });
  if (!isValidHttpUrl(github)) return Promise.resolve({ ok: false, error: 'Enter a valid GitHub link (https://...).' });
  return guarded(teamCode, (m) =>
    m.updateTeam(teamCode, { driveSubmission: m.linkPayload(drive), githubSubmission: m.linkPayload(github) }),
  );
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
