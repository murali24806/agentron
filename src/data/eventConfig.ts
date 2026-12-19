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

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface AnnouncementItem {
  id: string;
  title: string;
  summary: string;
  meta: string;
}

export const EVENT_CONFIG = {
  eventName: 'AGENTRON',
  eventTypeTitle: '24-Hour Hackathon',
  institutionTitle: "Vignan's Institute of Information Technology",
  department: 'Department of CSE (Artificial Intelligence)',

  // Official Event Details
  eventDatesDisplay: 'December 29th & 30th',
  teamSizeDisplay: '2–4 members',
  registrationFeeDisplay: '₹1,000 per team',
  themeDisplay: 'Agentic AI',
  registrationFormUrl:
    'https://docs.google.com/forms/d/e/1FAIpQLSeQkvY0zUaX_IJKWJXhQ-HjOTqyGweuqlWACF74r7px52zpzw/viewform',

  showCountdown: true,
  // The countdown targets this moment; keep it in step with eventStartDisplay.
  eventStartIso: '2026-12-29T09:00:00+05:30',
  eventStartDisplay: 'DEC 29, 09:00 IST',
  eventDatesBadge: 'DEC 29–30, 2026',

  venueAddress: "Vignan's Institute of Information Technology, beside VSEZ, Duvvada, Visakhapatnam, Andhra Pradesh",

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
      tagline: "Vignan's IIT, Visakhapatnam",
      logoSrc: '/assets/sponsors/ieee-circle.png',
      accent: '#38BDF8',
    },
  ] as SponsorItem[],

  // Newest first: add a new announcement at the top of this list.
  announcements: [
    {
      id: 'reg-open',
      title: 'Team registrations are open',
      summary: 'Squads of 2–4 people. Register your team through the Google Form.',
      meta: '₹1,000 per team',
    },
    {
      id: 'schedule',
      title: '24 hours, starting Dec 29 at 09:00',
      summary: 'Build overnight on the VIIT campus, then demo live to the jury on Dec 30.',
      meta: 'Dec 29–30 · VIIT campus',
    },
    {
      id: 'theme',
      title: 'Theme: the age of agentic AI',
      summary: 'Build agents that reason, plan and use tools to solve a real problem.',
      meta: 'One track · live demos',
    },
    {
      id: 'prizes',
      title: 'Cash prizes, swag and certificates',
      summary: 'Top teams win cash prizes. Every participant gets a certificate, plus meals and mentor reviews.',
      meta: 'For every team',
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

  // Answers use only confirmed event facts. Add more as they are decided
  // (eligibility, what to bring, judging criteria, prize amounts).
  faqs: [
    {
      id: 'when-where',
      question: 'When and where is Agentron?',
      answer:
        "Dec 29–30, 2026 at Vignan's Institute of Information Technology (VIIT), beside VSEZ in Duvvada, Visakhapatnam. The 24 hours start at 09:00 IST on Dec 29.",
    },
    {
      id: 'team-size',
      question: 'How many people can be in a team?',
      answer: 'Teams have 2 to 4 members. Mix coders, AI builders and designers for the best results.',
    },
    {
      id: 'fee',
      question: 'Is there a registration fee?',
      answer:
        '₹1,000 per team, not per person. It covers venue entry, meals, midnight snacks, swag and certificates.',
    },
    {
      id: 'register',
      question: 'How do we register?',
      answer: 'Hit any Register or Join the Mission button on this site. It opens the team registration form.',
    },
    {
      id: 'theme',
      question: 'What will we build?',
      answer:
        'The theme is agentic AI: agents that reason, plan, use tools and act to solve a real problem. Final demos are presented live to the jury.',
    },
    {
      id: 'overnight',
      question: 'Is it really 24 hours non-stop?',
      answer:
        'Yes. Building runs overnight on campus, with meals, snacks and mentor reviews through the night, and demos on Dec 30.',
    },
    {
      id: 'prizes',
      question: 'What can we win?',
      answer:
        'Top teams win cash prizes. Every participant gets a certificate, plus swag and mentorship during the event.',
    },
    {
      id: 'travel',
      question: 'How do I get to the venue?',
      answer:
        'The nearest railway station is Duvvada (about 2.5 km, roughly 8 minutes by auto). City buses and cabs run along NH-16 via Gajuwaka. The venue map below has directions.',
    },
    {
      id: 'contact',
      question: 'Who do I contact with questions?',
      answer:
        'Call the coordinators: Mr. B A V L Sainadh (faculty) on 8500505033, N. Sai Sampath Vasu on 7382183616, or S. Revanth Kumar on 8106037155.',
    },
  ] as FaqItem[],
};
