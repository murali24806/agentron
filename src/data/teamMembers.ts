export type TeamMemberCategory =
  | 'Sponsors'
  | 'Web Dev & Designing'
  | 'Anchors'
  | 'Creative Team'
  | 'Communication & Media'
  | 'Speakers for Workshop'
  | 'Technical';

export interface TeamMemberProfile {
  id: string;
  code: string;
  name: string;
  initials: string;
  role: string;
  category: TeamMemberCategory;
  department: string;
  photoSrc: string | null;
  websiteUrl: string;
  linkedinUrl: string;
  bio: string;
  tags: string[];
  tone: 1 | 2 | 3 | 4 | 5;
  accent: string;
}

export interface TeamBlockTheme {
  sheetBg: string;
  titlePillBg: string;
  titlePillText: string;
}

export interface TeamBlockConfig {
  id: string;
  title: string;
  span: 'full' | 'half';
  theme: TeamBlockTheme;
  members: TeamMemberProfile[];
}

function makeMember(
  id: string,
  code: string,
  name: string,
  role: string,
  category: TeamMemberCategory,
  accent: string,
  tone: 1 | 2 | 3 | 4 | 5,
  photoSrc: string | null = null
): TeamMemberProfile {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  const initials =
    parts.length >= 2
      ? `${parts[0][0]}${parts[1][0]}`.toUpperCase()
      : name.slice(0, 2).toUpperCase();

  return {
    id,
    code,
    name,
    initials,
    role,
    category,
    department: 'AGENTRON 2K26',
    photoSrc,
    websiteUrl: '#',
    linkedinUrl: 'https://www.linkedin.com/',
    bio: `${name} · ${category} for AGENTRON 2K26.`,
    tags: [category],
    tone,
    accent,
  };
}

export const TEAM_MEMBERS: TeamMemberProfile[] = [
  // 1. Web Dev & Designing
  makeMember('tm-murali', 'WD // 01', 'Murali', 'Web Dev', 'Web Dev & Designing', '#15803D', 1),
  makeMember('tm-deekshith', 'WD // 02', 'Deekshith', 'Web Dev', 'Web Dev & Designing', '#0D9488', 2),
  makeMember('tm-bhanu', 'WD // 03', 'Bhanu Prakash', 'Web Dev', 'Web Dev & Designing', '#4D7C0F', 3),
  makeMember('tm-santosh', 'WD // 04', 'Santosh', 'Designer', 'Web Dev & Designing', '#DC2626', 4, '/assets/team/santosh.png'),

  // 2. Sponsors
  makeMember('tm-sampath', 'SP // 01', 'Sampath', 'Sponsor', 'Sponsors', '#EA580C', 3),
  makeMember('tm-anjan', 'SP // 02', 'Anjan', 'Sponsor', 'Sponsors', '#1D4ED8', 2),

  // 3. Technical
  makeMember('tm-yugandhar', 'TC // 01', 'Yugandhar', 'Technical', 'Technical', '#7C3AED', 4),
  makeMember('tm-hema', 'TC // 02', 'Hema Chandra', 'Technical', 'Technical', '#0284C7', 2),

  // 4. Anchors
  makeMember('tm-kavya', 'AN // 01', 'Kavya', 'Anchor', 'Anchors', '#DB2777', 1),
  makeMember('tm-pranathi', 'AN // 02', 'Pranathi', 'Anchor', 'Anchors', '#7C3AED', 4),
  makeMember('tm-deekshitha', 'AN // 03', 'Deekshitha', 'Anchor', 'Anchors', '#0D9488', 2),
  makeMember('tm-vaibhav', 'AN // 04', 'Vaibhav', 'Anchor', 'Anchors', '#EA580C', 3),

  // 5. Communication & Media
  makeMember('tm-siri', 'CM // 01', 'Siri Vennala', 'Media', 'Communication & Media', '#DC2626', 1),
  makeMember('tm-jeevan', 'CM // 02', 'Jeevan', 'Media', 'Communication & Media', '#1D4ED8', 2),
  makeMember('tm-hasini', 'CM // 03', 'Hasini', 'Media', 'Communication & Media', '#15803D', 5),

  // 6. Speakers for Workshop
  makeMember('tm-danush', 'SW // 01', 'Danush', 'Speaker', 'Speakers for Workshop', '#7C3AED', 4),
  makeMember('tm-dharma', 'SW // 02', 'Dharma Teja', 'Speaker', 'Speakers for Workshop', '#EA580C', 3),
  makeMember('tm-sasi', 'SW // 03', 'Sasi Kiran', 'Speaker', 'Speakers for Workshop', '#0284C7', 2),

  // 7. Creative Team
  makeMember('tm-yashasri', 'CR // 01', 'Yashasri', 'Creative', 'Creative Team', '#DB2777', 1),
  makeMember('tm-prasanna', 'CR // 02', 'Prasanna', 'Creative', 'Creative Team', '#15803D', 5),
  makeMember('tm-thanusri', 'CR // 03', 'Thanusri', 'Creative', 'Creative Team', '#1D4ED8', 2),
  makeMember('tm-pravalika', 'CR // 04', 'Pravalika', 'Creative', 'Creative Team', '#DC2626', 1),
];

