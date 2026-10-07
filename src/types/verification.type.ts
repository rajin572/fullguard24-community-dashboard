import { IMeta } from "./common.type";
import { TenureType } from "./household.type";

export type VerificationRequestStatus =
  | "PENDING_REVIEW"
  | "APPROVED"
  | "REJECTED"
  | "MORE_INFO_REQUESTED";

export interface IDocumentProof {
  id: string;
  name: string;
  fileName: string;
  fileSize: string;
  isVerified?: boolean;
  url?: string;
}

export interface IVerificationItem {
  _id: string;
  name: string;
  initials: string;
  lotNumber: string;
  tenure: TenureType;
  address: string;
  submittedAt: string;
  status: VerificationRequestStatus;
  trnNumber: string;
  phone: string;
  email: string;
  homeownerInfo?: string;
  proofs: IDocumentProof[];
  note: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface IGetVerificationListResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: {
    data: IVerificationItem[];
    meta: IMeta;
  };
}

export interface IGetVerificationDetailResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: IVerificationItem;
}

export interface IApproveVerificationPayload {
  verificationId: string;
  lotNumber?: string;
  issuePass?: boolean;
  provisionRfid?: boolean;
}

export interface IRejectVerificationPayload {
  verificationId: string;
  reason: string;
}

export interface IRequestMoreInfoPayload {
  verificationId: string;
  informationRequired: string;
}
