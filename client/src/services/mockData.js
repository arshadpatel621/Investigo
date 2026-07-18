// Mock Data Database for Karnataka State Police (KSP) Crime Intelligence

export const mockCases = [
  {
    id: "KA-2026-0042",
    title: "Cyber Fraud: Hubballi Phishing Syndicate",
    category: "Cyber Crime",
    status: "Under Investigation",
    severity: "High",
    district: "Hubballi-Dharwad",
    date: "2026-07-10",
    description: "A coordinated phishing network operating out of Hubballi, targeting senior citizens in Bengaluru with fake bank KYC updates. Over ₹1.2 Crore siphoned off using digital wallets and mule bank accounts. Intercepted server logs indicate connections to IPs outside the state.",
    firNumber: "FIR 145/2026, Cyber Crime Hubballi",
    officer: "Inspector Rajesh Gowda",
    suspects: ["S-001", "S-003"],
    evidence: [
      { id: "E-101", name: "12 Cloned SIM Cards", type: "Physical" },
      { id: "E-102", name: "VPN Server IP Logs (103.88.x.x)", type: "Digital" },
      { id: "E-103", name: "Recovered Asus ROG Laptop", type: "Physical" }
    ],
    timeline: [
      { date: "2026-07-10", label: "Initial Complaint", text: "Registered by victim G. Srinivas (retired KSRTC officer) losing ₹8.5 Lakhs." },
      { date: "2026-07-12", label: "Mule Account Traced", text: "Traced transaction path to a branch in Hubballi. Bank accounts frozen." },
      { date: "2026-07-15", label: "Raid & Apprehension", text: "Raid conducted at Hubballi hideout. Suspect Kiran Kumar arrested on-site." }
    ]
  },
  {
    id: "KA-2026-0089",
    title: "Organized Narcotics Distribution: Bengaluru Cyber-Drug Ring",
    category: "Narcotics",
    status: "Active",
    severity: "High",
    district: "Bengaluru City",
    date: "2026-06-28",
    description: "Distribution of high-grade synthetic drugs (MDMA, LSD) in Koramangala and Indiranagar via encrypted Telegram channels. Payments made through cryptocurrency. Delivered using anonymous local gig-worker courier accounts.",
    firNumber: "FIR 89/2026, CCB Narcotics Wing",
    officer: "ACP Smitha Patil",
    suspects: ["S-002", "S-004", "S-005"],
    evidence: [
      { id: "E-201", name: "350g MDMA Crystals", type: "Chemical" },
      { id: "E-202", name: "Telegram Chat Backups (User: @KarnDope)", type: "Digital" },
      { id: "E-203", name: "Crypto Wallet Address: bc1q...", type: "Digital" },
      { id: "E-204", name: "Vehicle KA-03-MJ-5678 (KTM RC 390)", type: "Vehicle" }
    ],
    timeline: [
      { date: "2026-06-28", label: "Drug Courier Intercepted", text: "Courier rider caught in Indiranagar with MDMA pills." },
      { date: "2026-07-02", label: "Crypto Analytics", text: "Chainalysis traces funds to a crypto wallet owned by suspect Sanjay Mehta." },
      { date: "2026-07-08", label: "Surveillance Active", text: "Wiretap authorization granted for suspect phone numbers." }
    ]
  },
  {
    id: "KA-2026-0112",
    title: "Financial Fraud: Mysuru Real Estate Ponzi Scheme",
    category: "Financial Fraud",
    status: "Solved",
    severity: "Medium",
    district: "Mysuru City",
    date: "2026-05-14",
    description: "Fake cooperative society promising 18% annual return on agriculture lands. Collected over ₹4.5 Crores from 120 investors. Directors fled with deposits, but primary organizer arrested near Kempegowda International Airport.",
    firNumber: "FIR 32/2026, Mysuru EOD Wing",
    officer: "DySP Manjunath Hegde",
    suspects: ["S-006"],
    evidence: [
      { id: "E-301", name: "Fake Land Registration Deeds", type: "Document" },
      { id: "E-302", name: "Seized Bank Account Statements", type: "Financial" },
      { id: "E-303", name: "KA-09-XX-1100 (Fortuner SUV)", type: "Vehicle" }
    ],
    timeline: [
      { date: "2026-05-14", label: "FIR Registered", text: "Collective complaints registered by Mysuru residents." },
      { date: "2026-05-20", label: "Bank Seizure", text: "Frozen ₹1.8 Crore cash in 4 bank accounts." },
      { date: "2026-06-15", label: "Arrest at Airport", text: "Vikas Hegde apprehended attempting boarding to Dubai." },
      { date: "2026-07-05", label: "Charge Sheet Filed", text: "Final charge sheet submitted to court. Case marked solved." }
    ]
  },
  {
    id: "KA-2026-0130",
    title: "Burglary & Gold Smuggling: Mangaluru Coastal Route",
    category: "Burglary",
    status: "Active",
    severity: "High",
    district: "Mangaluru City",
    date: "2026-07-05",
    description: "A series of high-value house break-ins targeting NRI locked houses in Mangaluru. Stolen gold ornaments are allegedly melted and integrated into coastal smuggling networks operating near the Mangaluru port. Links suspected to a local jewelry workshop.",
    firNumber: "FIR 212/2026, Kadri PS",
    officer: "Inspector Shivakumar",
    suspects: ["S-001", "S-007"],
    evidence: [
      { id: "E-401", name: "CCTV Footages (Black Scorpio SUV)", type: "Digital" },
      { id: "E-402", name: "Lock-breaking Tools", type: "Physical" }
    ],
    timeline: [
      { date: "2026-07-05", label: "Double Burglary Reported", text: "Break-ins reported on the same night in Kadri layout. 1.5kg gold stolen." },
      { date: "2026-07-07", label: "Vehicle Traced", text: "CCTV shows black Scorpio SUV fleeing toward Udupi highway." }
    ]
  },
  {
    id: "KA-2026-0155",
    title: "Organized Crime: Kalaburagi Illegal Sand Mining Syndicate",
    category: "Organized Crime",
    status: "Under Investigation",
    severity: "Medium",
    district: "Kalaburagi",
    date: "2026-07-01",
    description: "Extraction and illegal transport of riverbed sand along the Bhima river basin. Armed guards and spotters used to tracking police patrol movements. Clashes reported with local villagers.",
    firNumber: "FIR 99/2026, Afzalpur PS",
    officer: "ASP Abdul Azeez",
    suspects: ["S-008", "S-009"],
    evidence: [
      { id: "E-501", name: "Seized Sand Tipper Trucks (5 units)", type: "Vehicle" },
      { id: "E-502", name: "Unlicensed DBBL Shotgun", type: "Weapons" }
    ],
    timeline: [
      { date: "2026-07-01", label: "Night Patrol Raid", text: "Surprise raid by police team. Seized 3 trucks, but suspects escaped." },
      { date: "2026-07-06", label: "Informant Tip-off", text: "Informant reports gang leader is hiding in a farmhouse near Solapur." }
    ]
  }
];

