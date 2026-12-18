export interface CoordinatorProfile {
  id: string;
  code: string;
  name: string;
  initials: string;
  role: string;
  designation: string;
  phone: string;
  email: string;
  /**
   * Optional path to a coordinator portrait image (e.g. '/assets/coordinators/santosh.jpg').
   * Leave as null to display the futuristic HUD avatar placeholder frame.
   */
  photoSrc: string | null;
  accent: string;
}

export const COORDINATORS: CoordinatorProfile[] = [
  {
    id: 'coord-m-santosh',
    code: 'COORD // 01',
    name: 'M. Santosh',
    initials: 'MS',
    role: 'Role Placeholder',
    designation: 'Designation / Department Placeholder',
    phone: '+91 XXXXX XXXXX',
    email: 'contact@agentron.in',
    photoSrc: null,
    accent: '#00E5FF',
  },
  {
    id: 'coord-n-sampath',
    code: 'COORD // 02',
    name: 'N. Sampath',
    initials: 'NS',
    role: 'Role Placeholder',
    designation: 'Designation / Department Placeholder',
    phone: '+91 XXXXX XXXXX',
    email: 'contact@agentron.in',
    photoSrc: null,
    accent: '#14F1D9',
  },
  {
    id: 'coord-p-deekshith',
    code: 'COORD // 03',
    name: 'P. Deekshith',
    initials: 'PD',
    role: 'Role Placeholder',
    designation: 'Designation / Department Placeholder',
    phone: '+91 XXXXX XXXXX',
    email: 'contact@agentron.in',
    photoSrc: null,
    accent: '#38BDF8',
  },
  {
    id: 'coord-k-danush',
    code: 'COORD // 04',
    name: 'K. Danush',
    initials: 'KD',
    role: 'Role Placeholder',
    designation: 'Designation / Department Placeholder',
    phone: '+91 XXXXX XXXXX',
    email: 'contact@agentron.in',
    photoSrc: null,
    accent: '#A855F7',
  },
  {
    id: 'coord-p-murali',
    code: 'COORD // 05',
    name: 'P. Murali',
    initials: 'PM',
    role: 'Role Placeholder',
    designation: 'Designation / Department Placeholder',
    phone: '+91 XXXXX XXXXX',
    email: 'contact@agentron.in',
    photoSrc: null,
    accent: '#FFC400',
  },
  {
    id: 'coord-p-anjan',
    code: 'COORD // 06',
    name: 'P. Anjan',
    initials: 'PA',
    role: 'Role Placeholder',
    designation: 'Designation / Department Placeholder',
    phone: '+91 XXXXX XXXXX',
    email: 'contact@agentron.in',
    photoSrc: null,
    accent: '#FF1744',
  },
];
