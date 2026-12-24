import { useEffect, useState } from 'react';

export const STORAGE_KEY = 'agentron_command_center_v2';
const STORE_EVENT = 'agentron-command-center-updated';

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

export interface CommandCenterState {
  version: number;
  sessionTeamCode: string | null;
  teams: Record<string, TeamRecord>;
  announcements: StoreAnnouncement[];
  queries: TeamQueryRecord[];
  locks: AdminLocks;
  updatedAt: string;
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

export const PROBLEM_STATEMENTS: ProblemStatement[] = [
  {
    id: 'PS-01',
    code: 'PS-01',
    title: 'Campus Incident Orchestrator',
    description:
      'Design an autonomous multi-agent triage system that ingests campus lab/hostel alerts, prioritizes urgency, dispatches response teams, and maintains live resolution timelines.',
    difficulty: 'Intermediate',
    deliverables: ['Prototype', 'GitHub Repo', 'PPT', '3-Minute Demo'],
    accent: '#38BDF8',
  },
  {
    id: 'PS-02',
    code: 'PS-02',
    title: 'Self-Healing Code Sentinel',
    description:
      'Build a developer agent pipeline that monitors failing CI/runtime logs, isolates root causes across files, drafts verified patches, and opens pull requests with test proof.',
    difficulty: 'Advanced',
    deliverables: ['Prototype', 'GitHub Repo', 'PPT', '3-Minute Demo'],
    accent: '#EF4444',
  },
  {
    id: 'PS-03',
    code: 'PS-03',
    title: 'Study Mentor Agent',
    description:
      'Create a personalized adaptive learning agent that diagnoses concept gaps, builds daily micro-plans, runs interactive quizzes, and cites verified syllabus sources.',
    difficulty: 'Beginner-Intermediate',
    deliverables: ['Prototype', 'GitHub Repo', 'PPT', '3-Minute Demo'],
    accent: '#22C55E',
  },
  {
    id: 'PS-04',
    code: 'PS-04',
    title: 'Scam Shield Agent',
    description:
      'Architect a real-time digital safety agent that inspects suspicious links, UPI requests, and phishing messages, explains risk signals clearly, and blocks malicious flows.',
    difficulty: 'Intermediate',
    deliverables: ['Prototype', 'GitHub Repo', 'PPT', '3-Minute Demo'],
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

// Private team lead credentials kept strictly inside the data layer.
// Never serialized to localStorage or exposed to components.
const TEAM_LEAD_CREDENTIALS: Record<string, { teamCode: string; secret: string }> = {
  'aarav.sharma@gmail.com': { teamCode: 'AG-101', secret: 'Stark@101' },
  'priya.nair@gmail.com': { teamCode: 'AG-102', secret: 'Gamma@102' },
  'rohan.verma@gmail.com': { teamCode: 'AG-103', secret: 'Mind@103' },
  'sneha.reddy@gmail.com': { teamCode: 'AG-104', secret: 'Apex@104' },
};

function createEmptySubmission(): SubmissionEntry {
  return {
    url: '',
    submittedAt: null,
    status: 'Not Submitted',
  };
}

function createInitialTeams(): Record<string, TeamRecord> {
  return {
    'AG-101': {
      teamCode: 'AG-101',
      teamName: 'Stark Protocol',
      leadName: 'Aarav Sharma',
      leadEmail: 'aarav.sharma@gmail.com',
      track: 'Agentic AI',
      room: 'Mark Zuckerberg Lab · Block A (2F)',
      desk: 'DESK-A04',
      checkInStatus: 'Checked In',
      disabled: false,
      members: [
        {
          id: 'ag101-m1',
          name: 'Aarav Sharma',
          role: 'Team Lead · Orchestration',
          isLead: true,
          avengerName: 'Iron Man',
          avatarSrc: '/assets/chibi/ironman.png',
        },
        {
          id: 'ag101-m2',
          name: 'Diya Kulkarni',
          role: 'AI Tooling & Reasoning',
          isLead: false,
          avengerName: 'Captain America',
          avatarSrc: '/assets/chibi/cap.png',
        },
        {
          id: 'ag101-m3',
          name: 'Kabir Mehta',
          role: 'Backend & API Agents',
          isLead: false,
          avengerName: 'Spider-Man',
          avatarSrc: '/assets/chibi/spiderman.png',
        },
        {
          id: 'ag101-m4',
          name: 'Ananya Rao',
          role: 'Interface & Pitch Design',
          isLead: false,
          avengerName: 'Scarlet Witch',
          avatarSrc: '/assets/chibi/wanda.png',
        },
      ],
      selectedProblemId: null,
      pptSubmission: createEmptySubmission(),
      driveSubmission: createEmptySubmission(),
      githubSubmission: createEmptySubmission(),
    },
    'AG-102': {
      teamCode: 'AG-102',
      teamName: 'Gamma Grid',
      leadName: 'Priya Nair',
      leadEmail: 'priya.nair@gmail.com',
      track: 'Agentic AI',
      room: 'Tim Berners-Lee Lab · Block A (2F)',
      desk: 'DESK-B11',
      checkInStatus: 'Checked In',
      disabled: false,
      members: [
        {
          id: 'ag102-m1',
          name: 'Priya Nair',
          role: 'Team Lead · Agent Systems',
          isLead: true,
          avengerName: 'Hulk',
          avatarSrc: '/assets/chibi/hulk.png',
        },
        {
          id: 'ag102-m2',
          name: 'Siddharth Joshi',
          role: 'LLM Workflows & Evals',
          isLead: false,
          avengerName: 'Thor',
          avatarSrc: '/assets/chibi/thor.png',
        },
        {
          id: 'ag102-m3',
          name: 'Meera Krishnan',
          role: 'Frontend & Telemetry',
          isLead: false,
          avengerName: 'Black Widow',
          avatarSrc: '/assets/chibi/widow.png',
        },
      ],
      selectedProblemId: 'PS-02',
      pptSubmission: createEmptySubmission(),
      driveSubmission: createEmptySubmission(),
      githubSubmission: createEmptySubmission(),
    },
    'AG-103': {
      teamCode: 'AG-103',
      teamName: 'MindStone Ops',
      leadName: 'Rohan Verma',
      leadEmail: 'rohan.verma@gmail.com',
      track: 'Agentic AI',
      room: 'Edgar F Codd Lab · Block B (1F)',
      desk: 'DESK-C07',
      checkInStatus: 'Pending',
      disabled: false,
      members: [
        {
          id: 'ag103-m1',
          name: 'Rohan Verma',
          role: 'Team Lead · Multi-Agent Core',
          isLead: true,
          avengerName: 'Doctor Strange',
          avatarSrc: '/assets/chibi/strange.png',
        },
        {
          id: 'ag103-m2',
          name: 'Tanvi Patel',
          role: 'Memory & Vector Store',
          isLead: false,
          avengerName: 'Star-Lord',
          avatarSrc: '/assets/chibi/starlord.png',
        },
        {
          id: 'ag103-m3',
          name: 'Arjun Menon',
          role: 'Automation Pipelines',
          isLead: false,
          avengerName: 'Black Panther',
          avatarSrc: '/assets/chibi/blackpanther.png',
        },
        {
          id: 'ag103-m4',
          name: 'Ishaan Gupta',
          role: 'Security & Testing',
          isLead: false,
          avengerName: 'Hawkeye',
          avatarSrc: '/assets/chibi/hawkeye.png',
        },
      ],
      selectedProblemId: null,
      pptSubmission: createEmptySubmission(),
      driveSubmission: createEmptySubmission(),
      githubSubmission: createEmptySubmission(),
    },
    'AG-104': {
      teamCode: 'AG-104',
      teamName: 'Apex Automators',
      leadName: 'Sneha Reddy',
      leadEmail: 'sneha.reddy@gmail.com',
      track: 'Agentic AI',
      room: 'Larry Page Lab · Block B (1F)',
      desk: 'DESK-D02',
      checkInStatus: 'Checked In',
      disabled: false,
      members: [
        {
          id: 'ag104-m1',
          name: 'Sneha Reddy',
          role: 'Team Lead · Full-Stack AI',
          isLead: true,
          avengerName: 'Captain Marvel',
          avatarSrc: '/assets/chibi/captainmarvel.png',
        },
        {
          id: 'ag104-m2',
          name: 'Karthikeya Rao',
          role: 'Model Inference & Tools',
          isLead: false,
          avengerName: 'Groot',
          avatarSrc: '/assets/chibi/groot.png',
        },
      ],
      selectedProblemId: 'PS-04',
      pptSubmission: createEmptySubmission(),
      driveSubmission: createEmptySubmission(),
      githubSubmission: createEmptySubmission(),
    },
  };
}

function createInitialAnnouncements(): StoreAnnouncement[] {
  return [
    {
      id: 'ann-theme',
      tag: 'OFFICIAL THEME',
      title: 'Theme: Age of Agentic AI',
      summary:
        'All builds must demonstrate autonomous reasoning, tool invocation, or multi-step agent collaboration across real workflows rather than static prompt wrappers.',
      meta: 'AGENTIC AI · AUTONOMOUS WORKFLOWS',
      category: 'Theme',
      publishedAt: 'Dec 29 · 08:30 AM',
      published: true,
      pinned: true,
      accent: '#FACC15',
    },
    {
      id: 'ann-checkin',
      tag: 'MANDATORY CHECK-IN',
      title: 'Check-In with College ID',
      summary:
        'Every team member must present their original college ID card at the VIIT registration desk starting 9:00 AM on Dec 29 to collect lanyards, Wi-Fi vouchers, and lab desk passes.',
      meta: 'DEC 29 · 9:00 AM · VIIT MAIN BLOCK',
      category: 'Check-In',
      publishedAt: 'Dec 29 · 09:00 AM',
      published: true,
      accent: '#38BDF8',
    },
    {
      id: 'ann-eval',
      tag: 'ROUND 1 EVALUATION',
      title: 'Idea Evaluation & PPT Cutoff',
      summary:
        'Upload your shareable PPT link in the Submission Portal before 6:00 PM on Dec 29. Mentor & panel idea evaluations begin promptly at 6:30 PM at your assigned lab desks.',
      meta: 'PPT DUE DEC 29, 6:00 PM · EVAL AT 6:30 PM',
      category: 'Evaluation',
      publishedAt: 'Dec 29 · 05:00 PM',
      published: true,
      accent: '#22C55E',
    },
    {
      id: 'ann-final',
      tag: 'FINAL SUBMISSION',
      title: 'Final Prototype Lock & Pitching',
      summary:
        'Submit your public GitHub repository URL and Google Drive demo/assets folder link before 5:00 AM on Dec 30. Pitching starts at 9:00 AM (3 minutes per team) followed by results at 10:00 AM.',
      meta: 'DUE DEC 30, 5:00 AM · PITCHING 9:00 AM',
      category: 'Submission',
      publishedAt: 'Dec 30 · 04:00 AM',
      published: true,
      accent: '#EF4444',
    },
  ];
}

function createInitialQueries(): TeamQueryRecord[] {
  return [
    {
      id: 'qry-seed-101',
      teamCode: 'AG-101',
      teamName: 'Stark Protocol',
      leadName: 'Aarav Sharma',
      category: 'Technical',
      priority: 'Normal',
      message: 'Can our agent invoke local Python sandboxes during the live 3-minute demo?',
      status: 'Resolved',
      adminReply:
        'Yes. Local runtimes and container sandboxes are permitted as long as the repo includes a setup README and live demo recording backup.',
      createdAt: 'Dec 29, 10:45 AM',
      updatedAt: 'Dec 29, 11:02 AM',
    },
  ];
}

export function createDefaultCommandCenterState(): CommandCenterState {
  return {
    version: 2,
    sessionTeamCode: null,
    teams: createInitialTeams(),
    announcements: createInitialAnnouncements(),
    queries: createInitialQueries(),
    locks: {
      problemSelectionLocked: false,
      pptSubmissionLocked: false,
      finalSubmissionLocked: false,
      submissionsLocked: false,
    },
    updatedAt: new Date().toISOString(),
  };
}

const LEGACY_AVATAR_RE = /^\/assets\/(chibi-\d+[^/]*|hulk-register|thor-chibi-body|vision-agent)\.png$/;

function safeParseState(raw: string | null): CommandCenterState {
  const defaults = createDefaultCommandCenterState();
  if (!raw) return defaults;

  try {
    const parsed = JSON.parse(raw) as Partial<CommandCenterState>;
    const mergedTeams: Record<string, TeamRecord> = { ...defaults.teams };
    if (parsed.teams && typeof parsed.teams === 'object') {
      for (const [code, team] of Object.entries(parsed.teams)) {
        const base = defaults.teams[code];
        if (!team) continue;
        mergedTeams[code] = {
          ...(base ?? ({} as TeamRecord)),
          ...team,
          members:
            Array.isArray(team.members) && team.members.length >= 2
              ? team.members.map((m, idx) => {
                  const merged = { ...(base?.members[idx] ?? {}), ...m };
                  // Older saves point at the retired chibi art; fall back to the current seed avatar.
                  if (merged.avatarSrc && LEGACY_AVATAR_RE.test(merged.avatarSrc)) {
                    merged.avatarSrc = base?.members[idx]?.avatarSrc ?? '/assets/chibi/ironman.png';
                    merged.avengerName = base?.members[idx]?.avengerName ?? merged.avengerName;
                  }
                  return merged;
                })
              : base?.members ?? [],
          pptSubmission: team.pptSubmission ?? base?.pptSubmission ?? createEmptySubmission(),
          driveSubmission: team.driveSubmission ?? base?.driveSubmission ?? createEmptySubmission(),
          githubSubmission:
            team.githubSubmission ?? base?.githubSubmission ?? createEmptySubmission(),
        };
      }
    }

    const baseAnnouncements = defaults.announcements;
    const incomingAnnouncements = Array.isArray(parsed.announcements)
      ? parsed.announcements
      : baseAnnouncements;

    // Ensure baseline 4 announcements exist while retaining all admin-published additions
    const mergedMap = new Map<string, StoreAnnouncement>();
    for (const ann of baseAnnouncements) mergedMap.set(ann.id, ann);
    for (const ann of incomingAnnouncements) {
      if (ann && ann.id) mergedMap.set(ann.id, ann);
    }

    return {
      version: 2,
      sessionTeamCode:
        typeof parsed.sessionTeamCode === 'string' && mergedTeams[parsed.sessionTeamCode]
          ? parsed.sessionTeamCode
          : null,
      teams: mergedTeams,
      announcements: Array.from(mergedMap.values()),
      queries: Array.isArray(parsed.queries) ? parsed.queries : defaults.queries,
      locks: {
        ...defaults.locks,
        ...(parsed.locks ?? {}),
      },
      updatedAt: parsed.updatedAt ?? defaults.updatedAt,
    };
  } catch {
    return defaults;
  }
}

export function getCommandCenterState(): CommandCenterState {
  if (typeof window === 'undefined') return createDefaultCommandCenterState();
  const raw = window.localStorage.getItem(STORAGE_KEY);
  const state = safeParseState(raw);
  if (!raw) {
    saveCommandCenterState(state);
  }
  return state;
}

export function saveCommandCenterState(nextState: CommandCenterState): CommandCenterState {
  const stamped: CommandCenterState = {
    ...nextState,
    version: 2,
    updatedAt: new Date().toISOString(),
  };
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(stamped));
    window.dispatchEvent(new CustomEvent(STORE_EVENT, { detail: stamped }));
  }
  return stamped;
}

export function subscribeCommandCenter(listener: (state: CommandCenterState) => void): () => void {
  if (typeof window === 'undefined') return () => {};

  const onLocalUpdate = (ev: Event) => {
    const custom = ev as CustomEvent<CommandCenterState>;
    if (custom.detail) {
      listener(custom.detail);
    } else {
      listener(getCommandCenterState());
    }
  };

  const onStorageUpdate = (ev: StorageEvent) => {
    if (ev.key === STORAGE_KEY) {
      listener(getCommandCenterState());
    }
  };

  window.addEventListener(STORE_EVENT, onLocalUpdate);
  window.addEventListener('storage', onStorageUpdate);
  return () => {
    window.removeEventListener(STORE_EVENT, onLocalUpdate);
    window.removeEventListener('storage', onStorageUpdate);
  };
}

export function useCommandCenter(): CommandCenterState {
  const [state, setState] = useState<CommandCenterState>(() => getCommandCenterState());

  useEffect(() => {
    setState(getCommandCenterState());
    return subscribeCommandCenter(setState);
  }, []);

  return state;
}

export function getAuthenticatedTeam(state: CommandCenterState): TeamRecord | null {
  if (!state.sessionTeamCode) return null;
  const team = state.teams[state.sessionTeamCode] ?? null;
  if (!team || team.disabled) return null;
  return team;
}

export type LoginResult =
  | { ok: true; team: TeamRecord }
  | { ok: false; error: string };

export function authenticateTeamLead(emailInput: string, passwordInput: string): LoginResult {
  const normalizedEmail = emailInput.trim().toLowerCase();
  const cred = TEAM_LEAD_CREDENTIALS[normalizedEmail];

  if (!cred || cred.secret !== passwordInput) {
    return { ok: false, error: 'Incorrect email or password.' };
  }

  const state = getCommandCenterState();
  const team = state.teams[cred.teamCode];
  if (!team) {
    return { ok: false, error: 'Incorrect email or password.' };
  }

  if (team.disabled) {
    return { ok: false, error: "Your team's access is paused. Contact a coordinator." };
  }

  saveCommandCenterState({
    ...state,
    sessionTeamCode: team.teamCode,
  });

  return { ok: true, team };
}

export function logoutTeamLead(): void {
  const state = getCommandCenterState();
  if (!state.sessionTeamCode) return;
  saveCommandCenterState({
    ...state,
    sessionTeamCode: null,
  });
}

export type ActionResult<T = TeamRecord> =
  | { ok: true; data: T }
  | { ok: false; error: string };

export function updateTeammateNames(
  teamCode: string,
  draftNames: Record<string, string>
): ActionResult {
  const state = getCommandCenterState();
  const team = state.teams[teamCode];
  if (!team) return { ok: false, error: 'Team record not found.' };
  if (team.disabled) {
    return { ok: false, error: "Your team's access is paused. Contact a coordinator." };
  }

  for (const member of team.members) {
    if (member.isLead) continue;
    const rawName = draftNames[member.id] ?? member.name;
    const trimmed = rawName.trim();
    if (!trimmed) {
      return { ok: false, error: 'Teammate names cannot be empty.' };
    }
    if (trimmed.length > 40) {
      return { ok: false, error: 'Teammate names must be 40 characters or fewer.' };
    }
  }

  const updatedMembers = team.members.map((member) => {
    if (member.isLead) return member;
    const nextName = (draftNames[member.id] ?? member.name).trim();
    return { ...member, name: nextName };
  });

  const updatedTeam: TeamRecord = {
    ...team,
    members: updatedMembers,
  };

  saveCommandCenterState({
    ...state,
    teams: {
      ...state.teams,
      [teamCode]: updatedTeam,
    },
  });

  return { ok: true, data: updatedTeam };
}

export function selectTeamProblemStatement(
  teamCode: string,
  problemId: string
): ActionResult {
  const state = getCommandCenterState();
  const team = state.teams[teamCode];
  if (!team) return { ok: false, error: 'Team record not found.' };
  if (team.disabled) {
    return { ok: false, error: "Your team's access is paused. Contact a coordinator." };
  }
  if (state.locks.problemSelectionLocked) {
    return { ok: false, error: 'Problem statement selection is currently locked by Admin.' };
  }
  if (!PROBLEM_STATEMENTS.some((ps) => ps.id === problemId)) {
    return { ok: false, error: 'Invalid problem statement selected.' };
  }

  const updatedTeam: TeamRecord = {
    ...team,
    selectedProblemId: problemId,
  };

  saveCommandCenterState({
    ...state,
    teams: {
      ...state.teams,
      [teamCode]: updatedTeam,
    },
  });

  return { ok: true, data: updatedTeam };
}

export function isValidHttpUrl(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    return (parsed.protocol === 'https:' || parsed.protocol === 'http:') && parsed.hostname.includes('.');
  } catch {
    return false;
  }
}

