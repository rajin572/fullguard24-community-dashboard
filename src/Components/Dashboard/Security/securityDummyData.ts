import {
  IIncidentItem,
  ISosAlertItem,
  IGuardRosterItem,
  ISecurityOverviewData,
} from "@/types";

export const DUMMY_INCIDENTS: IIncidentItem[] = [
  {
    _id: "inc_003",
    incidentId: "inc_003",
    category: "Suspicious Vehicle",
    summary:
      "Dark blue tinted sedan parked near the back emergency perimeter gat...",
    description:
      "Dark blue tinted sedan parked near the back emergency perimeter gate with engine idling for over 40 minutes.",
    location: "Rear Emergency Perimeter Gate, Block D",
    reportedTime: "Today • 10:20 AM",
    status: "INVESTIGATING",
    reporter: "Security Patrol Unit 2",
    createdAt: "2026-10-07T10:20:00Z",
  },
  {
    _id: "inc_001",
    incidentId: "inc_001",
    category: "Speeding & Reckless Driving",
    summary:
      "Silver Honda Fit (Plate 7921 JR) drove through Palm Crescent playgrou...",
    description:
      "Silver Honda Fit (Plate 7921 JR) drove through Palm Crescent playground access lane exceeding community 25 km/h limit.",
    location: "Palm Crescent opposite Lot 138",
    reportedTime: "Yesterday • 5:40 PM",
    status: "PATROL DISPATCHED",
    assignedOfficer: {
      _id: "guard_4",
      officerName: "Patrol Officer Ricardo Vance",
    },
    reporter: "Lot 138 Resident",
    createdAt: "2026-10-06T17:40:00Z",
  },
  {
    _id: "inc_002",
    incidentId: "inc_002",
    category: "Noise Disturbance",
    summary:
      "High decibel sound system playing after 11:30 PM on Friday night.",
    description:
      "High decibel sound system playing after 11:30 PM on Friday night. Security patrol issued warning notice to resident.",
    location: "Hibiscus Way, Phase 2",
    reportedTime: "Aug 15, 2026 • 11:45 PM",
    status: "RESOLVED",
    reporter: "Phase 2 Watchman",
    createdAt: "2026-08-15T23:45:00Z",
  },
];

export const DUMMY_ACTIVE_SOS_ALERT: ISosAlertItem = {
  _id: "sos_101",
  alertType: "CRITICAL EMERGENCY: MEDICAL",
  residentName: "Marcus Campbell",
  lot: "Lot 142",
  time: "01:34 AM",
  status: "DISPATCHING",
  assignedUnit: {
    officerName: "Officer Kevin Reynolds",
    post: "Main Boulevard Gate 1 (North Barrier) Fast Response Unit",
  },
  audioStream: {
    active: true,
    label: "Secure Audio Live Buffer (Active)",
  },
  authoritiesNotified: {
    station: "JCF Greater Portmore Police Station",
    status: "Emergency dispatch call center connected. Unit dispatched.",
  },
  createdAt: "2026-10-07T01:34:00Z",
};

export const DUMMY_GUARD_ROSTER: IGuardRosterItem[] = [
  {
    _id: "guard_1",
    officerName: "Officer Courtney Reynolds",
    badgeNumber: "PSRA-8841",
    assignedPost: "Gate 1 (Main Entrance) - Barrier Lead",
    shiftWindow: "07:00 AM - 19:00 PM",
    comms: "+1 876 552 0000",
    status: "Active On Post",
  },
  {
    _id: "guard_2",
    officerName: "Officer Omar Sterling",
    badgeNumber: "PSRA-8892",
    assignedPost: "Gate 1 (Main Entrance) - Optical Verification",
    shiftWindow: "19:00 PM - 07:00 AM",
    comms: "+1 876 552 0001",
    status: "Active On Post",
  },
  {
    _id: "guard_3",
    officerName: "Officer Dwayne Campbell",
    badgeNumber: "PSRA-7201",
    assignedPost: "Gate 2 (Service Gate & Deliveries)",
    shiftWindow: "07:00 AM - 19:00 PM",
    comms: "+1 876 552 0003",
    status: "Active On Post",
  },
  {
    _id: "guard_4",
    officerName: "Patrol Officer Ricardo Vance",
    badgeNumber: "PSRA-6510",
    assignedPost: "Phase 2 & 3 Tactical Motorcycle Patrol",
    shiftWindow: "19:00 PM - 07:00 AM",
    comms: "+1 876 552 0004",
    status: "Roving Patrol",
  },
];

export const DUMMY_SECURITY_OVERVIEW: ISecurityOverviewData = {
  gatehouses: {
    gatehouse1: {
      title: "Gatehouse 1 (Main Entrance)",
      status: "Live",
      officersCount: "2 Armed Officers",
      description:
        "Dual RFID automated barrier arms and optical vehicle license plate clearance active.",
    },
    gatehouse2: {
      title: "Gatehouse 2 (Service / Residents)",
      status: "Operational",
      officersCount: "1 Officer On Duty",
      description:
        "Contractor credentialing and resident ePass fast-track clearance operational.",
    },
    noiseCurfew: {
      title: "Community Noise Curfew",
      curfewTime: "10:00 PM",
      status: "Enforced Active",
      description:
        "By-law clause 14B: Sound systems and excessive outdoor noise prohibited after 10:00 PM.",
    },
  },
  guardRoster: DUMMY_GUARD_ROSTER,
  kpis: {
    rfidClearances: {
      label: "RESIDENT RFID CLEARANCES",
      count: "642 Entries",
      subtitle: "100% automated gate arm",
    },
    visitorQrScans: {
      label: "VERIFIED VISITOR QR SCANS",
      count: "189 Scans",
      subtitle: "Pre-authorized passes",
    },
    deliveryCouriers: {
      label: "DELIVERY & COURIERS",
      count: "48 Deliveries",
      subtitle: "Amazon / Fedex / DHL",
    },
    curfewViolations: {
      label: "CURFEW VIOLATIONS",
      count: "0 Logged",
      subtitle: "Perimeter calm",
    },
  },
};

