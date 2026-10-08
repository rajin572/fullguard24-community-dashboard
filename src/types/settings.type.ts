import { IMeta } from "./common.type";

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

export type SettingsUserRole =
  | "president"
  | "vice_president"
  | "secretary"
  | "treasurer"
  | "property_manager"
  | "admin_staff"
  | "super_admin";

export type SettingsUserStatus = "ACTIVE" | "DEACTIVATED";

export interface ISettingsUser {
  _id: string;
  fullName: string;
  email: string;
  phone: string;
  role: SettingsUserRole;
  status: SettingsUserStatus;
  lastActiveAt: string;
}

export interface IGetSettingsUsersResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: {
    data: ISettingsUser[];
    meta: IMeta;
  };
}

export interface IInviteUserPayload {
  fullName: string;
  email: string;
  role: SettingsUserRole;
  phone: string;
}

export interface IDevelopmentPhase {
  _id: string;
  name: string;
  lots: number;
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
  developmentPhases: IDevelopmentPhase[];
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

export type PermissionCellStyle =
  | "text"
  | "neutral"
  | "success"
  | "warning"
  | "purple";

export interface IPermissionCell {
  label: string;
  style: PermissionCellStyle;
}

export type PermissionCapability =
  | "view"
  | "create"
  | "edit"
  | "approve"
  | "publish";

export interface IPermissionMatrixRow
  extends Record<PermissionCapability, IPermissionCell | null> {
  _id: string;
  module: string;
}

export interface IGetPermissionMatrixResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: IPermissionMatrixRow[];
}

export interface IAuditLogEntry {
  _id: string;
  createdAt: string;
  actorName: string;
  actorRole: string;
  action: string;
  module: string;
  target: string;
  diff: string | null;
  reason: string;
}

export interface IGetAuditLogsResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: {
    data: IAuditLogEntry[];
    meta: IMeta;
  };
}

export interface IGetSettingsSummaryResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: {
    usersCount: number;
    auditLogsCount: number;
  };
}
