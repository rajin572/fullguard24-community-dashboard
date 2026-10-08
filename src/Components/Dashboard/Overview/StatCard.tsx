import { ReactNode } from "react";
import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export type StatIconTone = "green" | "blue" | "amber" | "purple";

const ICON_TONES: Record<StatIconTone, string> = {
  green: "bg-emerald-500/15 text-emerald-400",
  blue: "bg-blue-500/20 text-blue-300",
  amber: "bg-amber-500/15 text-amber-400",
  purple: "bg-purple-500/20 text-purple-300",
};

interface StatCardProps {
  label: string;
  value: string | number;
  suffix: string;
  icon: LucideIcon;
  iconTone: StatIconTone;
  footerLeft: ReactNode;
  footerRight: ReactNode;
}

const StatCard: React.FC<StatCardProps> = ({
  label,
  value,
  suffix,
  icon: Icon,
  iconTone,
  footerLeft,
  footerRight,
}) => (
  <article className="rounded-2xl border border-white/10 bg-[#0c1322] p-5 shadow-sm">
    <div className="flex items-start justify-between gap-3">
      <div>
        <h3 className="text-[11px] font-medium uppercase tracking-wide text-slate-300">
          {label}
        </h3>
        <p className="mt-2 flex items-baseline gap-1.5 text-3xl font-bold text-white">
          {value}
          <span className="text-sm font-semibold text-slate-300">{suffix}</span>
        </p>
      </div>
      <span
        className={cn(
          "flex size-10 shrink-0 items-center justify-center rounded-xl",
          ICON_TONES[iconTone]
        )}
      >
        <Icon className="size-[18px]" />
      </span>
    </div>

    <div className="mt-4 flex items-center justify-between gap-2 border-t border-white/10 pt-3 text-[11px]">
      {footerLeft}
      {footerRight}
    </div>
  </article>
);

export default StatCard;
