import React, { useState } from "react";
import {
  X,
  FileText,
  DollarSign,
  Clock,
  Calendar,
  CreditCard,
  Briefcase,
  User,
  Download,
  Eye,
  Plus,
} from "lucide-react";
import ReuseableModal from "@/Components/ui/CustomUi/ReuseableModal";
import ReusableTable, { Column } from "@/Components/ui/CustomUi/ReuseableTable";
import {
  IPayrollEmployee,
  ISalaryAuditTrailItem,
  ITimesheetRecord,
  ILeaveBalance,
  IPayslipItem,
  IHrDocumentItem,
} from "@/types";
import {
  DUMMY_SALARY_AUDIT_TRAIL,
  DUMMY_TIMESHEETS,
  DUMMY_LEAVE_BALANCES,
  DUMMY_PAYSLIPS,
  DUMMY_HR_DOCUMENTS,
} from "../payrollDummyData";
import { cn } from "@/lib/utils";
// import { useGetEmployeeDetailsQuery } from "@/redux/features/payroll/payrollApi";

interface EmployeeProfileModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  employee: IPayrollEmployee | null;
  onViewPayslip: (payslip: IPayslipItem) => void;
  onEditEmployee: (employee: IPayrollEmployee) => void;
}

type ProfileSubTab =
  | "overview"
  | "employment"
  | "compensation"
  | "timesheets"
  | "leave"
  | "payslips"
  | "documents";

