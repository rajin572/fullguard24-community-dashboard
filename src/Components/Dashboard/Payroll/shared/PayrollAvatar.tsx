import React from "react";
import { cn } from "@/lib/utils";
import { PAYROLL_AVATAR_PALETTE } from "./payrollStyles";

/** Initials from a full name, ignoring quoted nicknames: 'Dwayne "Tallman" Richards' -> "DR". */
export const getInitials = (name: string): string => {
  const parts = name
    .replace(/["“”].*?["“”]/g, " ")
    .split(/\s+/)
    .filter(Boolean);
  const first = parts[0]?.[0] ?? "";
  const last = parts.length > 1 ? parts[parts.length - 1][0] : "";
  return `${first}${last}`.toUpperCase();
};

interface PayrollAvatarProps {
  name: string;
  initials?: string;
  /** Picks the colour from the design's five-colour avatar cycle. */
  index?: number;
  className?: string;
}

const PayrollAvatar: React.FC<PayrollAvatarProps> = ({ name, initials, index = 0, className }) => (
  <span
    className={cn(
      "inline-flex size-6 shrink-0 items-center justify-center rounded-full text-[7px] font-bold",
      PAYROLL_AVATAR_PALETTE[index % PAYROLL_AVATAR_PALETTE.length],
      className
    )}
  >
    {initials || getInitials(name)}
  </span>
);

export default PayrollAvatar;
