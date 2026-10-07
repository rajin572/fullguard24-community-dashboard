import { IMeta } from "./common.type";

export type VisitorType = "Guest" | "Delivery" | "Contractor" | "Taxi / Ride" | "Family";

export type VisitorPassStatus = "ACTIVE" | "UPCOMING" | "COMPLETED";

export interface IVisitorActivityItem {
  _id: string;
  visitorName: string;
  phone: string;
  type: VisitorType;
  destinationLot: string;
  destinationStreet: string;
  date: string;
  timeRange: string;
  vehiclePlate: string;
  entryTime: string;
  exitTime?: string;
  passStatus: VisitorPassStatus;
  createdAt?: string;
  updatedAt?: string;
}

export type ExceptionType =
  | "Unannounced Arrival"
  | "Contractor Extension"
  | "Vehicle Plate Mismatch";

export type ExceptionStatus = "PENDING_REVIEW" | "RESOLVED_ALLOWED" | "RESOLVED_DENIED";

export interface IVisitorExceptionItem {
  _id: string;
  visitorSubject: string;
  details: string;
  destinationLot: string;
  destinationHost: string;
  exceptionType: ExceptionType;
  reportedTime: string;
  gateLocation: string;
  status: ExceptionStatus;
  reason?: string;
  overrideNotes?: string;
  createdAt?: string;
  updatedAt?: string;
}

export type WatchlistSeverity = "CRITICAL_SEVERITY" | "HIGH_SEVERITY" | "MEDIUM_CAUTION";

export interface IWatchlistItem {
  _id: string;
  subjectName: string;
  licensePlate?: string;
  severity: WatchlistSeverity;
  date: string;
  reason: string;
  issuedBy: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface IGetVisitorActivityListResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: {
    data: IVisitorActivityItem[];
    meta: IMeta;
  };
}

export interface IGetVisitorExceptionListResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: {
    data: IVisitorExceptionItem[];
    meta: IMeta;
  };
}

export interface IGetWatchlistResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: {
    data: IWatchlistItem[];
    meta: IMeta;
  };
}

export interface IResolveExceptionPayload {
  exceptionId: string;
  action: "ALLOW" | "DENY";
  overrideNotes?: string;
}

export interface ICreateWatchlistFlagPayload {
  subjectName: string;
  licensePlate?: string;
  severity: WatchlistSeverity;
  reason: string;
}

