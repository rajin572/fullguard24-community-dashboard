import React from "react";
import { Column } from "@/Components/ui/CustomUi/ReuseableTable";
import { IPayrollEmployee } from "@/types";
import { cn } from "@/lib/utils";
import PayrollTableCard from "../shared/PayrollTableCard";
import PayrollAvatar from "../shared/PayrollAvatar";
import PayrollTag, { statusTagVariant } from "../shared/PayrollTag";
import { PAYROLL_CYAN_OUTLINE_BUTTON_CLASS } from "../shared/payrollStyles";
import { useCanManage } from "@/hooks/usePermissions";

interface EmployeesTableProps {
  data: IPayrollEmployee[];
  /** Employees on the server, for "Showing X of Y". Defaults to the rows given. */
  total?: number;
  currentPage?: number;
  setCurrentPage?: (page: number) => void;
  limit?: number;
  onViewProfile: (employee: IPayrollEmployee) => void;
  onEditEmployee: (employee: IPayrollEmployee) => void;
}

const fullNameOf = (row: IPayrollEmployee) =>
  row.name || `${row.firstName || ""} ${row.lastName || ""}`.trim() || "Community Employee";

/** "$240,000/mo" or "$1,100/hr", from the API's formatted value or the raw rate. */
export const formatPayRate = (row: IPayrollEmployee) => {
  if (row.payRateFormatted) return row.payRateFormatted;
  const rate = row.basePayRate ?? row.payRate ?? 0;
  const hourly = row.payType === "Hourly" || row.compensationType === "Hourly";
  return `$${rate.toLocaleString("en-US")}/${hourly ? "hr" : "mo"}`;
};

const EDIT_BUTTON_CLASS =
  "inline-flex h-[23px] cursor-pointer items-center justify-center rounded-[6px] border border-[#253951] bg-[#1a2b40] px-[9px] text-[8px] font-medium text-[#b5c1cf] transition-colors hover:bg-[#22364f]";

const EmployeesTable: React.FC<EmployeesTableProps> = ({
  data,
  total = data.length,
  currentPage = 1,
  setCurrentPage,
  limit = 10,
  onViewProfile,
  onEditEmployee,
}) => {
  const canManage = useCanManage();
  const columns: Column<IPayrollEmployee>[] = [
    {
      header: "Employee",
      accessorKey: "name",
      render: (_, row, index) => {
        const fullName = fullNameOf(row);
        return (
          <div className="flex items-center gap-[9px]">
            <PayrollAvatar name={fullName} initials={row.avatarInitials} index={index} />
            <div className="flex min-w-0 flex-col">
              <button
                type="button"
                onClick={() => onViewProfile(row)}
                className="cursor-pointer text-left text-[10px] font-semibold leading-[14px] text-white transition-colors hover:text-[#00dda5]"
              >
                {fullName}
              </button>
              <span className="truncate text-[8px] leading-[11px] text-[#637b99]">{row.email}</span>
            </div>
          </div>
        );
      },
    },
    {
      header: "Employee ID",
      accessorKey: "employeeId",
      width: 97,
      render: (value) => <span className="whitespace-nowrap text-[10px] tracking-[0.01em] text-[#01b5de]">{value}</span>,
    },
    {
      header: "Position",
      accessorKey: "position",
      width: 185,
      render: (_, row) => <span className="whitespace-nowrap text-[8px] text-[#eaedf2]">{row.position || row.jobTitle || "Staff"}</span>,
    },
    {
      header: "Department",
      accessorKey: "department",
      width: 140,
      render: (value) => <span className="whitespace-nowrap text-[10px] text-[#6f89a9]">{value}</span>,
    },
    {
      header: "Employment Type",
      accessorKey: "employmentType",
      width: 75,
      headerClassName: "leading-[14px] pl-[19px]",
      render: (value) => <PayrollTag variant="neutral">{String(value).toUpperCase()}</PayrollTag>,
    },
    {
      header: "Status",
      accessorKey: "status",
      width: 62,
      render: (value) => <PayrollTag variant={statusTagVariant(value)}>{String(value).toUpperCase()}</PayrollTag>,
    },
    {
      header: "Hire Date",
      accessorKey: "hireDate",
      width: 68,
      render: (value) => <span className="whitespace-nowrap text-[8px] text-[#bec3ca]">{value || "—"}</span>,
    },
    {
      header: "Pay Type",
      accessorKey: "payType",
      width: 64,
      render: (_, row) => (
        <span className="text-[8px] font-semibold text-[#f8fbff]">{row.payType || row.payFrequency || "Monthly"}</span>
      ),
    },
    {
      header: "Pay Rate (JMD)",
      accessorKey: "payRate",
      width: 78,
      headerClassName: "leading-[8px]",
      render: (_, row) => <span className="whitespace-nowrap text-[8px] font-bold text-[#eaedf2]">{formatPayRate(row)}</span>,
    },
    {
      header: "Actions",
      accessorKey: "_id",
      width: 86,
      cellClassName: "pl-[2px] pr-[8px]",
      headerClassName: "pl-[6px]",
      render: (_, row) => (
        <div className="flex items-center gap-[4px]">
          <button
            type="button"
            onClick={() => onViewProfile(row)}
            className={cn(PAYROLL_CYAN_OUTLINE_BUTTON_CLASS, "h-[23px] px-[9px] text-[8px]")}
          >
            Profile
          </button>
          {canManage && (
            <button type="button" onClick={() => onEditEmployee(row)} className={EDIT_BUTTON_CLASS}>
              Edit
            </button>
          )}
        </div>
      ),
    },
  ];

  return (
    <PayrollTableCard
      data={data}
      columns={columns}
      title="Community Corporation Personnel Ledger"
      subtitle={`${total} Registered staff members • Strictly isolated from GEMINI SECURE security guard fleet`}
      headerRight={
        <span className="text-[10px] text-[#7c91ad]">
          Showing {data.length} of {total}
        </span>
      }
      pagination={total > limit}
      currentPage={currentPage}
      setCurrentPage={setCurrentPage}
      limit={limit}
      total={total}
    />
  );
};

export default EmployeesTable;
