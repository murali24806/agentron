// The hackathon tracks. Teams pick one on their dashboard.
// Keep the ids in step with admin/src/lib/types.ts (TRACKS) and admin/firestore.rules (TRACK_IDS).

export interface Track {
  id: string;
  code: string;
  title: string;
  description: string;
  accent: string;
  departments: string[];
}

export const TRACKS: Track[] = [
  {
    id: 'citizen-governance',
    code: 'Track 01',
    title: 'Citizen Governance & Revenue',
    description:
      'Natural Telugu and Tenglish voice AI that simplifies citizen services, grievances, revenue, welfare and municipal governance.',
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
    description:
      'Voice-first AI agents that help citizens across healthcare, agriculture, disaster response, energy, transport and public education.',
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
    description:
      'Have another high-impact Andhra Pradesh or Indian government workflow for Telugu or Tenglish voice? Build it.',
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

export const trackById = (id: string | null | undefined): Track | undefined => TRACKS.find((t) => t.id === id);

export const trackHasDepartment = (trackId: string | null | undefined, dept: string | null | undefined): boolean =>
  Boolean(trackId && dept && trackById(trackId)?.departments.includes(dept));