export const mockSuspects = [
  {
    id: "S-001",
    name: "Kiran Kumar",
    alias: "Tech Kiran",
    age: 28,
    status: "In Custody",
    gang: "Hubli Phishing Syndicate",
    phone: "+91 99012 34567",
    vehicle: "KA-25-P-3344",
    address: "Vidyanagar, Hubballi",
    cases: ["KA-2026-0042", "KA-2026-0130"],
    associates: ["S-003", "S-007"],
    riskScore: 78
  },
  {
    id: "S-002",
    name: "Sanjay Mehta",
    alias: "Sanju Crypto",
    age: 32,
    status: "Wanted",
    gang: "Bangalore Cyber-Drug Ring",
    phone: "+91 98867 89012",
    vehicle: "KA-03-MJ-5678",
    address: "Koramangala, Bengaluru",
    cases: ["KA-2026-0089"],
    associates: ["S-004", "S-005"],
    riskScore: 92
  },
  {
    id: "S-003",
    name: "Naveen Shetty",
    alias: "Navi",
    age: 30,
    status: "Under Surveillance",
    gang: "Hubli Phishing Syndicate",
    phone: "+91 80956 77889",
    vehicle: "KA-25-Q-8899",
    address: "Gokul Road, Hubballi",
    cases: ["KA-2026-0042"],
    associates: ["S-001"],
    riskScore: 65
  },
  {
    id: "S-004",
    name: "Imran Khan",
    alias: "Rider Imran",
    age: 23,
    status: "In Custody",
    gang: "Bangalore Cyber-Drug Ring",
    phone: "+91 70123 45678",
    vehicle: "KA-01-XX-9900",
    address: "Neelasandra, Bengaluru",
    cases: ["KA-2026-0089"],
    associates: ["S-002"],
    riskScore: 62
  },
  {
    id: "S-005",
    name: "Dr. Aravind Swamy",
    alias: "Doc Swamy",
    age: 45,
    status: "Under Surveillance",
    gang: "None (Independent Provider)",
    phone: "+91 94480 98765",
    vehicle: "KA-03-Z-1000",
    address: "Jayanagar, Bengaluru",
    cases: ["KA-2026-0089"],
    associates: ["S-002"],
    riskScore: 85
  },
  {
    id: "S-006",
    name: "Vikas Hegde",
    alias: "Hegde Builder",
    age: 51,
    status: "In Custody",
    gang: "Ponzi Builders Mysuru",
    phone: "+91 94481 00223",
    vehicle: "KA-09-XX-1100",
    address: "Jayalakshmipuram, Mysuru",
    cases: ["KA-2026-0112"],
    associates: [],
    riskScore: 70
  },
  {
    id: "S-007",
    name: "Prashanth Shetty",
    alias: "Gold Prashanth",
    age: 39,
    status: "Wanted",
    gang: "Coastal Gold Syndicate",
    phone: "+91 88840 55443",
    vehicle: "KA-19-M-1122",
    address: "Bejai, Mangaluru",
    cases: ["KA-2026-0130"],
    associates: ["S-001"],
    riskScore: 89
  },
  {
    id: "S-008",
    name: "Yallappa Gowda",
    alias: "Sand King Yallappa",
    age: 48,
    status: "Wanted",
    gang: "Bhima Sand Syndicate",
    phone: "+91 99450 66778",
    vehicle: "KA-32-T-9000",
    address: "Afzalpur, Kalaburagi",
    cases: ["KA-2026-0155"],
    associates: ["S-009"],
    riskScore: 90
  },
  {
    id: "S-009",
    name: "Basavaraj Patil",
    alias: "Raju Spotter",
    age: 29,
    status: "Under Surveillance",
    gang: "Bhima Sand Syndicate",
    phone: "+91 88612 99887",
    vehicle: "KA-32-H-4560",
    address: "Jewargi, Kalaburagi",
    cases: ["KA-2026-0155"],
    associates: ["S-008"],
    riskScore: 58
  }
];

