export interface IAdminProfile {
  fullName: string;
  email: string;
  profileImage: string | null;
}

export interface IGetProfileResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: IAdminProfile;
}

export type PolicyTone = "success" | "warning" | "info";

export interface IOperationalPolicy {
  _id: string;
  title: string;
  description: string;
  value: string;
  tone: PolicyTone;
}

export interface ICommunitySettings {
  _id: string;
  legalName: string;
  parish: string;
  postalZone: string;
  policies: IOperationalPolicy[];
}

export interface IGetCommunitySettingsResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: ICommunitySettings;
}

export interface IUpdateCommunitySettingsPayload {
  legalName: string;
  parish: string;
  postalZone: string;
}

/** A community role: GET /v1/roles and GET /v1/roles/:id. */
export interface IRole {
  id: number;
  name: string;
  /** Dashboard permissions, e.g. "finance.invoices.view" (see utils/permissions). */
  permissions: string[];
  created_by: number | null;
  created_at: string;
  updated_at: string;
}
