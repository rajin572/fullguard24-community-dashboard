import React from "react";
import { DollarSign } from "lucide-react";
import { cn } from "@/lib/utils";
import usePermissions from "@/hooks/usePermissions";

export type FinanceTabKey =
  | "invoices"
  | "payments"
  | "delinquency"
  | "expenses"
  | "fees"
  | "reconciliation";

interface FinanceHeaderProps {
  activeTab: FinanceTabKey;
  onTabChange: (tab: FinanceTabKey) => void;
}

const FinanceHeader: React.FC<FinanceHeaderProps> = ({
  activeTab,
  onTabChange,
}) => {
  const { canViewPath } = usePermissions();
  const tabs: {
    key: FinanceTabKey;
    label: string;
    hasDot?: boolean;
  }[] = [
      { key: "invoices", label: "Invoices" },
      { key: "payments", label: "Payments" },
      { key: "delinquency", label: "Delinquency" },
      {
        key: "expenses",
        label: "Expenses / Vendors",
        hasDot: true,
      },
      { key: "fees", label: "Fees & Charges" },
      { key: "reconciliation", label: "Bank Reconciliation" },
    ];

  return (
    <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 pb-1">
      {/* Title & Description */}
      <div className="flex items-start gap-3">
        <div className="size-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center shrink-0 mt-0.5 text-amber-400 shadow-sm">
          <DollarSign className="size-5" />
        </div>
        <div>
          <h1 className="text-xl md:text-2xl font-bold text-white tracking-tight flex items-center gap-2">
            Community Financial Operations & General Ledger
          </h1>
          <p className="text-xs md:text-sm text-slate-400 mt-1 max-w-2xl">
            Phoenix Park Village 1 Community corporation accounts, collection gateways, and bank reconciliations.
          </p>
        </div>
      </div>

      {/* Tabs navigation pills */}
      <div className="flex items-center gap-1.5 p-1 rounded-xl bg-[#0b1324] border border-white/10 overflow-x-auto shrink-0 scrollbar-none">
        {tabs.filter((tab) => canViewPath(`finance/${tab.key}`)).map((tab) => {
          const isActive = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              onClick={() => onTabChange(tab.key)}
              className={cn(
                "px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all whitespace-nowrap cursor-pointer flex items-center gap-1.5 select-none",
                isActive
                  ? "bg-[#38bdf8] text-slate-950 font-semibold shadow-sm"
                  : "text-slate-300 hover:text-white hover:bg-white/5"
              )}
            >
              <span>{tab.label}</span>
              {tab.hasDot && (
                <span
                  className={cn(
                    "size-2 rounded-full",
                    isActive ? "bg-amber-800" : "bg-amber-400"
                  )}
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default FinanceHeader;

