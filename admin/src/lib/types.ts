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

export interface LinkSubmission {
  url: string;
  submittedAt: Timestamp | null;
  status: 'Not Submitted' | 'Submitted';
}

export interface TeamDoc {
  teamCode: string;
  teamName: string;
  leadName: string;
  leadEmail: string;
  leadUid: string | null;
  track: string;
  room: string;
  desk: string;
  checkInStatus: CheckInStatus;
  checkedInAt: Timestamp | null;
  disabled: boolean;
  members: TeamMember[];
  selectedProblemId: string | null;
  pptSubmission: LinkSubmission;
  driveSubmission: LinkSubmission;
  githubSubmission: LinkSubmission;
  notes?: string;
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
  accent: string;
}

export interface Locks {
  problemSelectionLocked: boolean;
  pptSubmissionLocked: boolean;
  finalSubmissionLocked: boolean;
  submissionsLocked: boolean;
}

export interface BoardDoc {
  locks: Locks;
  deadlines: { ppt: string; final: string };
  announcements: Announcement[];
  problemStatements: ProblemStatement[];
  problemIds: string[];
  problemsReleased: boolean;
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
}

export const DIFFICULTIES: ProblemStatement['difficulty'][] = ['Beginner-Intermediate', 'Intermediate', 'Advanced'];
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

export const DEFAULT_LOCKS: Locks = {
  problemSelectionLocked: false,
  pptSubmissionLocked: false,
  finalSubmissionLocked: false,
  submissionsLocked: false,
};

export function emptyLink(): LinkSubmission {
  return { url: '', submittedAt: null, status: 'Not Submitted' };
}
