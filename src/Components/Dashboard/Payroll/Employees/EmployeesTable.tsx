import React from "react";
import ReusableTable, { Column } from "@/Components/ui/CustomUi/ReuseableTable";
import { IPayrollEmployee } from "@/types";
import { cn } from "@/lib/utils";

interface EmployeesTableProps {
  data: IPayrollEmployee[];
  currentPage?: number;
  setCurrentPage?: (page: number) => void;
  limit?: number;
  total?: number;
  onViewProfile: (employee: IPayrollEmployee) => void;
  onEditEmployee: (employee: IPayrollEmployee) => void;
}

const EmployeesTable: React.FC<EmployeesTableProps> = ({
  data,
  currentPage = 1,
  setCurrentPage = () => { },
  limit = 10,
  total = data.length,
  onViewProfile,
  onEditEmployee,
}) => {
  const getAvatarBg = (dept: string) => {
    switch (dept?.toLowerCase()) {
      case "maintenance":
        return "bg-blue-600/20 text-blue-400 border border-blue-500/30";
      case "grounds & landscaping":
        return "bg-emerald-600/20 text-emerald-400 border border-emerald-500/30";
      case "administration":
      case "administrative":
        return "bg-purple-600/20 text-purple-400 border border-purple-500/30";
      case "facilities":
        return "bg-amber-600/20 text-amber-400 border border-amber-500/30";
      default:
        return "bg-cyan-600/20 text-cyan-400 border border-cyan-500/30";
    }
  };

  const columns: Column<IPayrollEmployee>[] = [
    {
      header: "EMPLOYEE & CONTACT",
      accessorKey: "name",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 tracking-wider uppercase py-4 px-4.5",
      cellClassName: "py-4 px-4.5",
      render: (_, row) => {
        const fullName = row.name || `${row.firstName || ""} ${row.lastName || ""}`.trim() || "Community Employee";
        const initials =
          row.avatarInitials ||
          `${fullName.split(" ")[0]?.[0] || ""}${fullName.split(" ")[1]?.[0] || ""}`.toUpperCase();

        return (
          <div className="flex items-center gap-3">
            <div
              className={cn(
                "size-9 rounded-full flex items-center justify-center font-bold text-xs shrink-0",
                getAvatarBg(row.department)
              )}
            >
              {initials}
            </div>
            <div className="flex flex-col min-w-0">
              <span
                className="text-sm font-semibold text-white tracking-tight hover:text-[#2061ef] cursor-pointer transition-colors"
                onClick={() => onViewProfile(row)}
              >
                {fullName}
              </span>
              <span className="text-xs text-[#9fb3cf] truncate">
                {row.email}
              </span>
              <span className="text-[11px] text-[#9fb3cf]/80">
                {row.phone}
              </span>
            </div>
          </div>
        );
      },
    },
    {
      header: "DEPT & ROLE",
      accessorKey: "department",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 tracking-wider uppercase py-4 px-4",
      cellClassName: "py-4 px-4",
      render: (_, row) => (
        <div className="flex flex-col gap-1 max-w-[200px]">
          <div>
            <span className="bg-white/5 text-slate-200 border border-white/10 text-[10px] px-2.5 py-0.5 rounded-md font-semibold tracking-wide uppercase inline-block">
              {row.department}
            </span>
          </div>
          <span className="text-xs text-[#9fb3cf] font-medium leading-tight">
            {row.position || row.jobTitle || "Staff"}
          </span>
        </div>
      ),
    },
    {
      header: "TYPE & STATUS",
      accessorKey: "employmentType",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 tracking-wider uppercase py-4 px-4",
      cellClassName: "py-4 px-4",
      render: (_, row) => {
        const isActive = row.status?.toUpperCase() === "ACTIVE";
        const isOnLeave = row.status?.toUpperCase() === "ON LEAVE";

        return (
          <div className="flex flex-col gap-1.5 items-start">
            <span className="bg-blue-500/10 text-blue-400 border border-blue-500/20 text-[10px] px-2 py-0.5 rounded font-semibold tracking-wider uppercase">
              {row.employmentType}
            </span>
            {isActive ? (
              <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[10px] px-2 py-0.5 rounded font-semibold tracking-wider uppercase flex items-center gap-1">
                <span className="size-1 rounded-full bg-emerald-400" />
                ACTIVE
              </span>
            ) : isOnLeave ? (
              <span className="bg-amber-500/10 text-amber-400 border border-amber-500/20 text-[10px] px-2 py-0.5 rounded font-semibold tracking-wider uppercase">
                ON LEAVE
              </span>
            ) : (
              <span className="bg-rose-500/10 text-rose-400 border border-rose-500/20 text-[10px] px-2 py-0.5 rounded font-semibold tracking-wider uppercase">
                {row.status.toUpperCase()}
              </span>
            )}
          </div>
        );
      },
    },
    {
      header: "PAY RATE",
      accessorKey: "payRate",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 tracking-wider uppercase py-4 px-4",
      cellClassName: "py-4 px-4",
      render: (_, row) => {
        const rate = row.basePayRate ?? row.payRate ?? 0;
        const formatted =
          row.payRateFormatted ||
          `$${rate.toLocaleString("en-US", { minimumFractionDigits: 2 })} ${row.compensationType === "Hourly" || row.payType === "Hourly" ? "/ hr" : "/ mo"
          }`;

        return (
          <div className="flex flex-col">
            <span className="text-sm font-semibold text-white tracking-tight font-mono">
              {formatted}
            </span>
            <span className="text-xs text-[#9fb3cf]">
              {row.payFrequency || row.payType || "Monthly"}
            </span>
          </div>
        );
      },
    },
    {
      header: "TRN / NIS",
      accessorKey: "trn",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 tracking-wider uppercase py-4 px-4",
      cellClassName: "py-4 px-4",
      render: (_, row) => (
        <div className="flex flex-col font-mono text-xs text-slate-300">
          <span>TRN: {row.trn || row.trnNumber || "—"}</span>
          <span className="text-[#9fb3cf]">NIS: {row.nis || row.nisNumber || "—"}</span>
        </div>
      ),
    },
    {
      header: "ACTIONS",
      accessorKey: "_id",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 tracking-wider uppercase py-4 px-4 text-right",
      cellClassName: "py-4 px-4 text-right",
      render: (_, row) => (
        <div className="flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={() => onViewProfile(row)}
            className="bg-white/5 border border-white/10 hover:bg-white/10 text-white text-xs px-3 py-1.5 rounded-lg transition-colors font-medium cursor-pointer"
          >
            Profile
          </button>
          <button
            type="button"
            onClick={() => onEditEmployee(row)}
            className="bg-white/5 border border-white/10 hover:bg-white/10 text-white text-xs px-3 py-1.5 rounded-lg transition-colors font-medium cursor-pointer"
          >
            Edit
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0c1322] shadow-sm">
      {/* Ledger Card Title Bar */}
      <div className="p-4 sm:p-5 border-b border-white/10 flex items-center justify-between">
        <div>
          <h2 className="text-sm sm:text-base font-bold text-white tracking-wider uppercase">
            PERSONNEL LEDGER
          </h2>
          <p className="text-xs text-[#9fb3cf] mt-0.5">
            Active Community Roster &amp; Statutory Profiles
          </p>
        </div>
      </div>

      <ReusableTable
        data={data}
        columns={columns}
        scroll={false}
        pagination={total > limit}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        limit={limit}
        total={total}
        containerClassName="border-0 shadow-none bg-transparent"
        tableClassName="bg-transparent"
        headerRowClassName="border-b border-white/10 bg-[#080d19]/80 hover:bg-[#080d19]/80"
        rowClassName="border-b border-white/5 hover:bg-white/[0.02] transition-colors"
      />
    </div>
  );
};

export default EmployeesTable;

