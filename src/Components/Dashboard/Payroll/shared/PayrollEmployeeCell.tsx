import React from "react";
import { cn } from "@/lib/utils";

interface PayrollEmployeeCellProps {
  name: string;
  /** Second line, e.g. "PPV2-EMP-001 • Community General Manager". */
  meta?: React.ReactNode;
  nameClassName?: string;
  metaClassName?: string;
  className?: string;
}

/** Employee name with the employee ID and role underneath, used across Payroll tables. */
const PayrollEmployeeCell: React.FC<PayrollEmployeeCellProps> = ({
  name,
  meta,
  nameClassName,
  metaClassName,
  className,
}) => (
  <div className={cn("flex min-w-0 flex-col", className)}>
    <span className={cn("text-[10px] font-semibold leading-[13px] text-white", nameClassName)}>{name}</span>
    {meta && <span className={cn("mt-px text-[7.5px] leading-[10px] text-[#6f7e96]", metaClassName)}>{meta}</span>}
  </div>
);

/** "PPV2-EMP-001 • Community General Manager" */
export const employeeMeta = (employeeId?: string, role?: string) =>
  [employeeId, role].filter(Boolean).join(" • ");

export default PayrollEmployeeCell;
