import React from "react";
import { cn } from "@/lib/utils";

export interface PayrollPillTab<T extends string> {
  id: T;
  label: React.ReactNode;
}

interface PayrollPillTabsProps<T extends string> {
  tabs: PayrollPillTab<T>[];
  active: T;
  onChange: (id: T) => void;
  className?: string;
  tabClassName?: string;
}

/** Row of pill tabs inside the Payroll & HR modals; the active tab is filled green. */
function PayrollPillTabs<T extends string>({ tabs, active, onChange, className, tabClassName }: PayrollPillTabsProps<T>) {
  return (
    <div role="tablist" className={cn("no-scrollbar flex items-center gap-[6px] overflow-x-auto", className)}>
      {tabs.map((tab) => {
        const isActive = tab.id === active;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(tab.id)}
            className={cn(
              "h-[29px] shrink-0 cursor-pointer whitespace-nowrap rounded-[8px] px-[13px] text-[12px] font-semibold transition-colors",
              isActive ? "bg-[#00a878] text-white" : "text-[#a1aec2] hover:bg-white/5 hover:text-white",
              tabClassName
            )}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}

export default PayrollPillTabs;
