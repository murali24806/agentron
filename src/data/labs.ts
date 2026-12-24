export interface LabAssignment {
  id: string;
  slotId: string;
  labName: string;
  sectorCode: string;
  room: string;
  teamName: string;
  teamLead: string;
  accent: string;
}

/**
 * Sample lab & team lead assignments.
 * Later, replace this array or load dynamically from your Admin Panel / API.
 */
export const LAB_ASSIGNMENTS: LabAssignment[] = [
  {
    id: 'lab-1',
    slotId: 'AG-101',
    labName: 'Mark Zuckerberg Lab',
    sectorCode: 'SEC-01',
    room: 'Block A · 2nd Floor',
    teamName: 'Pending Admin Sync',
    teamLead: 'To Be Assigned',
    accent: '#38BDF8',
  },
  {
    id: 'lab-2',
    slotId: 'AG-102',
    labName: 'Tim Berners-Lee Lab',
    sectorCode: 'SEC-02',
    room: 'Block A · 2nd Floor',
    teamName: 'Pending Admin Sync',
    teamLead: 'To Be Assigned',
    accent: '#22C55E',
  },
  {
    id: 'lab-3',
    slotId: 'AG-103',
    labName: 'Edgar F Codd Lab',
    sectorCode: 'SEC-03',
    room: 'Block B · 1st Floor',
    teamName: 'Pending Admin Sync',
    teamLead: 'To Be Assigned',
    accent: '#F97316',
  },
  {
    id: 'lab-4',
    slotId: 'AG-104',
    labName: 'Larry Page Lab',
    sectorCode: 'SEC-04',
    room: 'Block B · 1st Floor',
    teamName: 'Pending Admin Sync',
    teamLead: 'To Be Assigned',
    accent: '#A855F7',
  },
  {
    id: 'lab-5',
    slotId: 'AG-105',
    labName: 'James Gosling Lab',
    sectorCode: 'SEC-05',
    room: 'Block C · 3rd Floor',
    teamName: 'Pending Admin Sync',
    teamLead: 'To Be Assigned',
    accent: '#EF4444',
  },
  {
    id: 'lab-6',
    slotId: 'AG-106',
    labName: 'Dennis Ritchie Lab',
    sectorCode: 'SEC-06',
    room: 'Block C · 3rd Floor',
    teamName: 'Pending Admin Sync',
    teamLead: 'To Be Assigned',
    accent: '#FFDD00',
  },
  {
    id: 'lab-7',
    slotId: 'AG-107',
    labName: 'AB_03 Lab',
    sectorCode: 'SEC-07',
    room: 'AB Block · Ground Floor',
    teamName: 'Pending Admin Sync',
    teamLead: 'To Be Assigned',
    accent: '#38BDF8',
  },
  {
    id: 'lab-8',
    slotId: 'AG-108',
    labName: 'AB_04 Lab',
    sectorCode: 'SEC-08',
    room: 'AB Block · Ground Floor',
    teamName: 'Pending Admin Sync',
    teamLead: 'To Be Assigned',
    accent: '#22C55E',
  },
];
