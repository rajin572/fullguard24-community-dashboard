import { IMeta } from "./common.type";

export type WorkOrderPriority = "low" | "medium" | "high" | "critical";

export type WorkOrderStatus =
  | "SUBMITTED"
  | "IN PROGRESS"
  | "RESOLVED"
  | "CANCELLED";

export interface IWorkOrderItem {
  _id: string;
  ticketId: string;
  issueTitle: string;
  category: string;
  location: string;
  priority: WorkOrderPriority;
  assignedContractor: string;
  status: WorkOrderStatus;
  reportedDate: string;
  description: string;
  accessInstructions?: string;
  createdAt?: string;
  updatedAt?: string;
}

export type VendorContractStatus = "On-Contract Active" | "Inactive";

export interface IContractorVendorItem {
  _id: string;
  companyName: string;
  serviceCategory: string;
  primaryContact: string;
  phone: string;
  email: string;
  activeWorkOrders: number;
  status: VendorContractStatus;
  createdAt?: string;
  updatedAt?: string;
}

export interface ISlaMatrixItem {
  _id: string;
  classification: string;
  contractedTrade: string;
  onSiteTarget: string;
  maxResolution: string;
  escalationTrigger: string;
  level: "emergency" | "critical" | "high" | "medium";
}

export interface IContractorScorecardItem {
  _id: string;
  contractorName: string;
  tradeScope: string;
  assignedOrders: string;
  onTimeFix: string;
  complianceRate: string;
  standing: "EXCEEDS SLA" | "WITHIN SLA" | "BELOW SLA";
}

export interface ISlaPerformanceData {
  complianceRate: string;
  averageResolutionTime: string;
  firstTimeFixRatio: string;
  overdueBreachesCount: string;
  matrix: ISlaMatrixItem[];
  scorecard: IContractorScorecardItem[];
}

export interface ICreateWorkOrderPayload {
  issueTitle: string;
  category: string;
  priority: string;
  location: string;
  description: string;
  accessInstructions?: string;
}

export interface ICreateVendorPayload {
  companyName: string;
  serviceCategory: string;
  contactPerson: string;
  phone: string;
  email?: string;
}

export interface IAssignContractorPayload {
  contractorName: string;
  contractorId?: string;
  instructions?: string;
}

export interface IGetWorkOrderListResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: {
    data: IWorkOrderItem[];
    meta: IMeta;
  };
}

export interface IGetWorkOrderDetailResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: IWorkOrderItem;
}

export interface IGetVendorListResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: {
    data: IContractorVendorItem[];
    meta: IMeta;
  };
}

export interface IGetSlaPerformanceResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: ISlaPerformanceData;
}

