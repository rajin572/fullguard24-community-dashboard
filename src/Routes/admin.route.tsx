import UserManagementPage from "@/pages/UserManagement/UserManagementPage";
import OverviewPage from "@/pages/Overview/Overview";
import LotRegisterPage from "@/pages/ResidentsLots/LotRegisterPage";
import HouseholdsPage from "@/pages/ResidentsLots/HouseholdsPage";
import VerificationRequestsPage from "@/pages/ResidentsLots/VerificationRequestsPage";
import VisitorsPage from "@/pages/Visitors/VisitorsPage";
import SecurityPage from "@/pages/Security/SecurityPage";
import MaintenancePage from "@/pages/Maintenance/MaintenancePage";
import AmenitiesPage from "@/pages/Amenities/AmenitiesPage";
import FinancePage from "@/pages/Finance/FinancePage";
import GovernancePage from "@/pages/Governance/GovernancePage";
import PayrollPage from "@/pages/Payroll/PayrollPage";
import SettingsPage from "@/pages/Settings/SettingsPage";

import {
  LayoutGrid,
  Users,
  Car,
  Shield,
  Wrench,
  Calendar,
  DollarSign,
  Briefcase,
  Vote,
  Settings,
} from "lucide-react";
import { NavGroup } from "@/Components/Shared/types";

