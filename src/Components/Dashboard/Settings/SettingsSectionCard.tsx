import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SettingsSectionCardProps {
  title: string;
  description: ReactNode;
  icon?: ReactNode;
  action?: ReactNode;
  className?: string;
}

const SettingsSectionCard: React.FC<SettingsSectionCardProps> = ({
  title,
  description,
  icon,
  action,
  className,
}) => (
  <div
    className={cn(
      "flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-[#0c1322] px-5 py-4 shadow-sm sm:flex-row sm:items-center",
      className
    )}
  >
    <div>
      <h2 className="flex items-center gap-2 text-sm font-semibold tracking-tight text-white sm:text-base">
        {icon}
        {title}
      </h2>
      <p className="mt-1 text-[11px] text-slate-400 sm:text-xs">{description}</p>
    </div>
    {action && <div className="shrink-0 self-start sm:self-auto">{action}</div>}
  </div>
);

export default SettingsSectionCard;
