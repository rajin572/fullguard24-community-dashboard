import { IMeta } from "./common.type";

export type OccupancyType = "OWNER OCCUPIED" | "TENANT OCCUPIED" | "VACANT";
export type FinancialStatus = "Current" | "Arrears";
export type VerificationStatus = "Verified" | "Under Review" | "Pending";

export interface ILotActivity {
  id: string;
  title: string;
  meta: string;
  dotColor: "green" | "blue" | "purple" | "amber";
}

export interface ILotItem {
  _id: string;
  lotNumber: string;
  rfidTag: string;
  primaryResident: string;
  phone: string;
  email: string;
  occupancy: OccupancyType;
  occupancyRole?: string;
  streetAddress: string;
  phase: string;
  financialStatus: FinancialStatus;
  arrearsAmount?: string;
  verificationStatus: VerificationStatus;
  moveInDate?: string;
  duesAssessment?: string;
  ledgerBalance?: string;
  standingStatus?: string;
  activityHistory?: ILotActivity[];
  createdAt?: string;
  updatedAt?: string;
}

export interface IGetLotListArgs {
  page?: number;
  limit?: number;
  searchTerm?: string;
  phase?: string;
  status?: string;
  occupancy?: string;
}

export interface IGetLotListResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: {
    data: ILotItem[];
    meta: IMeta;
  };
}

export interface IGetLotDetailsResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: ILotItem;
}

export interface ICreateLotPayload {
  lotNumber: string;
  phase: string;
  streetAddress: string;
  primaryResident: string;
  email: string;
  phone: string;
  occupancyRole: string;
  rfidTag?: string;
  duesAssessment?: string;
}

export interface IUpdateLotPayload extends Partial<ICreateLotPayload> {
  _id: string;
}

