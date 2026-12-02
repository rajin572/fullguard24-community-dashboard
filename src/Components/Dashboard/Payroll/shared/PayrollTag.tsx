import React from "react";
import { cn } from "@/lib/utils";

export type PayrollTagVariant = "green" | "neutral" | "cyan" | "amber" | "rose" | "purple";
export type PayrollTagSize = "xs" | "sm" | "lg";

const VARIANT_CLASS: Record<PayrollTagVariant, string> = {
  green: "border-[#076b57] bg-[#07342f] text-[#00dda5]",
  neutral: "border-[#263247] bg-[#263247] text-[#c4d0dd]",
  cyan: "border-[#0b6a86] bg-[#062f3f] text-[#01b5de]",
  amber: "border-[#6b5313] bg-[#3a2e0c] text-[#ffc233]",
  rose: "border-[#7a1f3d] bg-[#3a0f1f] text-[#ff5c7a]",
  purple: "border-[#4b3f9a] bg-[#221d4a] text-[#b0a9ff]",
};

const SIZE_CLASS: Record<PayrollTagSize, string> = {
  /** Table status chips: 14px tall. */
  xs: "h-[14px] rounded-[2px] px-[5px] text-[7px] leading-none",
  /** Inline chips next to headings. */
  sm: "h-[20px] rounded-[3px] px-[5px] text-[11px] leading-none",
  /** Context pills above titles: 21px tall. */
  lg: "h-[21px] rounded-[3px] px-[8px] text-[10.5px] leading-none",
};

interface PayrollTagProps {
  children: React.ReactNode;
  variant?: PayrollTagVariant;
  size?: PayrollTagSize;
  className?: string;
}

const PayrollTag: React.FC<PayrollTagProps> = ({
  children,
  variant = "green",
  size = "xs",
  className,
}) => (
  <span
    className={cn(
      "inline-flex shrink-0 items-center whitespace-nowrap border font-bold uppercase tracking-normal",
      VARIANT_CLASS[variant],
      SIZE_CLASS[size],
      className
    )}
  >
    {children}
  </span>
);

/** Maps an API status string to the tag colour the design uses for it. */
export const statusTagVariant = (status?: string): PayrollTagVariant => {
  switch (status?.toUpperCase()) {
    case "APPROVED":
    case "ACTIVE":
    case "VALID":
    case "PAID":
      return "green";
    case "PENDING":
    case "DRAFT":
    case "ON LEAVE":
      return "amber";
    case "REJECTED":
    case "EXPIRED":
    case "TERMINATED":
    case "SUSPENDED":
      return "rose";
    default:
      return "neutral";
  }
};

export default PayrollTag;