export const districtStats = [
  { name: "Bengaluru City", cases: 412, solved: 290, rate: 70 },
  { name: "Mysuru City", cases: 145, solved: 110, rate: 75 },
  { name: "Hubballi-Dharwad", cases: 189, solved: 130, rate: 68 },
  { name: "Mangaluru City", cases: 120, solved: 85, rate: 70 },
  { name: "Belagavi", cases: 98, solved: 62, rate: 63 },
  { name: "Kalaburagi", cases: 110, solved: 70, rate: 63 },
  { name: "Udupi", cases: 54, solved: 48, rate: 88 },
  { name: "Tumakuru", cases: 88, solved: 60, rate: 68 }
];

export const networkGraphData = {
  nodes: [
    // Case Nodes
    { id: "KA-2026-0042", type: "incident", label: "Phishing Case #0042", position: { x: 250, y: 100 } },
    { id: "KA-2026-0089", type: "incident", label: "Narcotics Case #0089", position: { x: 650, y: 350 } },
    { id: "KA-2026-0130", type: "incident", label: "Burglary Case #0130", position: { x: 100, y: 250 } },
    
    // Suspect Nodes
    { id: "S-001", type: "suspect", label: "Kiran Kumar", position: { x: 250, y: 250 } },
    { id: "S-002", type: "suspect", label: "Sanjay Mehta", position: { x: 500, y: 350 } },
    { id: "S-003", type: "suspect", label: "Naveen Shetty", position: { x: 400, y: 150 } },
    { id: "S-004", type: "suspect", label: "Imran Khan", position: { x: 500, y: 500 } },
    { id: "S-005", type: "suspect", label: "Dr. Aravind Swamy", position: { x: 650, y: 200 } },
    { id: "S-007", type: "suspect", label: "Prashanth Shetty", position: { x: 100, y: 400 } },

    // Vehicle/Communication Nodes
    { id: "D-9988", type: "phone", label: "+91 99012 34567", position: { x: 380, y: 300 } },
    { id: "V-5678", type: "vehicle", label: "KA-03-MJ-5678", position: { x: 350, y: 450 } }
  ],
  edges: [
    // Case Links
    { id: "e1", source: "S-001", target: "KA-2026-0042", label: "Primary Suspect" },
    { id: "e2", source: "S-003", target: "KA-2026-0042", label: "Co-accused" },
    { id: "e3", source: "S-001", target: "KA-2026-0130", label: "Linked via Alibi" },
    { id: "e4", source: "S-007", target: "KA-2026-0130", label: "Mastermind" },

    { id: "e5", source: "S-002", target: "KA-2026-0089", label: "Distributor" },
    { id: "e6", source: "S-004", target: "KA-2026-0089", label: "Delivery Rider" },
    { id: "e7", source: "S-005", target: "KA-2026-0089", label: "Financier" },

    // Suspect to Suspect Links
    { id: "e8", source: "S-001", target: "S-003", label: "Associates" },
    { id: "e9", source: "S-001", target: "S-007", label: "Frequent Callers" },
    { id: "e10", source: "S-002", target: "S-005", label: "Encrypted Comms" },
    { id: "e11", source: "S-002", target: "S-004", label: "Employer" },

    // Node attribute links
    { id: "e12", source: "S-001", target: "D-9988", label: "Registered Sim" },
    { id: "e13", source: "D-9988", target: "S-002", label: "Call History" },
    { id: "e14", source: "S-002", target: "V-5678", label: "Owner" }
  ]
};

