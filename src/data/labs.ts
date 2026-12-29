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

export const LAB_ASSIGNMENTS: LabAssignment[] = [
  {
    "id": "lab-1",
    "slotId": "SEC-01",
    "labName": "Mark Zuckerberg Lab",
    "sectorCode": "SEC-01",
    "room": "Block A · 2nd Floor",
    "teamName": "17 Teams Assigned",
    "teamLead": "Search Team ID or click to browse",
    "accent": "#38BDF8"
  },
  {
    "id": "lab-2",
    "slotId": "SEC-02",
    "labName": "Tim Berners-Lee Lab",
    "sectorCode": "SEC-02",
    "room": "Block A · 2nd Floor",
    "teamName": "21 Teams Assigned",
    "teamLead": "Search Team ID or click to browse",
    "accent": "#22C55E"
  },
  {
    "id": "lab-3",
    "slotId": "SEC-03",
    "labName": "Edgar F Codd Lab",
    "sectorCode": "SEC-03",
    "room": "Block B · 1st Floor",
    "teamName": "17 Teams Assigned",
    "teamLead": "Search Team ID or click to browse",
    "accent": "#F97316"
  },
  {
    "id": "lab-4",
    "slotId": "SEC-04",
    "labName": "Larry Page Lab",
    "sectorCode": "SEC-04",
    "room": "Block B · 1st Floor",
    "teamName": "18 Teams Assigned",
    "teamLead": "Search Team ID or click to browse",
    "accent": "#A855F7"
  },
  {
    "id": "lab-5",
    "slotId": "SEC-05",
    "labName": "James Gosling Lab",
    "sectorCode": "SEC-05",
    "room": "Block C · 3rd Floor",
    "teamName": "16 Teams Assigned",
    "teamLead": "Search Team ID or click to browse",
    "accent": "#EF4444"
  },
  {
    "id": "lab-6",
    "slotId": "SEC-06",
    "labName": "Dennis Ritchie Lab",
    "sectorCode": "SEC-06",
    "room": "Block C · 3rd Floor",
    "teamName": "16 Teams Assigned",
    "teamLead": "Search Team ID or click to browse",
    "accent": "#FFDD00"
  },
  {
    "id": "lab-7",
    "slotId": "SEC-07",
    "labName": "AB_03 Lab",
    "sectorCode": "SEC-07",
    "room": "AB Block · Ground Floor",
    "teamName": "16 Teams Assigned",
    "teamLead": "Search Team ID or click to browse",
    "accent": "#38BDF8"
  },
  {
    "id": "lab-8",
    "slotId": "SEC-08",
    "labName": "AB_04 Lab",
    "sectorCode": "SEC-08",
    "room": "AB Block · Ground Floor",
    "teamName": "5 Teams Assigned",
    "teamLead": "Search Team ID or click to browse",
    "accent": "#22C55E"
  }
];

