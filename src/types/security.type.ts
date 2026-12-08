export type IncidentStatus = "pending" | "in_progress" | "completed";

interface ISecurityReporter {
  id: number;
  first_name: string | null;
  last_name: string | null;
  phone: string | null;
  email?: string | null;
}

interface ISecurityResident {
  id: number;
  user_id: number;
  community_id: number;
  lot_number: string | null;
}

/** Row of GET /v1/admin/incident (data.reports.data). */
export interface IIncident {
  id: number;
  community_id: number;
  resident_id: number | null;
  guard_id: number | null;
  user_id: number | null;
  /** e.g. "Suspicious Vehicle" */
  classification: string;
  /** Severity: "low" | "medium" | ... */
  category: string | null;
  details: string | null;
  location_details: string | null;
  /** Absolute URLs */
  attachments: string[] | null;
  status: IncidentStatus;
  assigned_unit: string | null;
  assigned_officer: string | null;
  created_at: string;
  updated_at: string;
  resident: ISecurityResident | null;
  user: ISecurityReporter | null;
}

export interface IIncidentLog {
  id: number;
  incident_id: number;
  actor_id: number | null;
  title: string;
  subtitle: string | null;
  occurred_at: string;
  actor: { id: number; first_name: string | null; last_name: string | null } | null;
}

/** GET /v1/incident/:id */
export interface IIncidentDetails extends IIncident {
  community: { id: number; name: string } | null;
  logs: IIncidentLog[];
}

export interface IIncidentCounts {
  all: number;
  pending: number;
  in_progress: number;
  completed: number;
}

export interface IGetIncidentsArgs {
  page?: number;
  per_page?: number;
  search?: string;
  status?: "all" | IncidentStatus;
}

export type SosAlertStatus = "active" | "dispatched" | "resolved" | "cancelled";

/** Row of GET /v1/panic-alerts, and GET /v1/panic-alerts/:id (which adds `community`). */
export interface ISosAlert {
  id: number;
  alert_code: string;
  community_id: number;
  resident_id: number | null;
  guard_id: number | null;
  user_id: number | null;
  lot_number: string | null;
  latitude: number | null;
  longitude: number | null;
  status: SosAlertStatus;
  responding_officer: string | null;
  patrol_unit: string | null;
  patrol_phone: string | null;
  eta_minutes: number | null;
  is_audio_streaming: boolean;
  is_audio_muted: boolean;
  audio_channel: string | null;
  triggered_at: string | null;
  dispatched_at: string | null;
  resolved_at: string | null;
  cancelled_at: string | null;
  created_at: string;
  updated_at: string;
  user: ISecurityReporter | null;
  resident: ISecurityResident | null;
  community?: { id: number; name: string } | null;
}

export interface IGetSosAlertsArgs {
  page?: number;
  per_page?: number;
  status?: SosAlertStatus;
}

export type GuardStatus = "Active On Post" | "Roving Patrol" | "Off Duty";

export interface IGuardRosterItem {
  _id: string;
  officerName: string;
  badgeNumber: string;
  assignedPost: string;
  shiftWindow: string;
  comms: string;
  status: GuardStatus;
}

export interface ISecurityOverviewData {
  gatehouses: {
    gatehouse1: {
      title: string;
      status: string;
      officersCount: string;
      description: string;
    };
    gatehouse2: {
      title: string;
      status: string;
      officersCount: string;
      description: string;
    };
    noiseCurfew: {
      title: string;
      curfewTime: string;
      status: string;
      description: string;
    };
  };
  guardRoster: IGuardRosterItem[];
  kpis: {
    rfidClearances: {
      label: string;
      count: string;
      subtitle: string;
    };
    visitorQrScans: {
      label: string;
      count: string;
      subtitle: string;
    };
    deliveryCouriers: {
      label: string;
      count: string;
      subtitle: string;
    };
    curfewViolations: {
      label: string;
      count: string;
      subtitle: string;
    };
  };
}

export interface IGetSecurityOverviewResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: ISecurityOverviewData;
}
