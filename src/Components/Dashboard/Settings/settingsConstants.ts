import { PERMISSION_MODULES, PERMISSION_PAGES, permissionOf } from "@/utils/permissions";

export type SettingsTabKey = "community" | "users" | "permissions";

export interface SettingsTab {
  key: SettingsTabKey;
  label: string;
  url: string;
}

export const SETTINGS_TABS: SettingsTab[] = [
  { key: "community", label: "Community Settings", url: "/admin/settings/community" },
  { key: "users", label: "Users", url: "/admin/settings/users" },
  { key: "permissions", label: "Roles & Permissions", url: "/admin/settings/permissions" },
];

export const SETTINGS_TAB_PATHS: Record<SettingsTabKey, string> = {
  community: "/settings/community",
  users: "/settings/users",
  permissions: "/settings/permissions",
};

/** Dark input look shared by the Settings modals. */
export const SETTINGS_FIELD_CLASS =
  "bg-[#060b17]! border-white/20! text-white! text-xs! h-[36px]! py-0! rounded-lg! placeholder:text-slate-400!";

export const SETTINGS_MODAL_PROPS = {
  className: "gap-0 rounded-2xl border-white/15 bg-[#0c1322] p-0 text-white shadow-2xl",
  headerClassName: "h-[52px] justify-center border-b border-white/10 px-5",
  titleClassName: "text-[15px]! font-semibold! tracking-tight text-white",
  closeButtonClassName: "top-[19px] right-5 text-white",
  bodyClassName: "px-5 pt-4 pb-3",
  footerClassName: "border-t border-white/10 px-5 py-3 sm:items-center",
};

const KNOWN_PERMISSIONS = new Set(
  PERMISSION_PAGES.flatMap((page) => [
    permissionOf(page.key, "view"),
    permissionOf(page.key, "manage"),
  ])
);

/** Permissions a role holds that this dashboard does not use (e.g. set from another client). */
export const otherPermissions = (permissions: string[]): string[] =>
  permissions.filter((permission) => !KNOWN_PERMISSIONS.has(permission));

/** "View 5 pages · Manage 2" for a role's permission list. */
export const summarizePermissions = (permissions: string[]) => {
  const granted = new Set(permissions);
  const view = PERMISSION_PAGES.filter((p) => granted.has(permissionOf(p.key, "view"))).length;
  const manage = PERMISSION_PAGES.filter(
    (p) => granted.has(permissionOf(p.key, "view")) && granted.has(permissionOf(p.key, "manage"))
  ).length;
  return { view, manage, total: PERMISSION_PAGES.length };
};

/** Modules where the permissions can view at least one page. */
export const roleModules = (permissions: string[]) => {
  const granted = new Set(permissions);
  return PERMISSION_MODULES.filter((module) =>
    module.pages.some((page) => granted.has(permissionOf(page.key, "view")))
  );
};

export const USER_STATUS_CLASS: Record<string, string> = {
  active: "border-emerald-500/50 bg-emerald-500/10 text-emerald-400",
  inactive: "border-white/20 bg-white/5 text-slate-300",
  suspended: "border-rose-500/50 bg-rose-500/10 text-rose-400",
};

export const roleUserName = (user: { first_name: string; last_name: string }) =>
  [user.first_name, user.last_name].filter(Boolean).join(" ").trim() || "Unnamed user";
