import React from "react";
import { cn } from "@/lib/utils";
import { PAYROLL_CARD_CLASS } from "./payrollStyles";

interface PayrollSectionHeaderProps {
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  action?: React.ReactNode;
  /** "lg" is the large heading most tabs use; "md" is the smaller one on Payslips. */
  size?: "lg" | "md";
  className?: string;
}

/** Title card at the top of a Payroll & HR tab, with an optional action button on the right. */
const PayrollSectionHeader: React.FC<PayrollSectionHeaderProps> = ({
  title,
  subtitle,
  action,
  size = "lg",
  className,
}) => (
  <div
    className={cn(
      PAYROLL_CARD_CLASS,
      "flex min-h-[76px] flex-col justify-between gap-3 border-[#17243b] bg-[#10192c] px-[18px] py-3 sm:flex-row sm:items-center",
      className
    )}
  >
    <div className="min-w-0">
      <h2
        className={cn(
          "text-[#f6f8ff]",
          size === "lg" ? "text-[22px] font-bold leading-8" : "text-[17px] font-bold leading-6"
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={cn(size === "lg" ? "text-[12px] leading-4 text-[#8795ab]" : "mt-[6px] text-[9px] leading-[11px] text-[#626e83]")}>
          {subtitle}
        </p>
      )}
    </div>
    {action && <div className="shrink-0 self-start sm:self-auto">{action}</div>}
  </div>
);

export default PayrollSectionHeader;
