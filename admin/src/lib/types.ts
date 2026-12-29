import type { Timestamp } from 'firebase/firestore';

// Shapes of the Firestore documents. The public site (agentron) reads and writes the same docs,
// so keep field names in step with ../src/data/adminStore.ts and ../src/data/firebaseSession.ts.

export type CheckInStatus = 'Checked In' | 'Pending';

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  isLead: boolean;
  avengerName: string;
  avatarSrc: string;
}

export interface TeamDoc {
  teamCode: string;
  teamName: string;
  leadName: string;
  leadEmail: string;
  leadUid: string | null;
  /** One of TRACKS, picked by the lead on their dashboard; null until then. */
  trackId: string | null;
  problemStatement?: string | null;
  problemStatementFinalized?: boolean;
  room: string;
  desk: string;
  checkInStatus: CheckInStatus;
  checkedInAt: Timestamp | null;
  disabled: boolean;
  members: TeamMember[];
  notes?: string;
}

export interface Track {
  id: string;
  code: string;
  title: string;
  accent: string;
  departments: string[];
}

// Same ids as ../src/data/tracks.ts and TRACK_IDS in firestore.rules.
export const TRACKS: Track[] = [
  {
    id: 'citizen-governance',
    code: 'Track 01',
    title: 'Citizen Governance & Revenue',
    accent: '#38BDF8',
    departments: [
      "Chief Minister's Office",
      'Economically Weaker Sections Welfare',
      'Finance',
      'General Administration',
      'Housing',
      'Industries & Commerce',
      'Information Technology, Electronics & Communications',
      'Infrastructure & Investment',
      'Law',
      'Legislature',
      'Minorities Welfare',
      'Planning',
      'Public Enterprises',
      'Real Time Governance',
      'Revenue',
      'Swarna Gramam & Swarna Wardu',
    ],
  },
  {
    id: 'frontline-departments',
    code: 'Track 02',
    title: 'Frontline Public Departments',
    accent: '#22C55E',
    departments: [
      'Agriculture & Cooperation',
      'Animal Husbandry, Dairy Development & Fisheries',
      'Backward Classes Welfare',
      'Consumer Affairs, Food & Civil Supplies',
      'Energy',
      'Health, Medical & Family Welfare',
      'Home',
      'Higher Education',
      'School Education',
      'Labour, Factories, Boilers & Insurance Medical Services',
      'Municipal Administration & Urban Development',
      'Panchayat Raj & Rural Development',
      'Social Welfare',
      'Transport, Roads & Buildings',
      'Water Resources',
    ],
  },
  {
    id: 'open-wildcard',
    code: 'Wildcard',
    title: 'Open Wildcard',
    accent: '#FACC15',
    departments: [
      'Environment & Forests',
      'Science, Technology & Innovation',
      'Skill Development & Training',
      'Tribal Welfare',
      'Women, Children, Differently Abled & Senior Citizens Welfare',
      'Youth Advancement, Tourism & Culture',
    ],
  },
];

export const trackTitle = (id: string | null | undefined) => TRACKS.find((t) => t.id === id)?.title ?? '';

export const trackDepartments = (id: string | null | undefined): string[] =>
  TRACKS.find((t) => t.id === id)?.departments ?? [];

export type AnnouncementCategory = 'Theme' | 'Check-In' | 'Evaluation' | 'Submission' | 'Admin Dispatch';

export interface Announcement {
  id: string;
  tag: string;
  title: string;
  summary: string;
  meta: string;
  category: AnnouncementCategory;
  publishedAt: string;
  published: boolean;
  pinned?: boolean;
  showOnHome?: boolean;
  showRegister?: boolean;
  accent: string;
}

export interface Locks {
  trackSelectionLocked: boolean;
  pptSubmissionLocked: boolean;
  finalSubmissionLocked: boolean;
  submissionsLocked: boolean;
}

export interface BoardDoc {
  locks: Locks;
  deadlines: { ppt: string; final: string };
  announcements: Announcement[];
  /** Submission form links shown on every team's Submissions page. */
  forms: { ppt: string; final: string };
}