export const adminRoutes: NavGroup[] = [
  {
    title: "NAVIGATION MODULES",
    items: [
      {
        title: "Dashboard",
        url: "overview",
        icon: LayoutGrid,
        showChevron: false,
        element: <OverviewPage />,
      },
      {
        title: "Residents & Lots",
        url: "residents-lots",
        icon: Users,
        showChevron: true,
        element: <LotRegisterPage />,
        items: [
          {
            title: "Lot Register",
            url: "residents-lots/lot-register",
            element: <LotRegisterPage />,
          },
          {
            title: "Residents / Households",
            url: "residents-lots/residents",
            element: <HouseholdsPage />,
          },
          {
            title: "Verification Requests",
            url: "residents-lots/verifications",
            element: <VerificationRequestsPage />,
          },
        ],
      },
      {
        title: "Visitors",
        url: "visitors",
        icon: Car,
        showChevron: true,
        element: <VisitorsPage initialTab="activity" />,
        items: [
          {
            title: "Visitor Activity",
            url: "visitors/activity",
            element: <VisitorsPage initialTab="activity" />,
          },
          {
            title: "Visitor Exceptions",
            url: "visitors/exceptions",
            element: <VisitorsPage initialTab="exceptions" />,
          },
          {
            title: "Watchlist",
            url: "visitors/watchlist",
            element: <VisitorsPage initialTab="watchlist" />,
          },
        ],
      },
      {
        title: "Security & Incidents",
        url: "security-incidents",
        icon: Shield,
        showChevron: true,
        element: <SecurityPage initialTab="incidents" />,
        items: [
          {
            title: "Incidents",
            url: "security-incidents/incidents",
            element: <SecurityPage initialTab="incidents" />,
          },
          {
            title: "Resident SOS / Alerts",
            url: "security-incidents/sos",
            element: <SecurityPage initialTab="sos" />,
          },
          {
            title: "Security Overview",
            url: "security-incidents/overview",
            element: <SecurityPage initialTab="overview" />,
          },
        ],
      },
      {
        title: "Maintenance",
        url: "maintenance",
        icon: Wrench,
        showChevron: true,
        element: <MaintenancePage initialTab="work-orders" />,
        items: [
          {
            title: "Work Order Requests",
            url: "maintenance/work-orders",
            element: <MaintenancePage initialTab="work-orders" />,
          },
          {
            title: "Contractor Vendors",
            url: "maintenance/contractor-vendors",
            element: <MaintenancePage initialTab="vendors" />,
          },
          {
            title: "SLA / Performance",
            url: "maintenance/sla-performance",
            element: <MaintenancePage initialTab="sla" />,
          },
        ],
      },
      {
        title: "Amenities",
        url: "amenities",
        icon: Calendar,
        showChevron: true,
        element: <AmenitiesPage initialTab="directory" />,
        items: [
          {
            title: "Amenities Directory",
            url: "amenities/directory",
            element: <AmenitiesPage initialTab="directory" />,
          },
          {
            title: "Bookings & Reservations",
            url: "amenities/bookings",
            element: <AmenitiesPage initialTab="bookings" />,
          },
          {
            title: "Schedule & Calendar",
            url: "amenities/schedule",
            element: <AmenitiesPage initialTab="schedule" />,
          },
        ],
      },
      {
        title: "Finance",
        url: "finance",
        icon: DollarSign,
        showChevron: true,
        element: <FinancePage initialTab="fees" />,
        items: [
          {
            title: "Invoices",
            url: "finance/invoices",
            element: <FinancePage initialTab="invoices" />,
          },
          {
            title: "Payments",
            url: "finance/payments",
            element: <FinancePage initialTab="payments" />,
          },
          {
            title: "Delinquency",
            url: "finance/delinquency",
            element: <FinancePage initialTab="delinquency" />,
          },
          {
            title: "Expenses / Vendors",
            url: "finance/expenses",
            element: <FinancePage initialTab="expenses" />,
          },
          {
            title: "Fees & Charges",
            url: "finance/fees",
            element: <FinancePage initialTab="fees" />,
          },
          {
            title: "Community Accounting & Re...",
            url: "finance/reconciliation",
            element: <FinancePage initialTab="reconciliation" />,
          },
        ],
      },
      {
        title: "Payroll & HR",
        url: "payroll-hr",
        icon: Briefcase,
        showChevron: true,
        element: <PayrollPage initialTab="employees" />,
        items: [
          {
            title: "Staff & Employees",
            url: "payroll-hr/employees",
            element: <PayrollPage initialTab="employees" />,
          },
          {
            title: "Payroll Runs",
            url: "payroll-hr/payroll",
            element: <PayrollPage initialTab="payroll-runs" />,
          },
          {
            title: "Timesheets",
            url: "payroll-hr/timesheets",
            element: <PayrollPage initialTab="timesheets" />,
          },
          {
            title: "Leave",
            url: "payroll-hr/leave",
            element: <PayrollPage initialTab="leave" />,
          },
          {
            title: "Payslips",
            url: "payroll-hr/payslips",
            element: <PayrollPage initialTab="payslips" />,
          },
          {
            title: "Statutory & SO01",
            url: "payroll-hr/statutory",
            element: <PayrollPage initialTab="statutory" />,
          },
          {
            title: "HR Documents",
            url: "payroll-hr/documents",
            element: <PayrollPage initialTab="documents" />,
          },
          {
            title: "Audit Trail",
            url: "payroll-hr/audit",
            element: <PayrollPage initialTab="audit" />,
          },
        ],
      },
      {
        title: "Governance",
        url: "governance",
        icon: Vote,
        showChevron: true,
        element: <GovernancePage />,
        items: [
          {
            title: "Elections & Certification",
            url: "governance/elections",
            element: <GovernancePage initialTab="elections" />,
          },
          {
            title: "Meetings & Agendas",
            url: "governance/meetings",
            element: <GovernancePage initialTab="meetings" />,
          },
          {
            title: "Community Notices",
            url: "governance/notices",
            element: <GovernancePage initialTab="notices" />,
          },
          {
            title: "Document Library",
            url: "governance/documents",
            element: <GovernancePage initialTab="documents" />,
          },
        ],
      },
      {
        title: "Settings",
        url: "settings",
        icon: Settings,
        showChevron: true,
        element: <SettingsPage />,
        items: [
          {
            title: "Community Settings",
            url: "settings/community",
            element: <SettingsPage initialTab="community" />,
          },
          {
            title: "Users & Roles",
            url: "settings/users",
            element: <SettingsPage initialTab="users" />,
          },
          {
            title: "Permission Matrix UI",
            url: "settings/permissions",
            element: <SettingsPage initialTab="permissions" />,
          },
          {
            title: "Audit / Activity Log",
            url: "settings/audit",
            element: <SettingsPage initialTab="audit" />,
          },
        ],
      },
      // Keep user-management route for backwards compatibility
      {
        title: "User Management",
        url: "user-management",
        element: <UserManagementPage />,
      },
    ],
  },
];