export const TEAM_BLOCKS: TeamBlockConfig[] = [
  {
    id: 'block-webdev',
    title: 'WEB DEV & DESIGNING TEAM',
    span: 'full',
    theme: {
      sheetBg: '#E2E8F0',
      titlePillBg: '#FFDD00',
      titlePillText: '#05070B',
    },
    members: TEAM_MEMBERS.filter((m) => m.category === 'Web Dev & Designing'),
  },
  {
    id: 'block-sponsors',
    title: 'SPONSORS TEAM',
    span: 'half',
    theme: {
      sheetBg: '#FFDD00',
      titlePillBg: '#FFFFFF',
      titlePillText: '#05070B',
    },
    members: TEAM_MEMBERS.filter((m) => m.category === 'Sponsors'),
  },
  {
    id: 'block-technical',
    title: 'TECHNICAL TEAM',
    span: 'half',
    theme: {
      sheetBg: '#DBEAFE',
      titlePillBg: '#1D4ED8',
      titlePillText: '#FFFFFF',
    },
    members: TEAM_MEMBERS.filter((m) => m.category === 'Technical'),
  },
  {
    id: 'block-anchors',
    title: 'ANCHORS TEAM',
    span: 'full',
    theme: {
      sheetBg: '#FFE4E6',
      titlePillBg: '#E23636',
      titlePillText: '#FFFFFF',
    },
    members: TEAM_MEMBERS.filter((m) => m.category === 'Anchors'),
  },
  {
    id: 'block-media',
    title: 'COMMUNICATION & MEDIA TEAM',
    span: 'half',
    theme: {
      sheetBg: '#F3E8FF',
      titlePillBg: '#7C3AED',
      titlePillText: '#FFFFFF',
    },
    members: TEAM_MEMBERS.filter((m) => m.category === 'Communication & Media'),
  },
  {
    id: 'block-speakers',
    title: 'SPEAKERS FOR WORKSHOP',
    span: 'half',
    theme: {
      sheetBg: '#DCFCE7',
      titlePillBg: '#15803D',
      titlePillText: '#FFFFFF',
    },
    members: TEAM_MEMBERS.filter((m) => m.category === 'Speakers for Workshop'),
  },
  {
    id: 'block-creative',
    title: 'CREATIVE TEAM',
    span: 'full',
    theme: {
      sheetBg: '#FEF3C7',
      titlePillBg: '#0F1D3A',
      titlePillText: '#FFDD00',
    },
    members: TEAM_MEMBERS.filter((m) => m.category === 'Creative Team'),
  },
];
