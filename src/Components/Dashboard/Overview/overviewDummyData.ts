import dayjs from "dayjs";
import { IDashboardOverviewData } from "@/types";

export const DUMMY_DASHBOARD_OVERVIEW: IDashboardOverviewData = {
  persona: {
    initials: "SA",
    roleLabel: "Community Super Admin",
    description:
      "Highest administrative authority inside Phoenix Park Village 2. Controls community configurations, user management, and subscription tier features.",
  },
  attentionItems: [
    {
      _id: "attention-verifications",
      kind: "VERIFICATIONS",
      title: "3 Resident Verifications Pending",
      subtitle: "Proof of ownership & TRN submissions",
      tone: "amber",
    },
    {
      _id: "attention-bank",
      kind: "BANK_RECONCILIATION",
      title: "Bank Reconciliation Awaiting Approval",
      subtitle: "NCB September statement ($18.45M JMD)",
      tone: "green",
    },
    {
      _id: "attention-visitors",
      kind: "VISITOR_EXCEPTIONS",
      title: "1 Visitor Exceptions at Gate",
      subtitle: "Awaiting management entry override",
      tone: "blue",
    },
    {
      _id: "attention-amenities",
      kind: "AMENITY_BOOKINGS",
      title: "2 Amenity Bookings Awaiting Approval",
      subtitle: "Property Manager review queue",
      tone: "amber",
    },
    {
      _id: "attention-election",
      kind: "ELECTION",
      title: "2026/2027 Election: Voting Window Open",
      subtitle: "74.2% Quorum met • 6 Executive posts",
      tone: "purple",
    },
    {
      _id: "attention-sos",
      kind: "SOS",
      title: "SOS",
      subtitle: "74.2% Quorum met • 6 Executive posts",
      tone: "red",
    },
  ],
  metrics: {
    residences: { occupied: 318, total: 340, residents: 846 },
    gateTraffic: { entries: 142, exits: 129, activeGuardPosts: 3 },
    dues: {
      collectedAmount: 4_680_000,
      currency: "JMD",
      targetPercent: 91.8,
      arrearsAmount: 420_000,
    },
    facilities: { openWorkOrders: 7, highPriority: 1, contractorsOnCall: 4 },
  },
  pendingVerificationsTotal: 3,
  pendingVerifications: [
    {
      _id: "verification-1",
      fullName: "Andre Williams",
      lot: "Lot 210",
      residentType: "Homeowner",
      address: "7 Poinciana Boulevard",
      appliedAt: dayjs().hour(8).minute(45).toISOString(),
      documentsCount: 3,
    },
    {
      _id: "verification-2",
      fullName: "Kadian Miller",
      lot: "Lot 88",
      residentType: "Tenant",
      address: "12 Hibiscus Close",
      appliedAt: dayjs().subtract(1, "day").hour(15).minute(15).toISOString(),
      documentsCount: 2,
    },
    {
      _id: "verification-3",
      fullName: "Travis Sterling",
      lot: "Lot 45",
      residentType: "Homeowner",
      address: "3 Royal Palm Drive",
      appliedAt: dayjs().subtract(2, "day").toISOString(),
      documentsCount: 2,
    },
  ],
  governance: {
    electionTitle: "2026/2027 Executive Committee",
    phaseLabel: "VOTING WINDOW OPEN",
    turnoutPercent: 74.2,
  },
};
