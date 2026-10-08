import { ReactNode } from "react";

interface GovernanceSectionCardProps {
  title: string;
  description: string;
  action?: ReactNode;
}

const GovernanceSectionCard: React.FC<GovernanceSectionCardProps> = ({
  title,
  description,
  action,
}) => (
  <div className="flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-[#0c1322] px-5 py-4 shadow-sm sm:flex-row sm:items-center">
    <div>
      <h2 className="text-sm font-semibold tracking-tight text-white sm:text-base">
        {title}
      </h2>
      <p className="mt-1 text-[11px] text-slate-400 sm:text-xs">{description}</p>
    </div>
    {action && <div className="shrink-0 self-start sm:self-auto">{action}</div>}
  </div>
);

export default GovernanceSectionCard;