function formatNowStamp(): string {
  return new Date().toLocaleString('en-IN', {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}

export function submitTeamPptLink(teamCode: string, pptUrlInput: string): ActionResult {
  const state = getCommandCenterState();
  const team = state.teams[teamCode];
  if (!team) return { ok: false, error: 'Team record not found.' };
  if (team.disabled) {
    return { ok: false, error: "Your team's access is paused. Contact a coordinator." };
  }
  if (state.locks.submissionsLocked || state.locks.pptSubmissionLocked) {
    return { ok: false, error: 'PPT submissions are currently locked by Admin.' };
  }

  const cleanedUrl = pptUrlInput.trim();
  if (!isValidHttpUrl(cleanedUrl)) {
    return { ok: false, error: 'Enter a valid http:// or https:// PPT link.' };
  }

  const updatedTeam: TeamRecord = {
    ...team,
    pptSubmission: {
      url: cleanedUrl,
      submittedAt: formatNowStamp(),
      status: 'Submitted',
    },
  };

  saveCommandCenterState({
    ...state,
    teams: {
      ...state.teams,
      [teamCode]: updatedTeam,
    },
  });

  return { ok: true, data: updatedTeam };
}

export function submitTeamFinalLinks(
  teamCode: string,
  driveUrlInput: string,
  githubUrlInput: string
): ActionResult {
  const state = getCommandCenterState();
  const team = state.teams[teamCode];
  if (!team) return { ok: false, error: 'Team record not found.' };
  if (team.disabled) {
    return { ok: false, error: "Your team's access is paused. Contact a coordinator." };
  }
  if (state.locks.submissionsLocked || state.locks.finalSubmissionLocked) {
    return { ok: false, error: 'Final prototype submissions are currently locked by Admin.' };
  }

  const cleanedDrive = driveUrlInput.trim();
  const cleanedGithub = githubUrlInput.trim();

  if (!isValidHttpUrl(cleanedDrive)) {
    return { ok: false, error: 'Enter a valid Google Drive URL (https://...).' };
  }
  if (!isValidHttpUrl(cleanedGithub)) {
    return { ok: false, error: 'Enter a valid GitHub repository URL (https://...).' };
  }

  const now = formatNowStamp();
  const updatedTeam: TeamRecord = {
    ...team,
    driveSubmission: {
      url: cleanedDrive,
      submittedAt: now,
      status: 'Submitted',
    },
    githubSubmission: {
      url: cleanedGithub,
      submittedAt: now,
      status: 'Submitted',
    },
  };

  saveCommandCenterState({
    ...state,
    teams: {
      ...state.teams,
      [teamCode]: updatedTeam,
    },
  });

  return { ok: true, data: updatedTeam };
}

export function createTeamQuery(
  teamCode: string,
  category: QueryCategory,
  priority: QueryPriority,
  messageInput: string
): ActionResult<TeamQueryRecord> {
  const state = getCommandCenterState();
  const team = state.teams[teamCode];
  if (!team) return { ok: false, error: 'Team record not found.' };
  if (team.disabled) {
    return { ok: false, error: "Your team's access is paused. Contact a coordinator." };
  }

  const trimmed = messageInput.trim();
  if (!trimmed) {
    return { ok: false, error: 'Please describe your issue or question before submitting.' };
  }
  if (trimmed.length > 500) {
    return { ok: false, error: 'Query message must be 500 characters or fewer.' };
  }

  const now = formatNowStamp();
  const newQuery: TeamQueryRecord = {
    id: `qry-${Date.now().toString(36)}`,
    teamCode: team.teamCode,
    teamName: team.teamName,
    leadName: team.leadName,
    category,
    priority,
    message: trimmed,
    status: 'Open',
    adminReply: null,
    createdAt: now,
    updatedAt: now,
  };

  saveCommandCenterState({
    ...state,
    queries: [newQuery, ...state.queries],
  });

  return { ok: true, data: newQuery };
}

// Admin helper mutations operating on the same shared localStorage store
export function updateAdminLocks(partialLocks: Partial<AdminLocks>): CommandCenterState {
  const state = getCommandCenterState();
  return saveCommandCenterState({
    ...state,
    locks: {
      ...state.locks,
      ...partialLocks,
    },
  });
}

export function publishAdminAnnouncement(
  announcement: Omit<StoreAnnouncement, 'id' | 'publishedAt'> & { id?: string }
): CommandCenterState {
  const state = getCommandCenterState();
  const next: StoreAnnouncement = {
    ...announcement,
    id: announcement.id ?? `ann-admin-${Date.now().toString(36)}`,
    publishedAt: formatNowStamp(),
    published: announcement.published ?? true,
  };
  return saveCommandCenterState({
    ...state,
    announcements: [next, ...state.announcements],
  });
}

export function replyToTeamQuery(
  queryId: string,
  adminReply: string,
  status: QueryStatus = 'Resolved'
): CommandCenterState {
  const state = getCommandCenterState();
  const now = formatNowStamp();
  return saveCommandCenterState({
    ...state,
    queries: state.queries.map((q) =>
      q.id === queryId ? { ...q, adminReply, status, updatedAt: now } : q
    ),
  });
}

export function setTeamAccessPaused(teamCode: string, disabled: boolean): CommandCenterState {
  const state = getCommandCenterState();
  const team = state.teams[teamCode];
  if (!team) return state;
  return saveCommandCenterState({
    ...state,
    sessionTeamCode: disabled && state.sessionTeamCode === teamCode ? null : state.sessionTeamCode,
    teams: {
      ...state.teams,
      [teamCode]: { ...team, disabled },
    },
  });
}
