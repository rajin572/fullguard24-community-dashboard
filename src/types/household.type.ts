import { IMeta } from "./common.type";

export type TenureType = "HOMEOWNER" | "TENANT";

export interface IHouseholdMember {
  id: string;
  name: string;
  relation: string;
  accessLevel: "Full Access" | "Limited Access" | "Guest";
}

export interface IRegisteredVehicle {
  id: string;
  makeModel: string;
  plateNumber: string;
  rfidTag: string;
  status: "Active" | "Inactive" | "Suspended";
}

export interface IHouseholdWorkOrder {
  id: string;
  title: string;
  category: string;
  resolutionStatus: string;
  status: "Completed" | "In Progress" | "Pending";
}

export interface IHouseholdInvoice {
  id: string;
  title: string;
  amount: string;
  status: "Paid" | "Pending" | "Overdue";
}

export interface IHouseholdItem {
  _id: string;
  lotNumber: string;
  lotNumberDisplay: string; // e.g. "#142"
  fullName: string;
  addressDisplay: string; // e.g. "Palm Crescent, Phase 2 (Phase 2)"
  streetAddress: string;
  phase: string;
  tenure: TenureType;
  registeredVehiclesCount: string; // e.g. "2 Plate Tags"
  epassStatus: string; // e.g. "Active (RFID)"
  duesStatus: "Up to date" | "Arrears";
  duesStatusDisplay?: string; // e.g. "Up to date" or "Arrears: $43,500 JMD"
  moveInDate: string; // e.g. "2023-04-12"
  phone: string;
  email: string;
  rfidTag: string;
  emergencyContact: string; // e.g. "Mrs. Beverly Campbell (+1 876 555-0195)"
  monthlyAssessment?: string; // e.g. "$15,000 JMD"
  accountStanding?: string; // e.g. "Paid In Full"
  members?: IHouseholdMember[];
  vehicles?: IRegisteredVehicle[];
  workOrders?: IHouseholdWorkOrder[];
  invoices?: IHouseholdInvoice[];
  createdAt?: string;
  updatedAt?: string;
}

export interface IGetHouseholdListArgs {
  page?: number;
  limit?: number;
  searchTerm?: string;
  phase?: string;
  tenure?: string;
}

export interface IGetHouseholdListResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: {
    data: IHouseholdItem[];
    meta: IMeta;
  };
}

export interface IGetHouseholdDetailsResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: IHouseholdItem;
}

export interface ICreateHouseholdPayload {
  lotNumber: string;
  fullName: string;
  streetAddress: string;
  phase: string;
  tenure: TenureType;
  phone: string;
  email: string;
  rfidTag?: string;
  emergencyContact?: string;
  moveInDate?: string;
}

export interface IUpdateHouseholdPayload extends Partial<ICreateHouseholdPayload> {
  _id: string;
}

