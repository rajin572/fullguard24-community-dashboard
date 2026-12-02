import React from "react";
import { Plus, Users } from "lucide-react";
import { cn } from "@/lib/utils";
import PayrollTag from "./shared/PayrollTag";
import { PAYROLL_CARD_CLASS, PAYROLL_PRIMARY_BUTTON_CLASS } from "./shared/payrollStyles";

export type PayrollTabType =
  | "employees"
  | "payroll-runs"
  | "timesheets"
  | "leave"
  | "payslips"
  | "statutory"
  | "documents"
  | "audit";

export type PayrollTabCounts = Partial<Record<PayrollTabType, number>>;

interface PayrollHeaderProps {
  activeTab: PayrollTabType;
  onTabChange: (tab: PayrollTabType) => void;
  onAddEmployee: () => void;
  /** Record counts shown after each tab label, e.g. "Leave (3)". Tabs without a count show none. */
  counts?: PayrollTabCounts;
  communityName?: string;
}

const TABS: { id: PayrollTabType; label: string }[] = [
  { id: "employees", label: "Community Staff & Employees" },
  { id: "payroll-runs", label: "Payroll Runs" },
  { id: "timesheets", label: "Timesheets" },
  { id: "leave", label: "Leave" },
  { id: "payslips", label: "Payslips" },
  { id: "statutory", label: "Statutory & SO01" },
  { id: "documents", label: "HR Documents" },
  { id: "audit", label: "Audit Trail" },
];

const PayrollHeader: React.FC<PayrollHeaderProps> = ({
  activeTab,
  onTabChange,
  onAddEmployee,
  counts = {},
  communityName = "Phoenix Park Village 2",
}) => {
  return (
    <div className="flex flex-col">
      {/* Title block + Add Employee action */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="min-w-0">
          <PayrollTag variant="green" size="lg">
            {`Community-Employed Staff • ${communityName}`}
          </PayrollTag>
          <h1 className="mt-2 text-[22px] font-semibold leading-8 tracking-normal text-[#f8fbff]">
            Payroll &amp; HR
          </h1>
          <p className="mt-0.5 max-w-[700px] text-[13px] leading-[15px] text-[#96a9c4]">
            Manage Community Corporation employees (Management, Grounds, Maintenance, Custodial, Events). Compliant
            with Jamaican PAYE, NIS, NHT, Education Tax, and Holidays with Pay Act.
          </p>
        </div>

        <button
          type="button"
          onClick={onAddEmployee}
          className={cn(PAYROLL_PRIMARY_BUTTON_CLASS, "h-[30px] shrink-0 self-start px-4 text-[12px] sm:mb-[7px] sm:self-auto")}
        >
          <Plus className="size-3.5 stroke-[3]" />
          Add Employee
        </button>
      </div>

      {/* Module tabs */}
      <div
        className={cn(
          PAYROLL_CARD_CLASS,
          "no-scrollbar mt-[9px] flex items-center gap-1 overflow-x-auto p-1"
        )}
      >
        {TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          const count = counts[tab.id];
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onTabChange(tab.id)}
              className={cn(
                "flex h-[30px] shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-[6px] px-[13px] text-[12px] transition-colors",
                isActive
                  ? "bg-[#00a878] font-semibold text-white"
                  : "font-semibold text-[#849bb9] hover:bg-white/5 hover:text-white"
              )}
            >
              {isActive && tab.id === "employees" && <Users className="size-3 stroke-[2.5]" />}
              {count !== undefined ? `${tab.label} (${count})` : tab.label}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default PayrollHeader;