export const TEAM_LAB_ASSIGNMENTS: LabAssignment[] = [
  {
    "id": "ag-001",
    "slotId": "AG-001",
    "labName": "Dennis Ritchie Lab",
    "sectorCode": "SEC-06",
    "room": "Block C · 3rd Floor",
    "teamName": "AI ALPHA SQUAD",
    "teamLead": "THANDRA DILEEP KUMAR",
    "accent": "#FFDD00"
  },
  {
    "id": "ag-002",
    "slotId": "AG-002",
    "labName": "Dennis Ritchie Lab",
    "sectorCode": "SEC-06",
    "room": "Block C · 3rd Floor",
    "teamName": "THUNDER CODERS",
    "teamLead": "Sayed Arfa Kareem",
    "accent": "#FFDD00"
  },
  {
    "id": "ag-003",
    "slotId": "AG-003",
    "labName": "Dennis Ritchie Lab",
    "sectorCode": "SEC-06",
    "room": "Block C · 3rd Floor",
    "teamName": "NYXORA",
    "teamLead": "Pediredla Durga Sai Abhinav",
    "accent": "#FFDD00"
  },
  {
    "id": "ag-004",
    "slotId": "AG-004",
    "labName": "Dennis Ritchie Lab",
    "sectorCode": "SEC-06",
    "room": "Block C · 3rd Floor",
    "teamName": "Agent zero",
    "teamLead": "Srujan yasaswi",
    "accent": "#FFDD00"
  },
  {
    "id": "ag-005",
    "slotId": "AG-005",
    "labName": "Dennis Ritchie Lab",
    "sectorCode": "SEC-06",
    "room": "Block C · 3rd Floor",
    "teamName": "jcsp- phoenix",
    "teamLead": "srija",
    "accent": "#FFDD00"
  },
  {
    "id": "ag-006",
    "slotId": "AG-006",
    "labName": "Dennis Ritchie Lab",
    "sectorCode": "SEC-06",
    "room": "Block C · 3rd Floor",
    "teamName": "AI rangers",
    "teamLead": "Pragnya Vikram",
    "accent": "#FFDD00"
  },
  {
    "id": "ag-007",
    "slotId": "AG-007",
    "labName": "Dennis Ritchie Lab",
    "sectorCode": "SEC-06",
    "room": "Block C · 3rd Floor",
    "teamName": "Qubrix",
    "teamLead": "PRIYANSU PATNAIK",
    "accent": "#FFDD00"
  },
  {
    "id": "ag-008",
    "slotId": "AG-008",
    "labName": "Dennis Ritchie Lab",
    "sectorCode": "SEC-06",
    "room": "Block C · 3rd Floor",
    "teamName": "JOVIS (Journey of Voice Intelligence Systems)",
    "teamLead": "Gunti. Sharath",
    "accent": "#FFDD00"
  },
  {
    "id": "ag-009",
    "slotId": "AG-009",
    "labName": "Dennis Ritchie Lab",
    "sectorCode": "SEC-06",
    "room": "Block C · 3rd Floor",
    "teamName": "Half byte",
    "teamLead": "G.Yashmith",
    "accent": "#FFDD00"
  },
  {
    "id": "ag-010",
    "slotId": "AG-010",
    "labName": "Dennis Ritchie Lab",
    "sectorCode": "SEC-06",
    "room": "Block C · 3rd Floor",
    "teamName": "Tech Titans",
    "teamLead": "D Hari Kishor Varma",
    "accent": "#FFDD00"
  },
  {
    "id": "ag-011",
    "slotId": "AG-011",
    "labName": "Dennis Ritchie Lab",
    "sectorCode": "SEC-06",
    "room": "Block C · 3rd Floor",
    "teamName": "Nikithas team",
    "teamLead": "Nikitha alumuru",
    "accent": "#FFDD00"
  },
  {
    "id": "ag-012",
    "slotId": "AG-012",
    "labName": "Dennis Ritchie Lab",
    "sectorCode": "SEC-06",
    "room": "Block C · 3rd Floor",
    "teamName": "NEURO",
    "teamLead": "Kurmadasu jeevan kumar",
    "accent": "#FFDD00"
  },
  {
    "id": "ag-013",
    "slotId": "AG-013",
    "labName": "Dennis Ritchie Lab",
    "sectorCode": "SEC-06",
    "room": "Block C · 3rd Floor",
    "teamName": "EPOCH INTELLIGENCE",
    "teamLead": "J.Yashika",
    "accent": "#FFDD00"
  },
  {
    "id": "ag-014",
    "slotId": "AG-014",
    "labName": "Dennis Ritchie Lab",
    "sectorCode": "SEC-06",
    "room": "Block C · 3rd Floor",
    "teamName": "NEXUS",
    "teamLead": "ERIGILA SUNHITH SAI DEV RAJ",
    "accent": "#FFDD00"
  },
  {
    "id": "ag-015",
    "slotId": "AG-015",
    "labName": "Dennis Ritchie Lab",
    "sectorCode": "SEC-06",
    "room": "Block C · 3rd Floor",
    "teamName": "Knight Riders",
    "teamLead": "Arnipalli Chamdeep",
    "accent": "#FFDD00"
  },
  {
    "id": "ag-016",
    "slotId": "AG-016",
    "labName": "Edgar F Codd Lab",
    "sectorCode": "SEC-03",
    "room": "Block B · 1st Floor",
    "teamName": "Straw Hat",
    "teamLead": "Sai kumar",
    "accent": "#F97316"
  },
  {
    "id": "ag-017",
    "slotId": "AG-017",
    "labName": "Edgar F Codd Lab",
    "sectorCode": "SEC-03",
    "room": "Block B · 1st Floor",
    "teamName": "Nexora",
    "teamLead": "B. Gowtham",
    "accent": "#F97316"
  },
  {
    "id": "ag-018",
    "slotId": "AG-018",
    "labName": "Edgar F Codd Lab",
    "sectorCode": "SEC-03",
    "room": "Block B · 1st Floor",
    "teamName": "Quantum crew",
    "teamLead": "Jahnavi pilli",
    "accent": "#F97316"
  },
  {
    "id": "ag-019",
    "slotId": "AG-019",
    "labName": "Edgar F Codd Lab",
    "sectorCode": "SEC-03",
    "room": "Block B · 1st Floor",
    "teamName": "SYNOVA",
    "teamLead": "Bindu madhavi penugonda",
    "accent": "#F97316"
  },
  {
    "id": "ag-020",
    "slotId": "AG-020",
    "labName": "Edgar F Codd Lab",
    "sectorCode": "SEC-03",
    "room": "Block B · 1st Floor",
    "teamName": "Forge",
    "teamLead": "Shaik Shajahan",
    "accent": "#F97316"
  },
  {
    "id": "ag-021",
    "slotId": "AG-021",
    "labName": "Edgar F Codd Lab",
    "sectorCode": "SEC-03",
    "room": "Block B · 1st Floor",
    "teamName": "Tech Titans",
    "teamLead": "SONTYANA RAVITEJA",
    "accent": "#F97316"
  },
  {
    "id": "ag-022",
    "slotId": "AG-022",
    "labName": "Edgar F Codd Lab",
    "sectorCode": "SEC-03",
    "room": "Block B · 1st Floor",
    "teamName": "Next gen",
    "teamLead": "Potnuru Divyanshi",
    "accent": "#F97316"
  },
  {
    "id": "ag-023",
    "slotId": "AG-023",
    "labName": "Edgar F Codd Lab",
    "sectorCode": "SEC-03",
    "room": "Block B · 1st Floor",
    "teamName": "Syntax Squad",
    "teamLead": "Sri Charvitha",
    "accent": "#F97316"
  },
  {
    "id": "ag-024",
    "slotId": "AG-024",
    "labName": "Edgar F Codd Lab",
    "sectorCode": "SEC-03",
    "room": "Block B · 1st Floor",
    "teamName": "VOIDX",
    "teamLead": "N.Tarun",
    "accent": "#F97316"
  },
  {
    "id": "ag-025",
    "slotId": "AG-025",
    "labName": "Edgar F Codd Lab",
    "sectorCode": "SEC-03",
    "room": "Block B · 1st Floor",
    "teamName": "VoxNova",
    "teamLead": "RAVADA HASHINI",
    "accent": "#F97316"
  },
  {
    "id": "ag-026",
    "slotId": "AG-026",
    "labName": "Edgar F Codd Lab",
    "sectorCode": "SEC-03",
    "room": "Block B · 1st Floor",
    "teamName": "VYBE team",
    "teamLead": "Karnam.Divya sree",
    "accent": "#F97316"
  },
  {
    "id": "ag-027",
    "slotId": "AG-027",
    "labName": "Edgar F Codd Lab",
    "sectorCode": "SEC-03",
    "room": "Block B · 1st Floor",
    "teamName": "Ai boys",
    "teamLead": "Likhithkumar",
    "accent": "#F97316"
  },
  {
    "id": "ag-028",
    "slotId": "AG-028",
    "labName": "Edgar F Codd Lab",
    "sectorCode": "SEC-03",
    "room": "Block B · 1st Floor",
    "teamName": "Hackoholics",
    "teamLead": "Geethika",
    "accent": "#F97316"
  },
  {
    "id": "ag-029",
    "slotId": "AG-029",
    "labName": "Edgar F Codd Lab",
    "sectorCode": "SEC-03",
    "room": "Block B · 1st Floor",
    "teamName": "NOVA",
    "teamLead": "MOHAMMED AMAN",
    "accent": "#F97316"
  },
  {
    "id": "ag-030",
    "slotId": "AG-030",
    "labName": "Edgar F Codd Lab",
    "sectorCode": "SEC-03",
    "room": "Block B · 1st Floor",
    "teamName": "CodeNova",
    "teamLead": "Datti Greeshma",
    "accent": "#F97316"
  },
  {
    "id": "ag-031",
    "slotId": "AG-031",
    "labName": "Edgar F Codd Lab",
    "sectorCode": "SEC-03",
    "room": "Block B · 1st Floor",
    "teamName": "Tokenizers",
    "teamLead": "AALLA DAMODARA SAI DARAHAS",
    "accent": "#F97316"
  },
  {
    "id": "ag-032",
    "slotId": "AG-032",
    "labName": "Mark Zuckerberg Lab",
    "sectorCode": "SEC-01",
    "room": "Block A · 2nd Floor",
    "teamName": "Logicore",
    "teamLead": "Vadapalli Sahassra Jaagruti",
    "accent": "#38BDF8"
  },
  {
    "id": "ag-033",
    "slotId": "AG-033",
    "labName": "Mark Zuckerberg Lab",
    "sectorCode": "SEC-01",
    "room": "Block A · 2nd Floor",
    "teamName": "Hackpulse core",
    "teamLead": "A.Mohan vivek",
    "accent": "#38BDF8"
  },
  {
    "id": "ag-034",
    "slotId": "AG-034",
    "labName": "Mark Zuckerberg Lab",
    "sectorCode": "SEC-01",
    "room": "Block A · 2nd Floor",
    "teamName": "HACK TITANS",
    "teamLead": "MANEPALLI SANTHOSH",
    "accent": "#38BDF8"
  },
  {
    "id": "ag-035",
    "slotId": "AG-035",
    "labName": "Mark Zuckerberg Lab",
    "sectorCode": "SEC-01",
    "room": "Block A · 2nd Floor",
    "teamName": "Forger",
    "teamLead": "M Anjana Sri Vaishnavi",
    "accent": "#38BDF8"
  },
  {
    "id": "ag-036",
    "slotId": "AG-036",
    "labName": "Mark Zuckerberg Lab",
    "sectorCode": "SEC-01",
    "room": "Block A · 2nd Floor",
    "teamName": "QUANTUM QUARKS",
    "teamLead": "Mani Chandhana Adari",
    "accent": "#38BDF8"
  },
  {
    "id": "ag-037",
    "slotId": "AG-037",
    "labName": "Mark Zuckerberg Lab",
    "sectorCode": "SEC-01",
    "room": "Block A · 2nd Floor",
    "teamName": "Omnivoca",
    "teamLead": "Sappa Tanvika",
    "accent": "#38BDF8"
  },
  {
    "id": "ag-038",
    "slotId": "AG-038",
    "labName": "Mark Zuckerberg Lab",
    "sectorCode": "SEC-01",
    "room": "Block A · 2nd Floor",
    "teamName": "VoxFusion",
    "teamLead": "Andey Harshitha Sriya",
    "accent": "#38BDF8"
  },
  {
    "id": "ag-039",
    "slotId": "AG-039",
    "labName": "Mark Zuckerberg Lab",
    "sectorCode": "SEC-01",
    "room": "Block A · 2nd Floor",
    "teamName": "ZENITH",
    "teamLead": "Srirangam Divya Sri",
    "accent": "#38BDF8"
  },
  {
    "id": "ag-040",
    "slotId": "AG-040",
    "labName": "Mark Zuckerberg Lab",
    "sectorCode": "SEC-01",
    "room": "Block A · 2nd Floor",
    "teamName": "Compass crew",
    "teamLead": "K.sri kavya",
    "accent": "#38BDF8"
  },
  {
    "id": "ag-041",
    "slotId": "AG-041",
    "labName": "Mark Zuckerberg Lab",
    "sectorCode": "SEC-01",
    "room": "Block A · 2nd Floor",
    "teamName": "Nova Tech",
    "teamLead": "Talari Likitha",
    "accent": "#38BDF8"
  },
  {
    "id": "ag-042",
    "slotId": "AG-042",
    "labName": "Mark Zuckerberg Lab",
    "sectorCode": "SEC-01",
    "room": "Block A · 2nd Floor",
    "teamName": "TEAM NEXORA",
    "teamLead": "Haswanth Balaji",
    "accent": "#38BDF8"
  },
  {
    "id": "ag-043",
    "slotId": "AG-043",
    "labName": "Mark Zuckerberg Lab",
    "sectorCode": "SEC-01",
    "room": "Block A · 2nd Floor",
    "teamName": "Tech Titans",
    "teamLead": "Abhiram Charan",
    "accent": "#38BDF8"
  },
  {
    "id": "ag-044",
    "slotId": "AG-044",
    "labName": "Mark Zuckerberg Lab",
    "sectorCode": "SEC-01",
    "room": "Block A · 2nd Floor",
    "teamName": "Technova",
    "teamLead": "Kona yashaswini",
    "accent": "#38BDF8"
  },
  {
    "id": "ag-045",
    "slotId": "AG-045",
    "labName": "Mark Zuckerberg Lab",
    "sectorCode": "SEC-01",
    "room": "Block A · 2nd Floor",
    "teamName": "Echomind",
    "teamLead": "Ch.yasaswini",
    "accent": "#38BDF8"
  },
  {
    "id": "ag-046",
    "slotId": "AG-046",
    "labName": "Mark Zuckerberg Lab",
    "sectorCode": "SEC-01",
    "room": "Block A · 2nd Floor",
    "teamName": "Quantum crew",
    "teamLead": "G Tejaswi",
    "accent": "#38BDF8"
  },
  {
    "id": "ag-047",
    "slotId": "AG-047",
    "labName": "Mark Zuckerberg Lab",
    "sectorCode": "SEC-01",
    "room": "Block A · 2nd Floor",
    "teamName": "Code catalysts",
    "teamLead": "D.Jahnavi",
    "accent": "#38BDF8"
  },
  {
    "id": "ag-048",
    "slotId": "AG-048",
    "labName": "Tim Berners-Lee Lab",
    "sectorCode": "SEC-02",
    "room": "Block A · 2nd Floor",
    "teamName": "TEAM ZERO",
    "teamLead": "MANGA YUVAN SURYA",
    "accent": "#22C55E"
  },
  {
    "id": "ag-049",
    "slotId": "AG-049",
    "labName": "Tim Berners-Lee Lab",
    "sectorCode": "SEC-02",
    "room": "Block A · 2nd Floor",
    "teamName": "Talk Tech",
    "teamLead": "Deekshitha Balusu",
    "accent": "#22C55E"
  },
  {
    "id": "ag-050",
    "slotId": "AG-050",
    "labName": "Tim Berners-Lee Lab",
    "sectorCode": "SEC-02",
    "room": "Block A · 2nd Floor",
    "teamName": "NXT GEN",
    "teamLead": "Susmitha Yelakala",
    "accent": "#22C55E"
  },
  {
    "id": "ag-051",
    "slotId": "AG-051",
    "labName": "Tim Berners-Lee Lab",
    "sectorCode": "SEC-02",
    "room": "Block A · 2nd Floor",
    "teamName": "A.Priya",
    "teamLead": "Adapa Priya",
    "accent": "#22C55E"
  },
  {
    "id": "ag-052",
    "slotId": "AG-052",
    "labName": "Tim Berners-Lee Lab",
    "sectorCode": "SEC-02",
    "room": "Block A · 2nd Floor",
    "teamName": "Ai pioneers",
    "teamLead": "Kosuru Vara Poojitha",
    "accent": "#22C55E"
  },
  {
    "id": "ag-053",
    "slotId": "AG-053",
    "labName": "Tim Berners-Lee Lab",
    "sectorCode": "SEC-02",
    "room": "Block A · 2nd Floor",
    "teamName": "Ctrl Freaks",
    "teamLead": "NAVARA UAHAA SHRUTI",
    "accent": "#22C55E"
  },
  {
    "id": "ag-054",
    "slotId": "AG-054",
    "labName": "Tim Berners-Lee Lab",
    "sectorCode": "SEC-02",
    "room": "Block A · 2nd Floor",
    "teamName": "Team AI",
    "teamLead": "Madhumita",
    "accent": "#22C55E"
  },
  {
    "id": "ag-055",
    "slotId": "AG-055",
    "labName": "Tim Berners-Lee Lab",
    "sectorCode": "SEC-02",
    "room": "Block A · 2nd Floor",
    "teamName": "VOXNEXUS",
    "teamLead": "K.Yasaswi srinivas",
    "accent": "#22C55E"
  },
  {
    "id": "ag-056",
    "slotId": "AG-056",
    "labName": "Tim Berners-Lee Lab",
    "sectorCode": "SEC-02",
    "room": "Block A · 2nd Floor",
    "teamName": "PHANTOMS",
    "teamLead": "Chiriki yaswanth",
    "accent": "#22C55E"
  },
  {
    "id": "ag-057",
    "slotId": "AG-057",
    "labName": "Tim Berners-Lee Lab",
    "sectorCode": "SEC-02",
    "room": "Block A · 2nd Floor",
    "teamName": "Autonox",
    "teamLead": "Abhinav",
    "accent": "#22C55E"
  },
  {
    "id": "ag-058",
    "slotId": "AG-058",
    "labName": "Tim Berners-Lee Lab",
    "sectorCode": "SEC-02",
    "room": "Block A · 2nd Floor",
    "teamName": "THE GEMZ CODERS",
    "teamLead": "SHAIK FAUWAD UR REHMAN",
    "accent": "#22C55E"
  },
  {
    "id": "ag-059",
    "slotId": "AG-059",
    "labName": "Tim Berners-Lee Lab",
    "sectorCode": "SEC-02",
    "room": "Block A · 2nd Floor",
    "teamName": "HAKK TEACH WARRIORS",
    "teamLead": "Ch.Ashrith bhupal",
    "accent": "#22C55E"
  },
  {
    "id": "ag-060",
    "slotId": "AG-060",
    "labName": "Tim Berners-Lee Lab",
    "sectorCode": "SEC-02",
    "room": "Block A · 2nd Floor",
    "teamName": "BUG SLAYERS",
    "teamLead": "Ch.janaki",
    "accent": "#22C55E"
  },
  {
    "id": "ag-061",
    "slotId": "AG-061",
    "labName": "Tim Berners-Lee Lab",
    "sectorCode": "SEC-02",
    "room": "Block A · 2nd Floor",
    "teamName": "Axiom",
    "teamLead": "D. Krishna Sampath",
    "accent": "#22C55E"
  },
  {
    "id": "ag-062",
    "slotId": "AG-062",
    "labName": "Tim Berners-Lee Lab",
    "sectorCode": "SEC-02",
    "room": "Block A · 2nd Floor",
    "teamName": "Quad X",
    "teamLead": "Thedlapu Shamita",
    "accent": "#22C55E"
  },
  {
    "id": "ag-063",
    "slotId": "AG-063",
    "labName": "Tim Berners-Lee Lab",
    "sectorCode": "SEC-02",
    "room": "Block A · 2nd Floor",
    "teamName": "Team Elite",
    "teamLead": "K. Deekshitha",
    "accent": "#22C55E"
  },
  {
    "id": "ag-064",
    "slotId": "AG-064",
    "labName": "Tim Berners-Lee Lab",
    "sectorCode": "SEC-02",
    "room": "Block A · 2nd Floor",
    "teamName": "MSD",
    "teamLead": "M.Hansika",
    "accent": "#22C55E"
  },
  {
    "id": "ag-065",
    "slotId": "AG-065",
    "labName": "Tim Berners-Lee Lab",
    "sectorCode": "SEC-02",
    "room": "Block A · 2nd Floor",
    "teamName": "Ai Sigma Squad",
    "teamLead": "P. Aditya",
    "accent": "#22C55E"
  },
  {
    "id": "ag-066",
    "slotId": "AG-066",
    "labName": "Tim Berners-Lee Lab",
    "sectorCode": "SEC-02",
    "room": "Block A · 2nd Floor",
    "teamName": "Cognify",
    "teamLead": "Adireddi Sravya",
    "accent": "#22C55E"
  },
  {
    "id": "ag-067",
    "slotId": "AG-067",
    "labName": "Tim Berners-Lee Lab",
    "sectorCode": "SEC-02",
    "room": "Block A · 2nd Floor",
    "teamName": "Apex Builders",
    "teamLead": "B. Murali Vamsi Krishna",
    "accent": "#22C55E"
  },
  {
    "id": "ag-068",
    "slotId": "AG-068",
    "labName": "Tim Berners-Lee Lab",
    "sectorCode": "SEC-02",
    "room": "Block A · 2nd Floor",
    "teamName": "Maximilian",
    "teamLead": "Sakkuru Bhomic",
    "accent": "#22C55E"
  },
  {
    "id": "ag-069",
    "slotId": "AG-069",
    "labName": "AB_03 Lab",
    "sectorCode": "SEC-07",
    "room": "AB Block · Ground Floor",
    "teamName": "Kairos",
    "teamLead": "Anmol Sahu",
    "accent": "#38BDF8"
  },
  {
    "id": "ag-070",
    "slotId": "AG-070",
    "labName": "AB_03 Lab",
    "sectorCode": "SEC-07",
    "room": "AB Block · Ground Floor",
    "teamName": "TRIVEERA",
    "teamLead": "BOKAM CHARAN PRANEETH",
    "accent": "#38BDF8"
  },
  {
    "id": "ag-071",
    "slotId": "AG-071",
    "labName": "AB_03 Lab",
    "sectorCode": "SEC-07",
    "room": "AB Block · Ground Floor",
    "teamName": "NEXORA",
    "teamLead": "Gollapalli Lakshmidurga",
    "accent": "#38BDF8"
  },
  {
    "id": "ag-072",
    "slotId": "AG-072",
    "labName": "AB_03 Lab",
    "sectorCode": "SEC-07",
    "room": "AB Block · Ground Floor",
    "teamName": "NEURIX",
    "teamLead": "Atmakuri Rashmitha",
    "accent": "#38BDF8"
  },
  {
    "id": "ag-073",
    "slotId": "AG-073",
    "labName": "AB_03 Lab",
    "sectorCode": "SEC-07",
    "room": "AB Block · Ground Floor",
    "teamName": "AgentX4",
    "teamLead": "Ashritha Boddapalli",
    "accent": "#38BDF8"
  },
  {
    "id": "ag-074",
    "slotId": "AG-074",
    "labName": "AB_03 Lab",
    "sectorCode": "SEC-07",
    "room": "AB Block · Ground Floor",
    "teamName": "Team Pheonixx",
    "teamLead": "Tenneti V N K Sreevasthav",
    "accent": "#38BDF8"
  },
  {
    "id": "ag-075",
    "slotId": "AG-075",
    "labName": "AB_03 Lab",
    "sectorCode": "SEC-07",
    "room": "AB Block · Ground Floor",
    "teamName": "TEAM AGENTRA",
    "teamLead": "Bhavana Anjali",
    "accent": "#38BDF8"
  },
  {
    "id": "ag-076",
    "slotId": "AG-076",
    "labName": "AB_03 Lab",
    "sectorCode": "SEC-07",
    "room": "AB Block · Ground Floor",
    "teamName": "Team NOVA",
    "teamLead": "S.ANKITHA",
    "accent": "#38BDF8"
  },
  {
    "id": "ag-077",
    "slotId": "AG-077",
    "labName": "AB_03 Lab",
    "sectorCode": "SEC-07",
    "room": "AB Block · Ground Floor",
    "teamName": "Veltrix",
    "teamLead": "TIRUMALLA NAGA AISHWARYA",
    "accent": "#38BDF8"
  },
  {
    "id": "ag-078",
    "slotId": "AG-078",
    "labName": "AB_03 Lab",
    "sectorCode": "SEC-07",
    "room": "AB Block · Ground Floor",
    "teamName": "Stark Coders",
    "teamLead": "M. Jashwanth Kumar",
    "accent": "#38BDF8"
  },
  {
    "id": "ag-079",
    "slotId": "AG-079",
    "labName": "AB_03 Lab",
    "sectorCode": "SEC-07",
    "room": "AB Block · Ground Floor",
    "teamName": "NonSync",
    "teamLead": "Shaik Umar Althaf",
    "accent": "#38BDF8"
  },
  {
    "id": "ag-080",
    "slotId": "AG-080",
    "labName": "AB_03 Lab",
    "sectorCode": "SEC-07",
    "room": "AB Block · Ground Floor",
    "teamName": "Project -k",
    "teamLead": "D.Bharadwaj",
    "accent": "#38BDF8"
  },
  {
    "id": "ag-081",
    "slotId": "AG-081",
    "labName": "AB_03 Lab",
    "sectorCode": "SEC-07",
    "room": "AB Block · Ground Floor",
    "teamName": "Quadcore",
    "teamLead": "Hanshitha Priya",
    "accent": "#38BDF8"
  },
  {
    "id": "ag-082",
    "slotId": "AG-082",
    "labName": "AB_03 Lab",
    "sectorCode": "SEC-07",
    "room": "AB Block · Ground Floor",
    "teamName": "CHITTI – The Bot",
    "teamLead": "Nanepalli Venkata Sai Jaswanth",
    "accent": "#38BDF8"
  },
  {
    "id": "ag-083",
    "slotId": "AG-083",
    "labName": "Dennis Ritchie Lab",
    "sectorCode": "SEC-06",
    "room": "Block C · 3rd Floor",
    "teamName": "Cyber sparks",
    "teamLead": "CH. HYMAVATHIDIMPLE",
    "accent": "#FFDD00"
  },
  {
    "id": "ag-084",
    "slotId": "AG-084",
    "labName": "Edgar F Codd Lab",
    "sectorCode": "SEC-03",
    "room": "Block B · 1st Floor",
    "teamName": "Team Elite",
    "teamLead": "K. Noshini",
    "accent": "#F97316"
  },
  {
    "id": "ag-085",
    "slotId": "AG-085",
    "labName": "Mark Zuckerberg Lab",
    "sectorCode": "SEC-01",
    "room": "Block A · 2nd Floor",
    "teamName": "PARTH X",
    "teamLead": "RACHAMALLA SARAT ANJAN RAJ",
    "accent": "#38BDF8"
  },
  {
    "id": "ag-086",
    "slotId": "AG-086",
    "labName": "James Gosling Lab",
    "sectorCode": "SEC-05",
    "room": "Block C · 3rd Floor",
    "teamName": "Avengersz",
    "teamLead": "Charan Sanipinni",
    "accent": "#EF4444"
  },
  {
    "id": "ag-087",
    "slotId": "AG-087",
    "labName": "AB_04 Lab",
    "sectorCode": "SEC-08",
    "room": "AB Block · Ground Floor",
    "teamName": "DOOMSDAY",
    "teamLead": "MURAPAKA SAIKIRAN",
    "accent": "#22C55E"
  },
  {
    "id": "ag-088",
    "slotId": "AG-088",
    "labName": "AB_03 Lab",
    "sectorCode": "SEC-07",
    "room": "AB Block · Ground Floor",
    "teamName": "SONIQ",
    "teamLead": "Pothirendi Hari Sagar",
    "accent": "#38BDF8"
  },
  {
    "id": "ag-089",
    "slotId": "AG-089",
    "labName": "AB_03 Lab",
    "sectorCode": "SEC-07",
    "room": "AB Block · Ground Floor",
    "teamName": "ReZolvers AI",
    "teamLead": "DUDDU LOHIT",
    "accent": "#38BDF8"
  },
  {
    "id": "ag-090",
    "slotId": "AG-090",
    "labName": "James Gosling Lab",
    "sectorCode": "SEC-05",
    "room": "Block C · 3rd Floor",
    "teamName": "The Mavericks",
    "teamLead": "Chowdary Yashwanth",
    "accent": "#EF4444"
  },
  {
    "id": "ag-091",
    "slotId": "AG-091",
    "labName": "James Gosling Lab",
    "sectorCode": "SEC-05",
    "room": "Block C · 3rd Floor",
    "teamName": "Code renegades",
    "teamLead": "Rambilli shashank",
    "accent": "#EF4444"
  },
  {
    "id": "ag-092",
    "slotId": "AG-092",
    "labName": "James Gosling Lab",
    "sectorCode": "SEC-05",
    "room": "Block C · 3rd Floor",
    "teamName": "Pheonix",
    "teamLead": "Mohit Sai Satyanaryana",
    "accent": "#EF4444"
  },
  {
    "id": "ag-093",
    "slotId": "AG-093",
    "labName": "AB_04 Lab",
    "sectorCode": "SEC-08",
    "room": "AB Block · Ground Floor",
    "teamName": "404 TEAM NAME NOT FOUND",
    "teamLead": "BODDETI BHASKAR",
    "accent": "#22C55E"
  },
  {
    "id": "ag-094",
    "slotId": "AG-094",
    "labName": "AB_04 Lab",
    "sectorCode": "SEC-08",
    "room": "AB Block · Ground Floor",
    "teamName": "Elite Force",
    "teamLead": "M SRI CHAKRADHAR",
    "accent": "#22C55E"
  },
  {
    "id": "ag-095",
    "slotId": "AG-095",
    "labName": "AB_04 Lab",
    "sectorCode": "SEC-08",
    "room": "AB Block · Ground Floor",
    "teamName": "Hack Vengers",
    "teamLead": "Vathada Meenamrutha",
    "accent": "#22C55E"
  },
  {
    "id": "ag-096",
    "slotId": "AG-096",
    "labName": "AB_04 Lab",
    "sectorCode": "SEC-08",
    "room": "AB Block · Ground Floor",
    "teamName": "Code Titans",
    "teamLead": "S.Jhansi",
    "accent": "#22C55E"
  },
  {
    "id": "ag-097",
    "slotId": "AG-097",
    "labName": "Larry Page Lab",
    "sectorCode": "SEC-04",
    "room": "Block B · 1st Floor",
    "teamName": "Quad squad",
    "teamLead": "Nainasha Induri",
    "accent": "#A855F7"
  },
  {
    "id": "ag-098",
    "slotId": "AG-098",
    "labName": "Larry Page Lab",
    "sectorCode": "SEC-04",
    "room": "Block B · 1st Floor",
    "teamName": "Techies",
    "teamLead": "Korupolu Pranathi",
    "accent": "#A855F7"
  },
  {
    "id": "ag-099",
    "slotId": "AG-099",
    "labName": "Larry Page Lab",
    "sectorCode": "SEC-04",
    "room": "Block B · 1st Floor",
    "teamName": "ASYNC ASTRA",
    "teamLead": "Satya Charanya Pasagadugula",
    "accent": "#A855F7"
  },
  {
    "id": "ag-100",
    "slotId": "AG-100",
    "labName": "Larry Page Lab",
    "sectorCode": "SEC-04",
    "room": "Block B · 1st Floor",
    "teamName": "Team NDG",
    "teamLead": "Matta Praveen hanok",
    "accent": "#A855F7"
  },
  {
    "id": "ag-101",
    "slotId": "AG-101",
    "labName": "Larry Page Lab",
    "sectorCode": "SEC-04",
    "room": "Block B · 1st Floor",
    "teamName": "Toofan",
    "teamLead": "Riya Choudhary",
    "accent": "#A855F7"
  },
  {
    "id": "ag-102",
    "slotId": "AG-102",
    "labName": "Larry Page Lab",
    "sectorCode": "SEC-04",
    "room": "Block B · 1st Floor",
    "teamName": "Cybrats",
    "teamLead": "SAHITHI PENMETSA",
    "accent": "#A855F7"
  },
  {
    "id": "ag-103",
    "slotId": "AG-103",
    "labName": "Larry Page Lab",
    "sectorCode": "SEC-04",
    "room": "Block B · 1st Floor",
    "teamName": "Orbit",
    "teamLead": "Palteru Rushitha",
    "accent": "#A855F7"
  },
  {
    "id": "ag-104",
    "slotId": "AG-104",
    "labName": "Larry Page Lab",
    "sectorCode": "SEC-04",
    "room": "Block B · 1st Floor",
    "teamName": "Mars",
    "teamLead": "Kurma Iswarya",
    "accent": "#A855F7"
  },
  {
    "id": "ag-105",
    "slotId": "AG-105",
    "labName": "Larry Page Lab",
    "sectorCode": "SEC-04",
    "room": "Block B · 1st Floor",
    "teamName": "ZeroIQ",
    "teamLead": "Chavatapalli Dinesh Prakash",
    "accent": "#A855F7"
  },
  {
    "id": "ag-106",
    "slotId": "AG-106",
    "labName": "Larry Page Lab",
    "sectorCode": "SEC-04",
    "room": "Block B · 1st Floor",
    "teamName": "UltronX",
    "teamLead": "Boddepalli Pavan Kumar",
    "accent": "#A855F7"
  },
  {
    "id": "ag-107",
    "slotId": "AG-107",
    "labName": "Larry Page Lab",
    "sectorCode": "SEC-04",
    "room": "Block B · 1st Floor",
    "teamName": "AgentForge",
    "teamLead": "Gorle chaya sri",
    "accent": "#A855F7"
  },
  {
    "id": "ag-108",
    "slotId": "AG-108",
    "labName": "James Gosling Lab",
    "sectorCode": "SEC-05",
    "room": "Block C · 3rd Floor",
    "teamName": "Team Pixels",
    "teamLead": "K Gyanendra kumar",
    "accent": "#EF4444"
  },
  {
    "id": "ag-109",
    "slotId": "AG-109",
    "labName": "James Gosling Lab",
    "sectorCode": "SEC-05",
    "room": "Block C · 3rd Floor",
    "teamName": "OpenMic",
    "teamLead": "Uma pathi raja",
    "accent": "#EF4444"
  },
  {
    "id": "ag-110",
    "slotId": "AG-110",
    "labName": "James Gosling Lab",
    "sectorCode": "SEC-05",
    "room": "Block C · 3rd Floor",
    "teamName": "CodeCrafters",
    "teamLead": "KARRI GAYATHRI",
    "accent": "#EF4444"
  },
  {
    "id": "ag-111",
    "slotId": "AG-111",
    "labName": "James Gosling Lab",
    "sectorCode": "SEC-05",
    "room": "Block C · 3rd Floor",
    "teamName": "Team Pixels",
    "teamLead": "K.Gayatri",
    "accent": "#EF4444"
  },
  {
    "id": "ag-112",
    "slotId": "AG-112",
    "labName": "James Gosling Lab",
    "sectorCode": "SEC-05",
    "room": "Block C · 3rd Floor",
    "teamName": "Team Agentics",
    "teamLead": "Akash",
    "accent": "#EF4444"
  },
  {
    "id": "ag-113",
    "slotId": "AG-113",
    "labName": "James Gosling Lab",
    "sectorCode": "SEC-05",
    "room": "Block C · 3rd Floor",
    "teamName": "Codesters",
    "teamLead": "Mohammad Ibadur Rehman",
    "accent": "#EF4444"
  },
  {
    "id": "ag-114",
    "slotId": "AG-114",
    "labName": "James Gosling Lab",
    "sectorCode": "SEC-05",
    "room": "Block C · 3rd Floor",
    "teamName": "Innonexus",
    "teamLead": "P Vyashnavi",
    "accent": "#EF4444"
  },
  {
    "id": "ag-115",
    "slotId": "AG-115",
    "labName": "James Gosling Lab",
    "sectorCode": "SEC-05",
    "room": "Block C · 3rd Floor",
    "teamName": "Agent Siri-ous",
    "teamLead": "Jyoshna Yallapu",
    "accent": "#EF4444"
  },
  {
    "id": "ag-116",
    "slotId": "AG-116",
    "labName": "James Gosling Lab",
    "sectorCode": "SEC-05",
    "room": "Block C · 3rd Floor",
    "teamName": "Keyboard smashers",
    "teamLead": "Kona Dedeepya",
    "accent": "#EF4444"
  },
  {
    "id": "ag-117",
    "slotId": "AG-117",
    "labName": "James Gosling Lab",
    "sectorCode": "SEC-05",
    "room": "Block C · 3rd Floor",
    "teamName": "Guardians of galaxy",
    "teamLead": "Doppa Vennela",
    "accent": "#EF4444"
  },
  {
    "id": "ag-118",
    "slotId": "AG-118",
    "labName": "James Gosling Lab",
    "sectorCode": "SEC-05",
    "room": "Block C · 3rd Floor",
    "teamName": "Team Pioneers",
    "teamLead": "Medisetti Anusha",
    "accent": "#EF4444"
  },
  {
    "id": "ag-119",
    "slotId": "AG-119",
    "labName": "James Gosling Lab",
    "sectorCode": "SEC-05",
    "room": "Block C · 3rd Floor",
    "teamName": "Beatrix",
    "teamLead": "Mohan Vamsi Bheesetti",
    "accent": "#EF4444"
  },
  {
    "id": "ag-120",
    "slotId": "AG-120",
    "labName": "Larry Page Lab",
    "sectorCode": "SEC-04",
    "room": "Block B · 1st Floor",
    "teamName": "QuadraAI",
    "teamLead": "M. Chandrika",
    "accent": "#A855F7"
  },
  {
    "id": "ag-121",
    "slotId": "AG-121",
    "labName": "Larry Page Lab",
    "sectorCode": "SEC-04",
    "room": "Block B · 1st Floor",
    "teamName": "Thor",
    "teamLead": "P ritwik",
    "accent": "#A855F7"
  },
  {
    "id": "ag-122",
    "slotId": "AG-122",
    "labName": "Larry Page Lab",
    "sectorCode": "SEC-04",
    "room": "Block B · 1st Floor",
    "teamName": "APXGP Rookies",
    "teamLead": "B Sri Karthik",
    "accent": "#A855F7"
  },
  {
    "id": "ag-123",
    "slotId": "AG-123",
    "labName": "Larry Page Lab",
    "sectorCode": "SEC-04",
    "room": "Block B · 1st Floor",
    "teamName": "Debuggers",
    "teamLead": "Busala Amruta Vani",
    "accent": "#A855F7"
  },
  {
    "id": "ag-124",
    "slotId": "AG-124",
    "labName": "Larry Page Lab",
    "sectorCode": "SEC-04",
    "room": "Block B · 1st Floor",
    "teamName": "The Untitled",
    "teamLead": "Lam Kundana",
    "accent": "#A855F7"
  },
  {
    "id": "ag-125",
    "slotId": "AG-125",
    "labName": "Larry Page Lab",
    "sectorCode": "SEC-04",
    "room": "Block B · 1st Floor",
    "teamName": "Asgard vox",
    "teamLead": "KILLI YAMINISRI",
    "accent": "#A855F7"
  },
  {
    "id": "ag-126",
    "slotId": "AG-126",
    "labName": "Larry Page Lab",
    "sectorCode": "SEC-04",
    "room": "Block B · 1st Floor",
    "teamName": "Syncode",
    "teamLead": "Dalu Omkar",
    "accent": "#A855F7"
  }
];
