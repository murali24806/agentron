// The hackathon tracks. Teams pick one on their dashboard.
// Keep the ids in step with admin/src/lib/types.ts (TRACKS) and admin/firestore.rules (TRACK_IDS).

export interface Track {
  id: string;
  code: string;
  title: string;
  description: string;
  accent: string;
}

export const TRACKS: Track[] = [
  {
    id: 'citizen-governance',
    code: 'Track 01',
    title: 'Citizen Governance & Revenue',
    description:
      'Natural Telugu and Tenglish voice AI that simplifies citizen services, grievances, revenue, welfare and municipal governance.',
    accent: '#38BDF8',
  },
  {
    id: 'frontline-departments',
    code: 'Track 02',
    title: 'Frontline Public Departments',
    description:
      'Voice-first AI agents that help citizens across healthcare, agriculture, disaster response, energy, transport and public education.',
    accent: '#22C55E',
  },
  {
    id: 'open-wildcard',
    code: 'Wildcard',
    title: 'Open Wildcard',
    description:
      'Have another high-impact Andhra Pradesh or Indian government workflow for Telugu or Tenglish voice? Build it.',
    accent: '#FACC15',
  },
];

export const trackById = (id: string | null | undefined): Track | undefined => TRACKS.find((t) => t.id === id);
