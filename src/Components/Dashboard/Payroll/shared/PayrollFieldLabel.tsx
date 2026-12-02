import React from "react";
import { cn } from "@/lib/utils";

interface PayrollFieldLabelProps {
  children: React.ReactNode;
  required?: boolean;
  className?: string;
}

/** Field label used in the Payroll & HR modal forms: "Full Legal Name *". */
const PayrollFieldLabel: React.FC<PayrollFieldLabelProps> = ({ children, required, className }) => (
  <span className={cn("text-[11.4px] font-semibold leading-[14px] text-white", className)}>
    {children}
    {required && " *"}
  </span>
);

export default PayrollFieldLabel;