// AI Response engine for conversational chatbot
export const getAIResponse = (query) => {
  const q = query.toLowerCase().trim();
  
  if (q.includes("hi") || q.includes("hello") || q.includes("help")) {
    return {
      text: "Investigo Intelligence AI online. Access level: **CONFIDENTIAL**. I have parsed the KSP Crime & Investigation Database. You can ask me questions about cases, suspects, vehicle logs, or query summaries. For example: \n\n* *'Summarize cyber crimes'* \n* *'Find details on Kiran Kumar'* \n* *'Which cases involve vehicle KA-03-MJ-5678?'*",
      citations: []
    };
  }

  if (q.includes("cyber") || q.includes("phishing") || q.includes("fraud")) {
    const cyberCases = mockCases.filter(c => c.category === "Cyber Crime");
    return {
      text: `Found **${cyberCases.length} active cyber crime investigations** in the database. \n\n**Case Profile: ${cyberCases[0].title}**\n* **FIR ID**: ${cyberCases[0].firNumber}\n* **Status**: ${cyberCases[0].status}\n* **Officer**: ${cyberCases[0].officer}\n* **Details**: ${cyberCases[0].description}\n\nKey suspects associated: **Kiran Kumar** (In Custody) and **Naveen Shetty** (Under Surveillance).`,
      citations: [
        { name: "FIR 145/2026 - Hubballi Cyber", url: "/cases?id=KA-2026-0042" }
      ]
    };
  }

  if (q.includes("kiran") || q.includes("s-001") || q.includes("tech kiran")) {
    const suspect = mockSuspects.find(s => s.id === "S-001");
    const cases = suspect.cases.join(", ");
    return {
      text: `### Suspect Profile: ${suspect.name} (${suspect.alias})\n* **Status**: ${suspect.status} \n* **Age**: ${suspect.age}\n* **Risk Rating**: \`78% (High)\`\n* **Gang Affiliation**: ${suspect.gang}\n* **Registered Phone**: ${suspect.phone}\n* **Vehicle Number**: ${suspect.vehicle}\n* **Associated Cases**: ${cases}\n\n**Intelligence Analyst Note**: Kiran was arrested on 2026-07-15 at the Hubballi hideout. Phone logs indicate calls to **Prashanth Shetty** (Wanted, Coastal Gold Syndicate) matching burglary locations in Mangaluru.`,
      citations: [
        { name: "Suspect Profile: S-001", url: `/network?suspect=S-001` },
        { name: "FIR 145/2026", url: "/cases?id=KA-2026-0042" }
      ]
    };
  }

  if (q.includes("narcotics") || q.includes("drug") || q.includes("sanjay") || q.includes("s-002")) {
    const drugCase = mockCases.find(c => c.id === "KA-2026-0089");
    return {
      text: `### Narcotics Case Alert: ${drugCase.title}\n* **FIR ID**: ${drugCase.firNumber}\n* **Status**: ${drugCase.status}\n* **Officer**: ${drugCase.officer}\n* **Severity**: \`CRITICAL\`\n\n**Investigative Details**: Encryption keys recovered from the courier rider's mobile phone link @KarnDope directly to suspect **Sanjay Mehta** (Wanted). Sanjay is believed to lead the Bangalore Cyber-Drug syndicate. Financial tracking shows wallet transactions siphoned into digital assets.`,
      citations: [
        { name: "FIR 89/2026 - Bangalore Narcotics", url: "/cases?id=KA-2026-0089" },
        { name: "Suspect Profile: S-002", url: "/network?suspect=S-002" }
      ]
    };
  }

  if (q.includes("ka-03-mj-5678") || q.includes("vehicle 5678") || q.includes("5678")) {
    const suspect = mockSuspects.find(s => s.vehicle === "KA-03-MJ-5678");
    const matchedCases = mockCases.filter(c => c.evidence.some(e => e.name.includes("KA-03-MJ-5678") || c.id === "KA-2026-0089"));
    return {
      text: `### Vehicle Intelligence Report\n* **Plate Number**: \`KA-03-MJ-5678\` (KTM RC 390, Black/Orange)\n* **Registered Owner**: **Sanjay Mehta** (Wanted)\n* **Associated Case**: ${matchedCases[0].title}\n\n**Automatic License Plate Recognition (ALPR) Alert**: This vehicle was flagged on 2026-07-14 02:45 AM crossing the Koramangala toll plaza. Mobile tower logs of active SIM cards mapping to Sanjay Mehta match this vehicle path.`,
      citations: [
        { name: "FIR 89/2026 Evidence", url: "/cases?id=KA-2026-0089" }
      ]
    };
  }

  if (q.includes("mining") || q.includes("sand") || q.includes("kalaburagi")) {
    const miningCase = mockCases.find(c => c.id === "KA-2026-0155");
    return {
      text: `### Sand Mining Syndicate: ${miningCase.title}\n* **FIR ID**: ${miningCase.firNumber}\n* **Status**: ${miningCase.status}\n* **Officer**: ${miningCase.officer}\n* **Current Actions**: Wiretapping active on local spotters. Target hideout identified near Solapur border. Inter-state police collaboration in progress.`,
      citations: [
        { name: "FIR 99/2026 - Afzalpur", url: "/cases?id=KA-2026-0155" }
      ]
    };
  }

  return {
    text: `Search complete for query: *"${query}"*. No exact database files matched. \n\nI recommend searching for keywords like **"cyber"**, **"narcotics"**, suspect name **"Kiran Kumar"**, or vehicle plate **"KA-03-MJ-5678"** for detailed intelligence logs.`,
    citations: []
  };
};
