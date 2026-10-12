import React from "react";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

export type PayrollTabType =
  | "employees"
  | "payroll-runs"
  | "timesheets"
  | "leave"
  | "payslips"
  | "statutory"
  | "documents"
  | "audit";

interface PayrollHeaderProps {
  activeTab: PayrollTabType;
  onTabChange: (tab: PayrollTabType) => void;
  onAddEmployee: () => void;
}

const PayrollHeader: React.FC<PayrollHeaderProps> = ({
  activeTab,
  onTabChange,
  onAddEmployee,
}) => {
  const tabs: { id: PayrollTabType; label: string }[] = [
    { id: "employees", label: "Community Staff & Employees" },
    { id: "payroll-runs", label: "Payroll" },
    { id: "timesheets", label: "Timesheets" },
    { id: "leave", label: "Leave" },
    { id: "payslips", label: "Payslips" },
    { id: "statutory", label: "Statutory & SO01" },
    { id: "documents", label: "HR Documents" },
    { id: "audit", label: "Audit Trail" },
  ];

  return (
    <div className="flex flex-col gap-5 pb-2">
      {/* Top Banner and Add Employee Button */}
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
        <div>
          {/* Green dot community context pill */}
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[#00c57e] text-[11px] font-semibold tracking-wide uppercase mb-2">
            <span className="size-1.5 rounded-full bg-[#00c57e] animate-pulse" />
            COMMUNITY-EMPLOYED STAFF • PHOENIX PARK VILLAGE 2
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Payroll &amp; HR
          </h1>
          <p className="text-xs sm:text-sm text-[#9fb3cf] mt-1">
            Manage Community Corporation employees (Management, Grounds, Maintenance, Custodial, Events). Compliant with Jamaican PAYE, NIS, NHT, Education Tax, and Holidays with Pay Act.
          </p>
        </div>

        {/* Add Employee Action */}
        <div className="flex items-center gap-3 shrink-0 self-start xl:self-auto">
          <button
            type="button"
            onClick={onAddEmployee}
            className="bg-[#00c57e] hover:bg-[#059669] text-white px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-2 transition-all cursor-pointer shadow-md shadow-emerald-950/40 active:scale-95"
          >
            <Plus className="size-4 stroke-[2.5]" />
            <span>Add Employee</span>
          </button>
        </div>
      </div>

      {/* Module Navigation Tabs (Without Numbers, Emerald Active Tab) */}
      <div className="flex items-center gap-1 overflow-x-auto no-scrollbar bg-[#0a101f]/90 p-1.5 rounded-2xl border border-white/5">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onTabChange(tab.id)}
              className={cn(
                "px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all whitespace-nowrap cursor-pointer shrink-0",
                isActive
                  ? "bg-[#00c57e] text-white font-semibold shadow-md shadow-emerald-950/40"
                  : "text-[#9fb3cf] hover:text-white hover:bg-white/5"
              )}
            >
              {tab.label}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default PayrollHeader;
