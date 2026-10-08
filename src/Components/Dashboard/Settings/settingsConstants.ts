import { SettingsUserRole } from "@/types";

export type SettingsTabKey = "community" | "users" | "permissions" | "audit";

export interface SettingsTab {
  key: SettingsTabKey;
  label: string;
  url: string;
}

export const SETTINGS_TABS: SettingsTab[] = [
  { key: "community", label: "Community Settings", url: "/admin/settings/community" },
  { key: "users", label: "Users & Roles", url: "/admin/settings/users" },
  { key: "permissions", label: "Permission Matrix UI", url: "/admin/settings/permissions" },
  { key: "audit", label: "Audit Log", url: "/admin/settings/audit" },
];

export const SETTINGS_TAB_PATHS: Record<SettingsTabKey, string> = {
  community: "/settings/community",
  users: "/settings/users",
  permissions: "/settings/permissions",
  audit: "/settings/audit",
};

interface RoleConfig {
  label: string;
  optionLabel?: string;
  tagClassName: string;
  avatarClassName: string;
}

export const ROLE_CONFIG: Record<SettingsUserRole, RoleConfig> = {
  president: {
    label: "President",
    tagClassName: "border-emerald-500/50 bg-emerald-500/10 text-emerald-400",
    avatarClassName: "bg-emerald-600",
  },
  vice_president: {
    label: "Vice President",
    tagClassName: "border-teal-400/50 bg-teal-500/10 text-teal-300",
    avatarClassName: "bg-teal-500",
  },
  secretary: {
    label: "Secretary",
    tagClassName: "border-purple-500/50 bg-purple-500/10 text-purple-300",
    avatarClassName: "bg-purple-600",
  },
  treasurer: {
    label: "Treasurer",
    tagClassName: "border-amber-500/50 bg-amber-500/10 text-amber-400",
    avatarClassName: "bg-orange-500",
  },
  property_manager: {
    label: "Property Manager",
    tagClassName: "border-blue-500/50 bg-blue-500/10 text-blue-300",
    avatarClassName: "bg-blue-600",
  },
  admin_staff: {
    label: "Admin Staff",
    optionLabel: "Admin Staff (Clerical)",
    tagClassName: "border-white/20 bg-white/5 text-slate-300",
    avatarClassName: "bg-slate-500",
  },
  super_admin: {
    label: "Community Super Admin",
    tagClassName: "border-indigo-400/50 bg-indigo-500/10 text-indigo-300",
    avatarClassName: "bg-violet-600",
  },
};

export const ROLE_OPTIONS = (Object.keys(ROLE_CONFIG) as SettingsUserRole[]).map(
  (role) => ({
    value: role,
    label: ROLE_CONFIG[role].optionLabel ?? ROLE_CONFIG[role].label,
  })
);

export const DEFAULT_INVITE_ROLE: SettingsUserRole = "admin_staff";
