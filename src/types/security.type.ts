import { IMeta } from "./common.type";

export type IncidentStatus =
  | "INVESTIGATING"
  | "PATROL DISPATCHED"
  | "RESOLVED"
  | "REPORTED";

export interface IIncidentItem {
  _id: string;
  incidentId: string;
  category: string;
  summary: string;
  description: string;
  location: string;
  reportedTime: string;
  status: IncidentStatus;
  assignedOfficer?: {
    _id: string;
    officerName: string;
  };
  reporter?: string;
  createdAt?: string;
  updatedAt?: string;
}

export type SosAlertStatus = "DISPATCHING" | "RESOLVED" | "STANDBY";

export interface ISosAlertItem {
  _id: string;
  alertType: string;
  residentName: string;
  lot: string;
  time: string;
  status: SosAlertStatus;
  assignedUnit: {
    officerName: string;
    post: string;
  };
  audioStream: {
    active: boolean;
    label: string;
  };
  authoritiesNotified: {
    station: string;
    status: string;
  };
  createdAt?: string;
  updatedAt?: string;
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

export interface IGetIncidentListResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: {
    data: IIncidentItem[];
    meta: IMeta;
  };
}

export interface IGetIncidentDetailResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: IIncidentItem;
}

export interface IGetSosAlertsResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: {
    data: ISosAlertItem[];
    meta: IMeta;
  };
}

export interface IGetSecurityOverviewResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: ISecurityOverviewData;
}

export interface IUpdateIncidentStatusPayload {
  status: IncidentStatus;
  assignedOfficerId?: string;
  resolutionNotes?: string;
}

export interface IResolveSosAlertPayload {
  status: "RESOLVED";
  notes?: string;
}

