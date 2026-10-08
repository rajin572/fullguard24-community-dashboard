import { IMeta } from "./common.type";

export type NoticePriority = "IMPORTANT" | "SECURITY" | "URGENT" | "GENERAL";

export interface ICommunityNotice {
  _id: string;
  headline: string;
  priority: NoticePriority;
  category: string;
  content: string;
  date: string;
  issuedBy: string;
  senderRole?: string;
  targetPhases: string[];
  targetDescription: string;
  deliveryRate: number;
  status: "Delivered" | "Pending" | "Draft";
  createdAt?: string;
  updatedAt?: string;
}

export interface IActiveUtilityNotice {
  _id: string;
  headline: string;
  description: string;
  estRestoration: string;
  affectedUtility: string;
  isActive: boolean;
  createdAt?: string;
}

export interface IGetCommunityNoticesResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: {
    data: ICommunityNotice[];
    meta: IMeta;
  };
}

export interface IGetActiveUtilityNoticeResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: IActiveUtilityNotice | null;
}

export interface ICreateNoticePayload {
  headline: string;
  priority: string;
  senderRole: string;
  content: string;
  targetPhases: string[];
}