export type QueryCategory = 'Technical' | 'Wi-Fi & Power' | 'Mentor Request' | 'Rules & Judging' | 'Logistics' | 'Others';
export type QueryPriority = 'Normal' | 'High' | 'Urgent';
export type QueryStatus = 'Open' | 'In Progress' | 'Resolved';

export interface QueryDoc {
  id: string;
  teamCode: string;
  teamName: string;
  leadName: string;
  authorUid: string;
  category: QueryCategory;
  priority: QueryPriority;
  message: string;
  status: QueryStatus;
  adminReply: string | null;
  createdAt: Timestamp | null;
  updatedAt: Timestamp | null;
}

export type StaffRole = 'admin' | 'desk';

export interface StaffDoc {
  uid: string;
  email: string;
  name: string;
  role: StaffRole;
  source?: 'uid' | 'invite';
}

export const ANNOUNCEMENT_CATEGORIES: AnnouncementCategory[] = ['Theme', 'Check-In', 'Evaluation', 'Submission', 'Admin Dispatch'];
export const QUERY_STATUSES: QueryStatus[] = ['Open', 'In Progress', 'Resolved'];

export const AVATARS: { avengerName: string; avatarSrc: string }[] = [
  ['Iron Man', 'ironman'],
  ['Captain America', 'cap'],
  ['Thor', 'thor'],
  ['Hulk', 'hulk'],
  ['Black Widow', 'widow'],
  ['Hawkeye', 'hawkeye'],
  ['Spider-Man', 'spiderman'],
  ['Doctor Strange', 'strange'],
  ['Black Panther', 'blackpanther'],
  ['Captain Marvel', 'captainmarvel'],
  ['Scarlet Witch', 'wanda'],
  ['Star-Lord', 'starlord'],
  ['Groot', 'groot'],
  ['Nick Fury', 'fury'],
].map(([avengerName, file]) => ({ avengerName, avatarSrc: `/assets/chibi/${file}.png` }));

export const DEFAULT_DEADLINES = {
  ppt: '2026-12-29T18:00:00+05:30',
  final: '2026-12-30T05:00:00+05:30',
};

// Same links as DEFAULT_FORMS in ../src/data/adminStore.ts (the site falls back to them too).
export const DEFAULT_FORMS: BoardDoc['forms'] = {
  ppt: 'https://script.google.com/macros/s/AKfycbzFrs1pkfZiMHs6786fkP1s3wuVYDxEfr_Kt0S5ZMxSZD_ca7e9Jf1LX6I8U-69oJt_/exec',
  final: 'https://script.google.com/macros/s/AKfycbyNQNyoL2cJwLfse7KT8QAZmPE11h2W8mDL4QGJlMlDo8oYOWE7G24hYJsQA89MOJ1Vrw/exec',
};

export const DEFAULT_LOCKS: Locks = {
  trackSelectionLocked: false,
  pptSubmissionLocked: false,
  finalSubmissionLocked: false,
  submissionsLocked: false,
};

export const DEFAULT_HOME_ANNOUNCEMENTS: Announcement[] = [
  {
    id: 'reg-open',
    tag: 'LIVE DISPATCH // 01',
    title: 'Team Registrations Are Now Open',
    summary:
      'Assemble 2–4 builders per squad for AGENTRON 2K26. Early team confirmations unlock full campus hospitality, mentorship & official swags.',
    meta: '₹1,000 / TEAM • 2–4 MEMBERS',
    category: 'Admin Dispatch',
    publishedAt: 'Default',
    published: true,
    pinned: true,
    showOnHome: true,
    showRegister: true,
    accent: '#38BDF8',
  },
  {
    id: 'agentic-theme',
    tag: 'MAIN THEME // 02',
    title: 'Theme: Age of Agentic AI',
    summary:
      'Build autonomous multi-agent systems that reason, plan, invoke tools, collaborate across workflows, and ship real-world impact.',
    meta: 'AUTONOMOUS AGENTS • TOOL USE • REAL DEMOS',
    category: 'Theme',
    publishedAt: 'Default',
    published: true,
    pinned: false,
    showOnHome: true,
    showRegister: false,
    accent: '#FACC15',
  },
];

