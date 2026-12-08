import { IGuardRosterItem, ISecurityOverviewData } from "@/types";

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

