export interface ContactPerson {
  id: string;
  role: string;
  category: 'Faculty Coordinator' | 'Student Coordinator';
  name: string;
  phone: string;
  telHref: string;
  designation: string;
}

export interface OrganizingClub {
  id: string;
  name: string;
  logoSrc: string;
  frameBg: string;
  accent: string;
}

export interface SponsorItem {
  id: string;
  hand: 'left' | 'right';
  tier: string;
  name: string;
  tagline: string;
  logoSrc: string;
  accent: string;
  websiteUrl?: string;
}

export interface AnnouncementItem {
  id: string;
  tag: string;
  title: string;
  summary: string;
  meta: string;
  accent: string;
}

export const EVENT_CONFIG = {
  eventName: 'AGENTRON',
  eventType: '24-HOUR HACKATHON',
  eventTypeTitle: '24-Hour Hackathon',
  institution: "VIGNAN'S INSTITUTE OF INFORMATION TECHNOLOGY",
  institutionTitle: "Vignan's Institute of Information Technology",
  department: 'Department of CSE (Artificial Intelligence)',
  badgeLabel: 'CONDUCTED BY: DEPARTMENT OF CSE (ARTIFICIAL INTELLIGENCE)',
  mainTagline: 'Build the Future of Autonomous Intelligence',
  supportingTagline: 'BUILD. INNOVATE. CREATE.',

  // Official Event Details
  eventDatesDisplay: 'December 29th & 30th',
  teamSizeDisplay: '2–4 members',
  registrationFeeDisplay: '₹1,000 per team',
  themeDisplay: 'Agentic AI',
  registrationFormUrl:
    'https://docs.google.com/forms/d/e/1FAIpQLSeQkvY0zUaX_IJKWJXhQ-HjOTqyGweuqlWACF74r7px52zpzw/viewform',

  showCountdown: true,
  eventStartIso: '2026-12-29T00:00:00+05:30',
  eventDateDisplay: 'December 29th & 30th',

  teamSizeMin: 2,
  teamSizeMax: 4,

  perks: [
    {
      id: 'cash-prizes',
      title: 'Cash Prizes',
      description: 'Exciting cash rewards for top-performing autonomous intelligence solutions.',
      accent: '#EAB308',
    },
    {
      id: 'swags',
      title: 'Exciting Swags',
      description: 'Exclusive AGENTRON hackathon merchandise and developer collectibles.',
      accent: '#0077FF',
    },
    {
      id: 'food',
      title: 'Food & Refreshments',
      description: 'Meals, snacks, and energizing refreshments provided throughout the 24 hours.',
      accent: '#00A8CC',
    },
    {
      id: 'certificates',
      title: 'Certificates for All Participants',
      description: 'Official participation certificates issued to every competing builder.',
      accent: '#2563EB',
    },
    {
      id: 'mentorship',
      title: 'Mentorship',
      description: 'Direct technical guidance and architecture reviews from mentors.',
      accent: '#D97706',
    },
  ],

  organizingClubs: [
    {
      id: 'algozenith',
      name: 'ALGOZENITH VIIT CREW',
      logoSrc: '/assets/clubs-circle/algozenith.png',
      frameBg: '#FFFFFF',
      accent: '#38BDF8',
    },
    {
      id: 'igniters',
      name: 'IGNITERS CLUB VIIT',
      logoSrc: '/assets/clubs-circle/igniters.png',
      frameBg: '#FFFFFF',
      accent: '#FFC400',
    },
    {
      id: 'hackerrank',
      name: 'HACKERRANK CREW VIIT',
      logoSrc: '/assets/clubs-circle/hackerrank.png',
      frameBg: '#0E141E',
      accent: '#10B981',
    },
    {
      id: 'ieee-cis',
      name: 'IEEE STUDENT BRANCH & IEEE COMPUTATIONAL INTELLIGENCE SOCIETY',
      logoSrc: '/assets/clubs-circle/ieee-cis.png',
      frameBg: '#FFFFFF',
      accent: '#A855F7',
    },
    {
      id: 'gdg',
      name: 'GDG ON CAMPUS VIIT',
      logoSrc: '/assets/clubs-circle/gdg.png',
      frameBg: '#000000',
      accent: '#EF4444',
    },
    {
      id: 'gfg',
      name: 'GEEKS FOR GEEKS STUDENT CHAPTER VIIT',
      logoSrc: '/assets/clubs-circle/gfg.png',
      frameBg: '#FFFFFF',
      accent: '#22C55E',
    },
    {
      id: 'acm',
      name: 'ASSOCIATION FOR COMPUTING MACHINERY',
      logoSrc: '/assets/clubs-circle/acm.png',
      frameBg: '#FFFFFF',
      accent: '#F97316',
    },
  ] as OrganizingClub[],

  sponsors: [
    {
      id: 'sponsor-left',
      hand: 'left',
      tier: 'TITLE SPONSOR',
      name: 'SRI TECH Solutions',
      tagline: 'Strategic • Resource • Integration',
      logoSrc: '/assets/sponsors/sri-tech-circle.png',
      accent: '#EF4444',
    },
    {
      id: 'sponsor-right',
      hand: 'right',
      tier: 'ASSOCIATE SPONSOR',
      name: 'IEEE Student Branch',
      tagline: "Vignan's IIT Vishakhapatnam",
      logoSrc: '/assets/sponsors/ieee-circle.png',
      accent: '#38BDF8',
    },
  ] as SponsorItem[],

  announcements: [
    {
      id: 'reg-open',
      tag: 'LIVE DISPATCH // 01',
      title: 'Team Registrations Are Now Open',
      summary:
        'Assemble 2–4 builders per squad for AGENTRON 2K26. Early team confirmations unlock full campus hospitality, mentorship & official swags.',
      meta: '₹1,000 / TEAM • 2–4 MEMBERS',
      accent: '#38BDF8',
    },
    {
      id: 'dates-venue',
      tag: 'SUMMON SCHEDULE // 02',
      title: '24-Hour Non-Stop Sprint: Dec 29 & 30',
      summary:
        'Report to Vignan’s Institute of Information Technology (VIIT) for 24 continuous hours of building, midnight fuel, and live jury demos.',
      meta: 'DEC 29 – 30 • VIIT CAMPUS',
      accent: '#60A5FA',
    },
    {
      id: 'agentic-theme',
      tag: 'MAIN TRACK // 03',
      title: 'Theme: Age of Agentic AI',
      summary:
        'Engineer autonomous multi-agent systems that reason, plan, invoke tools, and ship real-world impact across industry workflows.',
      meta: 'AUTONOMOUS SYSTEMS • REAL DEMOS',
      accent: '#FACC15',
    },
    {
      id: 'prizes-patrons',
      tag: 'BIFROST ALERT // 04',
      title: 'Cash Prizes, Swags & Sponsor Perks',
      summary:
        'Compete for exciting cash rewards, mentor reviews, official certificates, and exclusive sponsor opportunities showcased below.',
      meta: 'CASH PRIZES • CERTIFICATES',
      accent: '#F87171',
    },
  ] as AnnouncementItem[],

  contacts: [
    {
      id: 'faculty-sainadh',
      category: 'Faculty Coordinator',
      role: 'FACULTY COORDINATOR',
      name: 'Mr. B A V L Sainadh',
      phone: '8500505033',
      telHref: 'tel:+918500505033',
      designation: 'Department of CSE (Artificial Intelligence)',
    },
    {
      id: 'student-sampath',
      category: 'Student Coordinator',
      role: 'STUDENT COORDINATOR',
      name: 'N. Sai Sampath Vasu',
      phone: '7382183616',
      telHref: 'tel:+917382183616',
      designation: 'Student Coordinator • AGENTRON',
    },
    {
      id: 'student-revanth',
      category: 'Student Coordinator',
      role: 'STUDENT COORDINATOR',
      name: 'S. Revanth Kumar',
      phone: '8106037155',
      telHref: 'tel:+918106037155',
      designation: 'Student Coordinator • AGENTRON',
    },
  ] as ContactPerson[],
};
