/**
 * Dashboard permission catalog. A role gets `<page>.view` to see a page
 * (sidebar link, route and tab) and `<page>.manage` for its action buttons
 * (add, edit, delete, approve, assign...). community_admin skips the check.
 */

export type PermissionAction = "view" | "manage";

export interface IPermissionPage {
  /** e.g. "finance.invoices"; the permission is `${key}.view` / `${key}.manage`. */
  key: string;
  label: string;
  /** Route under /admin, as in admin.route.tsx. */
  path: string;
}

export interface IPermissionModule {
  key: string;
  label: string;
  /** Parent route under /admin; opening it shows the module's first page. */
  path: string;
  pages: IPermissionPage[];
}

const page = (module: string, key: string, label: string, path: string): IPermissionPage => ({
  key: `${module}.${key}`,
  label,
  path,
});

export const PERMISSION_MODULES: IPermissionModule[] = [
  {
    key: "dashboard",
    label: "Dashboard",
    path: "overview",
    pages: [page("dashboard", "overview", "Dashboard Overview", "overview")],
  },
  {
    key: "residents",
    label: "Residents",
    path: "residents",
    pages: [
      page("residents", "households", "Residents / Households", "residents/households"),
      page("residents", "verifications", "Verification Requests", "residents/verifications"),
    ],
  },
  {
    key: "visitors",
    label: "Visitors",
    path: "visitors",
    pages: [page("visitors", "log", "Visitors", "visitors")],
  },
  {
    key: "security",
    label: "Security & Incidents",
    path: "security-incidents",
    pages: [
      page("security", "incidents", "Incidents", "security-incidents/incidents"),
      page("security", "sos", "Resident SOS / Alerts", "security-incidents/sos"),
      page("security", "overview", "Security Overview", "security-incidents/overview"),
    ],
  },
  {
    key: "maintenance",
    label: "Maintenance",
    path: "maintenance",
    pages: [
      page("maintenance", "work_orders", "Work Order Requests", "maintenance/work-orders"),
      page("maintenance", "vendors", "Contractor Vendors", "maintenance/contractor-vendors"),
    ],
  },
  {
    key: "amenities",
    label: "Amenities",
    path: "amenities",
    pages: [
      page("amenities", "directory", "Amenities Directory", "amenities/directory"),
      page("amenities", "bookings", "Bookings & Reservations", "amenities/bookings"),
      page("amenities", "schedule", "Schedule & Calendar", "amenities/schedule"),
    ],
  },
  {
    key: "finance",
    label: "Finance",
    path: "finance",
    pages: [
      page("finance", "invoices", "Invoices", "finance/invoices"),
      page("finance", "payments", "Payments", "finance/payments"),
      page("finance", "delinquency", "Delinquency", "finance/delinquency"),
      page("finance", "expenses", "Expenses / Vendors", "finance/expenses"),
      page("finance", "fees", "Fees & Charges", "finance/fees"),
      page("finance", "reconciliation", "Bank Reconciliation", "finance/reconciliation"),
    ],
  },
  {
    key: "payroll",
    label: "Payroll & HR",
    path: "payroll-hr",
    pages: [
      page("payroll", "employees", "Staff & Employees", "payroll-hr/employees"),
      page("payroll", "runs", "Payroll Runs", "payroll-hr/payroll"),
      page("payroll", "timesheets", "Timesheets", "payroll-hr/timesheets"),
      page("payroll", "leave", "Leave", "payroll-hr/leave"),
      page("payroll", "payslips", "Payslips", "payroll-hr/payslips"),
      page("payroll", "statutory", "Statutory & SO01", "payroll-hr/statutory"),
      page("payroll", "documents", "HR Documents", "payroll-hr/documents"),
      page("payroll", "audit", "Audit Trail", "payroll-hr/audit"),
    ],
  },
  {
    key: "governance",
    label: "Governance",
    path: "governance",
    pages: [
      page("governance", "elections", "Elections & Certification", "governance/elections"),
      page("governance", "meetings", "Meetings & Agendas", "governance/meetings"),
      page("governance", "notices", "Community Notices", "governance/notices"),
      page("governance", "documents", "Document Library", "governance/documents"),
    ],
  },
  {
    key: "settings",
    label: "Settings",
    path: "settings",
    pages: [
      page("settings", "community", "Community Settings", "settings/community"),
      page("settings", "users", "Users", "settings/users"),
      page("settings", "roles", "Roles & Permissions", "settings/permissions"),
    ],
  },
];

export const PERMISSION_PAGES: IPermissionPage[] = PERMISSION_MODULES.flatMap((m) => m.pages);

export const permissionOf = (pageKey: string, action: PermissionAction): string =>
  `${pageKey}.${action}`;

export const PERMISSION_ACTION_LABELS: Record<PermissionAction, string> = {
  view: "View",
  manage: "Manage",
};

const trimSlashes = (path: string) => path.replace(/^\/+|\/+$/g, "");

/**
 * The page a dashboard path belongs to, e.g. "/admin/finance/invoices" →
 * finance.invoices. A module's own path ("/admin/finance") is its first
 * page. Null for paths outside the catalog.
 */
export const findPermissionPage = (pathname: string): IPermissionPage | null => {
  const path = trimSlashes(pathname).replace(/^admin\/?/, "");
  const exact = PERMISSION_PAGES.find(
    (p) => path === p.path || path.startsWith(`${p.path}/`)
  );
  if (exact) return exact;
  return PERMISSION_MODULES.find((m) => path === m.path)?.pages[0] ?? null;
};

export const findPermissionModule = (pathname: string): IPermissionModule | null => {
  const path = trimSlashes(pathname).replace(/^admin\/?/, "");
  return (
    PERMISSION_MODULES.find((m) => path === m.path || path.startsWith(`${m.path}/`)) ?? null
  );
};