const EmployeeProfileModal: React.FC<EmployeeProfileModalProps> = ({
  open,
  onOpenChange,
  employee,
  onViewPayslip,
  onEditEmployee,
}) => {
  const [activeSubTab, setActiveSubTab] = useState<ProfileSubTab>("overview");

  if (!employee) return null;

  // TODO: wire to useGetEmployeeDetailsQuery once endpoint exists
  // const { data: employeeDetailsData } = useGetEmployeeDetailsQuery(employee._id, {
  //   skip: !open || !employee?._id,
  //   refetchOnMountOrArgChange: true,
  // });
  // const currentEmp = employeeDetailsData?.data ?? employee;
  const currentEmp = employee;

  const fullName =
    currentEmp.name || `${currentEmp.firstName || ""} ${currentEmp.lastName || ""}`.trim() || "Community Employee";
  const initials =
    currentEmp.avatarInitials ||
    `${fullName.split(" ")[0]?.[0] || ""}${fullName.split(" ")[1]?.[0] || ""}`.toUpperCase();
  const currentRate = currentEmp.basePayRate ?? currentEmp.payRate ?? 0;
  const currentPosition = currentEmp.jobTitle || currentEmp.position || "Staff";
  const currentTrn = currentEmp.trn || currentEmp.trnNumber || "—";
  const currentNis = currentEmp.nis || currentEmp.nisNumber || "—";

  const subTabs: { id: ProfileSubTab; label: string; icon: React.ReactNode }[] = [
    { id: "overview", label: "Overview", icon: <User className="size-3.5" /> },
    { id: "employment", label: "Employment", icon: <Briefcase className="size-3.5" /> },
    { id: "compensation", label: "Compensation & Salary History", icon: <DollarSign className="size-3.5" /> },
    { id: "timesheets", label: "Timesheets", icon: <Clock className="size-3.5" /> },
    { id: "leave", label: "Leave", icon: <Calendar className="size-3.5" /> },
    { id: "payslips", label: "Payslips", icon: <CreditCard className="size-3.5" /> },
    { id: "documents", label: "Documents", icon: <FileText className="size-3.5" /> },
  ];

  // Compensation audit columns
  const auditColumns: Column<ISalaryAuditTrailItem>[] = [
    {
      header: "EFFECTIVE DATE",
      accessorKey: "effectiveDate",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 uppercase py-3 px-3",
      cellClassName: "py-3 px-3 font-mono text-xs text-white",
      render: (_, row) => row.effectiveDate,
    },
    {
      header: "PREVIOUS RATE",
      accessorKey: "previousRate",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 uppercase py-3 px-3",
      cellClassName: "py-3 px-3 font-mono text-xs text-[#9fb3cf]",
      render: (_, row) =>
        typeof row.previousRate === "number"
          ? `$${row.previousRate.toLocaleString()} ${row.rateType === "Hourly" ? "/ hr" : "/ mo"}`
          : String(row.previousRate),
    },
    {
      header: "NEW RATE",
      accessorKey: "newRate",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 uppercase py-3 px-3",
      cellClassName: "py-3 px-3 font-mono text-xs text-emerald-400 font-bold",
      render: (_, row) =>
        row.newRate
          ? `$${Number(row.newRate).toLocaleString()} ${row.rateType === "Hourly" ? "/ hr" : "/ mo"}`
          : row.newCommittedRate || "—",
    },
    {
      header: "CHANGE TYPE",
      accessorKey: "changeType",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 uppercase py-3 px-3",
      cellClassName: "py-3 px-3 text-xs text-slate-200",
      render: (_, row) => (
        <span className="bg-purple-500/10 text-purple-300 border border-purple-500/20 px-2 py-0.5 rounded text-[10px] font-semibold">
          {row.changeType || "Annual Review"}
        </span>
      ),
    },
    {
      header: "APPROVED BY",
      accessorKey: "approvedBy",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 uppercase py-3 px-3",
      cellClassName: "py-3 px-3 text-xs text-slate-300",
      render: (_, row) => row.approvedBy || row.authorizedBy || "Board",
    },
    {
      header: "REASON / NOTES",
      accessorKey: "reason",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 uppercase py-3 px-3",
      cellClassName: "py-3 px-3 text-xs text-[#9fb3cf]",
      render: (_, row) => row.reason || row.justification || "—",
    },
  ];

  // Timesheet columns
  const timesheetColumns: Column<ITimesheetRecord>[] = [
    {
      header: "DATE / PERIOD",
      accessorKey: "payPeriod",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 uppercase py-3 px-3",
      cellClassName: "py-3 px-3 font-mono text-xs text-white",
      render: (_, row) => row.date || row.payPeriod,
    },
    {
      header: "SHIFT / HOURS",
      accessorKey: "totalHours",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 uppercase py-3 px-3",
      cellClassName: "py-3 px-3 text-xs text-slate-200",
      render: (_, row) => row.shift || "Standard Full Day",
    },
    {
      header: "REGULAR HRS",
      accessorKey: "regularHours",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 uppercase py-3 px-3 text-center",
      cellClassName: "py-3 px-3 text-xs text-white font-mono text-center",
      render: (_, row) => `${row.regularHours}h`,
    },
    {
      header: "OVERTIME HRS",
      accessorKey: "totalHours",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 uppercase py-3 px-3 text-center",
      cellClassName: "py-3 px-3 text-xs text-amber-400 font-mono text-center font-bold",
      render: (_, row) => `${row.overtimeHours ?? row.overtime15x ?? 0}h`,
    },
    {
      header: "STATUS",
      accessorKey: "status",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 uppercase py-3 px-3",
      cellClassName: "py-3 px-3 text-xs",
      render: (_, row) => (
        <span
          className={cn(
            "px-2 py-0.5 rounded text-[10px] font-semibold tracking-wider uppercase",
            row.status?.toUpperCase() === "APPROVED"
              ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
              : "bg-amber-500/10 text-amber-400 border border-amber-500/20"
          )}
        >
          {row.status}
        </span>
      ),
    },
    {
      header: "SUPERVISOR APPROVAL",
      accessorKey: "approvedBy",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 uppercase py-3 px-3",
      cellClassName: "py-3 px-3 text-xs text-[#9fb3cf]",
      render: (_, row) => row.approvedBy || "Operations Manager",
    },
  ];

  // Leave columns
  const leaveColumns: Column<ILeaveBalance>[] = [
    {
      header: "LEAVE CATEGORY",
      accessorKey: "leaveType",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 uppercase py-3 px-3",
      cellClassName: "py-3 px-3 text-xs font-semibold text-white",
      render: (_, row) => row.leaveType,
    },
    {
      header: "ANNUAL ALLOCATED",
      accessorKey: "allocatedDays",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 uppercase py-3 px-3 text-center",
      cellClassName: "py-3 px-3 text-xs text-slate-200 text-center font-mono",
      render: (_, row) => `${row.allocatedDays} Days`,
    },
    {
      header: "DAYS UTILISED",
      accessorKey: "takenDays",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 uppercase py-3 px-3 text-center",
      cellClassName: "py-3 px-3 text-xs text-amber-400 text-center font-mono font-bold",
      render: (_, row) => `${row.takenDays} Days`,
    },
    {
      header: "CURRENT BALANCE",
      accessorKey: "remainingDays",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 uppercase py-3 px-3 text-center",
      cellClassName: "py-3 px-3 text-xs text-emerald-400 text-center font-mono font-bold",
      render: (_, row) => `${row.remainingDays} Days Available`,
    },
  ];

  // Payslip columns
  const payslipColumns: Column<IPayslipItem>[] = [
    {
      header: "PAY PERIOD",
      accessorKey: "payPeriod",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 uppercase py-3 px-3",
      cellClassName: "py-3 px-3 text-xs font-semibold text-white",
      render: (_, row) => row.payPeriod,
    },
    {
      header: "PAY DATE",
      accessorKey: "payPeriod",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 uppercase py-3 px-3",
      cellClassName: "py-3 px-3 font-mono text-xs text-slate-300",
      render: (_, row) => row.payDate || row.paymentDate || "—",
    },
    {
      header: "GROSS PAY (JMD)",
      accessorKey: "grossEarnings",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 uppercase py-3 px-3",
      cellClassName: "py-3 px-3 font-mono text-xs text-white",
      render: (_, row) =>
        `$${(row.grossPay ?? row.grossEarnings ?? 0).toLocaleString("en-US", { minimumFractionDigits: 2 })}`,
    },
    {
      header: "DEDUCTIONS (JMD)",
      accessorKey: "employeeDeductions",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 uppercase py-3 px-3",
      cellClassName: "py-3 px-3 font-mono text-xs text-rose-400",
      render: (_, row) =>
        `-$${(row.totalDeductions ?? row.employeeDeductions ?? 0).toLocaleString("en-US", { minimumFractionDigits: 2 })}`,
    },
    {
      header: "NET PAY (JMD)",
      accessorKey: "netDisbursed",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 uppercase py-3 px-3",
      cellClassName: "py-3 px-3 font-mono text-xs text-emerald-400 font-bold",
      render: (_, row) =>
        `$${(row.netPay ?? row.netDisbursed ?? 0).toLocaleString("en-US", { minimumFractionDigits: 2 })}`,
    },
    {
      header: "ACTIONS",
      accessorKey: "_id",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 uppercase py-3 px-3 text-right",
      cellClassName: "py-3 px-3 text-right",
      render: (_, row) => (
        <div className="flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={() => onViewPayslip(row)}
            className="bg-[#2061ef]/20 border border-[#2061ef]/40 hover:bg-[#2061ef]/30 text-blue-300 text-xs px-2.5 py-1 rounded-md transition-colors font-medium flex items-center gap-1 cursor-pointer"
          >
            <Eye className="size-3" />
            <span>View Slip</span>
          </button>
        </div>
      ),
    },
  ];

  // Document columns
  const documentColumns: Column<IHrDocumentItem>[] = [
    {
      header: "DOCUMENT NAME",
      accessorKey: "title",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 uppercase py-3 px-3",
      cellClassName: "py-3 px-3 text-xs font-semibold text-white",
      render: (_, row) => (
        <div className="flex items-center gap-2">
          <FileText className="size-4 text-purple-400" />
          <span>{row.title}</span>
        </div>
      ),
    },
    {
      header: "CATEGORY",
      accessorKey: "category",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 uppercase py-3 px-3",
      cellClassName: "py-3 px-3 text-xs text-slate-300",
      render: (_, row) => (
        <span className="bg-white/5 border border-white/10 px-2 py-0.5 rounded text-[10px]">
          {row.category}
        </span>
      ),
    },
    {
      header: "UPLOAD DATE",
      accessorKey: "title",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 uppercase py-3 px-3",
      cellClassName: "py-3 px-3 font-mono text-xs text-[#9fb3cf]",
      render: (_, row) => row.uploadDate || row.uploadedDate || "—",
    },
    {
      header: "FILE SIZE",
      accessorKey: "fileSize",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 uppercase py-3 px-3",
      cellClassName: "py-3 px-3 font-mono text-xs text-[#9fb3cf]",
      render: (_, row) => row.fileSize,
    },
    {
      header: "STATUS",
      accessorKey: "title",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 uppercase py-3 px-3",
      cellClassName: "py-3 px-3 text-xs",
      render: (_, row) => (
        <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded text-[10px] font-semibold">
          {row.status || "VERIFIED"}
        </span>
      ),
    },
    {
      header: "ACTIONS",
      accessorKey: "_id",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 uppercase py-3 px-3 text-right",
      cellClassName: "py-3 px-3 text-right",
      render: () => (
        <button
          type="button"
          className="bg-white/5 border border-white/10 hover:bg-white/10 text-white text-xs px-2.5 py-1 rounded-md transition-colors font-medium inline-flex items-center gap-1 cursor-pointer"
        >
          <Download className="size-3" />
          <span>Download</span>
        </button>
      ),
    },
  ];

  return (
    <ReuseableModal
      open={open}
      onOpenChange={onOpenChange}
      title=""
      className="bg-[#0c1322] border-white/10 text-white max-w-4xl p-6 rounded-2xl max-h-[90vh]"
      showCloseButton={false}
      closeButtonClassName="hidden"
      headerClassName="hidden"
      bodyClassName="py-0 px-0 overflow-y-auto"
    >
      <div className="flex flex-col gap-6">
        {/* Top Banner with Employee Information */}
        <div className="bg-[#080d19] border border-white/10 rounded-2xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="size-14 rounded-2xl bg-purple-600/20 border border-purple-500/30 text-purple-400 font-bold text-lg flex items-center justify-center shrink-0">
              {initials}
            </div>
            <div>
              <div className="flex items-center gap-2.5 flex-wrap">
                <h2 className="text-xl font-bold text-white tracking-tight">
                  {fullName}
                </h2>
                <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[10px] px-2 py-0.5 rounded font-semibold tracking-wider uppercase flex items-center gap-1">
                  <span className="size-1 rounded-full bg-emerald-400" />
                  {currentEmp.status.toUpperCase()}
                </span>
              </div>
              <p className="text-xs text-[#9fb3cf] mt-1">
                {currentEmp.department} • {currentPosition}
              </p>
              <div className="flex items-center gap-3 text-[11px] text-[#9fb3cf]/70 font-mono mt-1.5 flex-wrap">
                <span>TRN: {currentTrn}</span>
                <span>•</span>
                <span>NIS: {currentNis}</span>
                <span>•</span>
                <span>{currentEmp.phone}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 self-end sm:self-auto shrink-0">
            <button
              type="button"
              onClick={() => onEditEmployee(currentEmp)}
              className="bg-white/5 border border-white/10 hover:bg-white/10 text-white text-xs px-3.5 py-1.5 rounded-xl transition-colors font-semibold cursor-pointer"
            >
              Edit Details
            </button>
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              className="p-1.5 rounded-xl text-[#9fb3cf] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <X className="size-5" />
            </button>
          </div>
        </div>

        {/* Sub-tab Navigation (Without Numbers) */}
        <div className="flex items-center gap-1 overflow-x-auto no-scrollbar bg-[#080d19] p-1.5 rounded-xl border border-white/5">
          {subTabs.map((tab) => {
            const isActive = activeSubTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveSubTab(tab.id)}
                className={cn(
                  "px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all whitespace-nowrap cursor-pointer shrink-0",
                  isActive
                    ? "bg-[#2061ef] text-white shadow-md shadow-blue-950/40"
                    : "text-[#9fb3cf] hover:text-white hover:bg-white/5"
                )}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* SUBTAB 1: OVERVIEW */}
        {activeSubTab === "overview" && (
          <div className="space-y-5">
            {/* 4 Stat Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="bg-[#080d19] border border-white/10 rounded-xl p-3.5">
                <span className="text-[10px] font-bold text-[#9fb3cf] uppercase tracking-wider block">
                  Base Pay Rate
                </span>
                <span className="text-base sm:text-lg font-bold text-white font-mono mt-1 block">
                  ${currentRate.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                </span>
                <span className="text-[10px] text-emerald-400 mt-0.5 block">
                  {currentEmp.compensationType || currentEmp.payType || "Monthly"}
                </span>
              </div>

              <div className="bg-[#080d19] border border-white/10 rounded-xl p-3.5">
                <span className="text-[10px] font-bold text-[#9fb3cf] uppercase tracking-wider block">
                  YTD Gross Pay
                </span>
                <span className="text-base sm:text-lg font-bold text-white font-mono mt-1 block">
                  $1,450,000.00
                </span>
                <span className="text-[10px] text-[#9fb3cf] mt-0.5 block">
                  Current Financial Year
                </span>
              </div>

              <div className="bg-[#080d19] border border-white/10 rounded-xl p-3.5">
                <span className="text-[10px] font-bold text-[#9fb3cf] uppercase tracking-wider block">
                  YTD Statutory Taxes
                </span>
                <span className="text-base sm:text-lg font-bold text-rose-400 font-mono mt-1 block">
                  $102,600.00
                </span>
                <span className="text-[10px] text-[#9fb3cf] mt-0.5 block">
                  NIS, NHT, EdTax, PAYE
                </span>
              </div>

              <div className="bg-[#080d19] border border-white/10 rounded-xl p-3.5">
                <span className="text-[10px] font-bold text-[#9fb3cf] uppercase tracking-wider block">
                  Leave Balance
                </span>
                <span className="text-base sm:text-lg font-bold text-emerald-400 font-mono mt-1 block">
                  14 Days
                </span>
                <span className="text-[10px] text-[#9fb3cf] mt-0.5 block">
                  Available Vacation &amp; Sick
                </span>
              </div>
            </div>

            {/* Personal & Employment details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-[#080d19] border border-white/10 rounded-xl p-4 space-y-3">
                <span className="text-xs font-bold text-white uppercase tracking-wider block border-b border-white/5 pb-2">
                  Personal Details &amp; Contact
                </span>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <span className="text-[#9fb3cf] block">Full Name:</span>
                    <span className="text-white font-medium">{fullName}</span>
                  </div>
                  <div>
                    <span className="text-[#9fb3cf] block">Email:</span>
                    <span className="text-white font-medium truncate block">{currentEmp.email}</span>
                  </div>
                  <div>
                    <span className="text-[#9fb3cf] block">Primary Phone:</span>
                    <span className="text-white font-medium">{currentEmp.phone}</span>
                  </div>
                  <div>
                    <span className="text-[#9fb3cf] block">TRN:</span>
                    <span className="text-white font-mono">{currentTrn}</span>
                  </div>
                  <div>
                    <span className="text-[#9fb3cf] block">NIS Number:</span>
                    <span className="text-white font-mono">{currentNis}</span>
                  </div>
                  <div>
                    <span className="text-[#9fb3cf] block">Parish:</span>
                    <span className="text-white">St. Catherine</span>
                  </div>
                </div>
              </div>

              <div className="bg-[#080d19] border border-white/10 rounded-xl p-4 space-y-3">
                <span className="text-xs font-bold text-white uppercase tracking-wider block border-b border-white/5 pb-2">
                  Employment &amp; Banking Summary
                </span>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <span className="text-[#9fb3cf] block">Department:</span>
                    <span className="text-white font-medium">{currentEmp.department}</span>
                  </div>
                  <div>
                    <span className="text-[#9fb3cf] block">Job Title:</span>
                    <span className="text-white font-medium">{currentPosition}</span>
                  </div>
                  <div>
                    <span className="text-[#9fb3cf] block">Employment Type:</span>
                    <span className="text-white font-medium">{currentEmp.employmentType}</span>
                  </div>
                  <div>
                    <span className="text-[#9fb3cf] block">Hire Date:</span>
                    <span className="text-white font-mono">{currentEmp.hireDate || "2024-03-15"}</span>
                  </div>
                  <div>
                    <span className="text-[#9fb3cf] block">Disbursement Bank:</span>
                    <span className="text-white">{currentEmp.bankName || currentEmp.bankDetails?.bankName || "NCB Portmore"}</span>
                  </div>
                  <div>
                    <span className="text-[#9fb3cf] block">Account Number:</span>
                    <span className="text-white font-mono">{currentEmp.accountNumberMasked || currentEmp.bankDetails?.accountNumber || "••• 4029"}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* SUBTAB 2: EMPLOYMENT */}
        {activeSubTab === "employment" && (
          <div className="space-y-4">
            <div className="bg-[#080d19] border border-white/10 rounded-xl p-5 space-y-4">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider border-b border-white/5 pb-2">
                Official Staff Employment Record
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                <div>
                  <span className="text-[#9fb3cf] block">Department</span>
                  <span className="text-white font-semibold text-sm">{currentEmp.department}</span>
                </div>
                <div>
                  <span className="text-[#9fb3cf] block">Designation</span>
                  <span className="text-white font-semibold text-sm">{currentPosition}</span>
                </div>
                <div>
                  <span className="text-[#9fb3cf] block">Employment Classification</span>
                  <span className="text-white font-semibold text-sm">{currentEmp.employmentType}</span>
                </div>
                <div>
                  <span className="text-[#9fb3cf] block">Commencement / Hire Date</span>
                  <span className="text-white font-mono text-sm">{currentEmp.hireDate || "2024-03-15"}</span>
                </div>
                <div>
                  <span className="text-[#9fb3cf] block">Probation Status</span>
                  <span className="text-emerald-400 font-semibold text-sm">Completed &amp; Confirmed</span>
                </div>
                <div>
                  <span className="text-[#9fb3cf] block">Direct Supervisor</span>
                  <span className="text-white font-semibold text-sm">{currentEmp.supervisor || "Facilities Operations Manager"}</span>
                </div>
                <div>
                  <span className="text-[#9fb3cf] block">Contracted Weekly Hours</span>
                  <span className="text-white font-mono text-sm">{currentEmp.weeklyHours || 40} Hours / Week</span>
                </div>
                <div>
                  <span className="text-[#9fb3cf] block">Overtime Authorized</span>
                  <span className="text-emerald-400 font-semibold text-sm">
                    {currentEmp.overtimeEligible ? "Eligible (1.5x / 2.0x)" : "Standard Salary"}
                  </span>
                </div>
                <div>
                  <span className="text-[#9fb3cf] block">Assigned Physical Post</span>
                  <span className="text-white font-semibold text-sm">Central Depot &amp; Boulevard</span>
                </div>
              </div>
            </div>

            <div className="bg-[#080d19] border border-white/10 rounded-xl p-4 flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-white">Need to update employment classification?</span>
                <p className="text-[11px] text-[#9fb3cf] mt-0.5">
                  Update role titles, assigned departments, supervisor links, and overtime eligibility.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onEditEmployee(currentEmp)}
                className="bg-[#2061ef] hover:bg-blue-600 text-white text-xs px-3 py-1.5 rounded-lg font-semibold cursor-pointer"
              >
                Modify Record
              </button>
            </div>
          </div>
        )}

        {/* SUBTAB 3: COMPENSATION */}
        {activeSubTab === "compensation" && (
          <div className="space-y-4">
            <div className="bg-[#080d19] border border-white/10 rounded-xl p-4 flex items-center justify-between">
              <div>
                <span className="text-xs text-[#9fb3cf] block">Active Base Compensation Package</span>
                <span className="text-lg font-bold text-white font-mono">
                  ${currentRate.toLocaleString("en-US", { minimumFractionDigits: 2 })}{" "}
                  {currentEmp.compensationType === "Hourly" || currentEmp.payType === "Hourly" ? "/ hr" : "/ mo"}
                </span>
                <span className="text-xs text-purple-400 block mt-0.5">
                  Frequency: {currentEmp.payFrequency || currentEmp.payType || "Monthly"} • Disbursed via Direct Bank Deposit
                </span>
              </div>
              <div className="text-right">
                <span className="text-xs text-[#9fb3cf] block">Statutory Threshold</span>
                <span className="text-xs text-emerald-400 font-semibold block">
                  J$1,500,096 / Year Claimed
                </span>
              </div>
            </div>

            <div className="overflow-hidden rounded-xl border border-white/10 bg-[#080d19]">
              <div className="p-3.5 border-b border-white/10 flex items-center justify-between">
                <span className="text-xs font-bold text-white uppercase tracking-wider">
                  Compensation History &amp; Audit Trail
                </span>
              </div>
              <ReusableTable
                data={DUMMY_SALARY_AUDIT_TRAIL}
                columns={auditColumns}
                scroll={false}
                pagination={false}
                containerClassName="border-0 shadow-none bg-transparent"
                tableClassName="bg-transparent"
                headerRowClassName="border-b border-white/10 bg-[#0a101f]"
                rowClassName="border-b border-white/5 hover:bg-white/[0.02]"
              />
            </div>
          </div>
        )}

        {/* SUBTAB 4: TIMESHEETS */}
        {activeSubTab === "timesheets" && (
          <div className="space-y-4">
            <div className="overflow-hidden rounded-xl border border-white/10 bg-[#080d19]">
              <div className="p-3.5 border-b border-white/10 flex items-center justify-between">
                <span className="text-xs font-bold text-white uppercase tracking-wider">
                  Logged Duty Shifts &amp; Overtime Records
                </span>
              </div>
              <ReusableTable
                data={DUMMY_TIMESHEETS}
                columns={timesheetColumns}
                scroll={false}
                pagination={false}
                containerClassName="border-0 shadow-none bg-transparent"
                tableClassName="bg-transparent"
                headerRowClassName="border-b border-white/10 bg-[#0a101f]"
                rowClassName="border-b border-white/5 hover:bg-white/[0.02]"
              />
            </div>
          </div>
        )}

        {/* SUBTAB 5: LEAVE */}
        {activeSubTab === "leave" && (
          <div className="space-y-4">
            <div className="overflow-hidden rounded-xl border border-white/10 bg-[#080d19]">
              <div className="p-3.5 border-b border-white/10 flex items-center justify-between">
                <span className="text-xs font-bold text-white uppercase tracking-wider">
                  Annual Statutory Leave Balances &amp; Entitlements
                </span>
              </div>
              <ReusableTable
                data={DUMMY_LEAVE_BALANCES}
                columns={leaveColumns}
                scroll={false}
                pagination={false}
                containerClassName="border-0 shadow-none bg-transparent"
                tableClassName="bg-transparent"
                headerRowClassName="border-b border-white/10 bg-[#0a101f]"
                rowClassName="border-b border-white/5 hover:bg-white/[0.02]"
              />
            </div>
          </div>
        )}

        {/* SUBTAB 6: PAYSLIPS */}
        {activeSubTab === "payslips" && (
          <div className="space-y-4">
            <div className="overflow-hidden rounded-xl border border-white/10 bg-[#080d19]">
              <div className="p-3.5 border-b border-white/10 flex items-center justify-between">
                <span className="text-xs font-bold text-white uppercase tracking-wider">
                  Issued Historical Staff Payslips
                </span>
              </div>
              <ReusableTable
                data={DUMMY_PAYSLIPS}
                columns={payslipColumns}
                scroll={false}
                pagination={false}
                containerClassName="border-0 shadow-none bg-transparent"
                tableClassName="bg-transparent"
                headerRowClassName="border-b border-white/10 bg-[#0a101f]"
                rowClassName="border-b border-white/5 hover:bg-white/[0.02]"
              />
            </div>
          </div>
        )}

        {/* SUBTAB 7: DOCUMENTS */}
        {activeSubTab === "documents" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs text-[#9fb3cf]">
                Official personnel certificates, contracts, and police records
              </span>
              <button
                type="button"
                className="bg-[#a855f7] hover:bg-[#9333ea] text-white text-xs px-3 py-1.5 rounded-lg font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Plus className="size-3.5 stroke-[2.5]" />
                <span>Upload Document</span>
              </button>
            </div>

            <div className="overflow-hidden rounded-xl border border-white/10 bg-[#080d19]">
              <ReusableTable
                data={DUMMY_HR_DOCUMENTS}
                columns={documentColumns}
                scroll={false}
                pagination={false}
                containerClassName="border-0 shadow-none bg-transparent"
                tableClassName="bg-transparent"
                headerRowClassName="border-b border-white/10 bg-[#0a101f]"
                rowClassName="border-b border-white/5 hover:bg-white/[0.02]"
              />
            </div>
          </div>
        )}
      </div>
    </ReuseableModal>
  );
};

export default EmployeeProfileModal;
