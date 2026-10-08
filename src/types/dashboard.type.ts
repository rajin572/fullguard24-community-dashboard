export type OverviewTone = "amber" | "green" | "blue" | "purple" | "red";

export type AttentionKind =
  | "VERIFICATIONS"
  | "BANK_RECONCILIATION"
  | "VISITOR_EXCEPTIONS"
  | "AMENITY_BOOKINGS"
  | "ELECTION"
  | "SOS";

export interface IAttentionItem {
  _id: string;
  kind: AttentionKind;
  title: string;
  subtitle: string;
  tone: OverviewTone;
}

export interface IDashboardPersona {
  initials: string;
  roleLabel: string;
  description: string;
}

export interface IDashboardMetrics {
  residences: {
    occupied: number;
    total: number;
    residents: number;
  };
  gateTraffic: {
    entries: number;
    exits: number;
    activeGuardPosts: number;
  };
  dues: {
    collectedAmount: number;
    currency: string;
    targetPercent: number;
    arrearsAmount: number;
  };
  facilities: {
    openWorkOrders: number;
    highPriority: number;
    contractorsOnCall: number;
  };
}

export type ResidentType = "Homeowner" | "Tenant";

export interface IPendingResidentVerification {
  _id: string;
  fullName: string;
  lot: string;
  residentType: ResidentType;
  address: string;
  appliedAt: string;
  documentsCount: number;
}

export interface IGovernanceSnapshot {
  electionTitle: string;
  phaseLabel: string;
  turnoutPercent: number;
}

export interface IDashboardOverviewData {
  persona: IDashboardPersona;
  attentionItems: IAttentionItem[];
  metrics: IDashboardMetrics;
  pendingVerificationsTotal: number;
  pendingVerifications: IPendingResidentVerification[];
  governance: IGovernanceSnapshot | null;
}

export interface IGetDashboardOverviewResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: IDashboardOverviewData;
}

export interface IOperationalAlert {
  _id: string;
  kind: AttentionKind;
  title: string;
  description: string;
  tone: OverviewTone;
}

export interface IGetOperationalAlertsResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: {
    estateName: string;
    statusMessage: string;
    alerts: IOperationalAlert[];
  };
}
