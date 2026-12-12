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

export type RoleUserStatus = "active" | "inactive" | "suspended";

/** Row of GET /v1/role-users and data of GET /v1/role-users/:id (the fields we use). */
export interface IRoleUser {
  id: number;
  role_id: number | null;
  community_id: number | null;
  user_type: string;
  first_name: string;
  last_name: string;
  email: string;
  phone: string | null;
  /** Absolute URL. */
  avatar: string | null;
  status: RoleUserStatus | string;
  suspended_until: string | null;
  last_login_at: string | null;
  created_at: string;
  role: Pick<IRole, "id" | "name" | "permissions" | "created_by"> | null;
}

export interface IGetRoleUsersArgs {
  page: number;
  per_page: number;
  search?: string;
}
