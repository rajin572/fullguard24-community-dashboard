import React from "react";
import { cn } from "@/lib/utils";

export type PayrollStatTone = "white" | "rose" | "green" | "cyan" | "amber" | "purple";

const TONE_CLASS: Record<PayrollStatTone, { label: string; value: string; hint: string }> = {
  white: { label: "text-[#727f95]", value: "text-[#f6f8ff]", hint: "text-[#909196]" },
  rose: { label: "text-[#ff5576]", value: "text-[#ff5576]", hint: "text-[#909196]" },
  green: { label: "text-[#00dca1]", value: "text-[#00dca1]", hint: "text-[#00dca1]" },
  cyan: { label: "text-[#00cceb]", value: "text-[#00cceb]", hint: "text-[#909196]" },
  amber: { label: "text-[#ffb000]", value: "text-[#ffb000]", hint: "text-[#909196]" },
  purple: { label: "text-[#b07bff]", value: "text-[#b07bff]", hint: "text-[#909196]" },
};

interface PayrollStatCardProps {
  label: React.ReactNode;
  value: React.ReactNode;
  hint?: React.ReactNode;
  tone?: PayrollStatTone;
  /** Draws the card with a green outline, as the design does for the headline figure. */
  highlighted?: boolean;
  className?: string;
}

/** Figure card on the Payroll & HR tabs: small label, large value, one-line hint. */
const PayrollStatCard: React.FC<PayrollStatCardProps> = ({
  label,
  value,
  hint,
  tone = "white",
  highlighted = false,
  className,
}) => {
  const toneClass = TONE_CLASS[tone];
  return (
    <div
      className={cn(
        "flex min-h-[90px] flex-col justify-center rounded-[12px] border bg-[#03071b] px-[14px] py-[10px]",
        highlighted ? "border-[#006d5e]" : "border-[#131e33]",
        className
      )}
    >
      <span className={cn("text-[11.75px] leading-4", toneClass.label)}>{label}</span>
      <span className={cn("mt-[3px] text-[22px] font-bold leading-8", toneClass.value)}>{value}</span>
      {hint && <span className={cn("mt-[3px] text-[10px] leading-[14px]", toneClass.hint)}>{hint}</span>}
    </div>
  );
};

export default PayrollStatCard;
