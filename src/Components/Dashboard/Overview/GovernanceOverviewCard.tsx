import { Link } from "react-router-dom";
import { Square } from "lucide-react";
import Tag from "@/Components/ui/CustomUi/ReuseTag";
import { IGovernanceSnapshot } from "@/types";
import { ATTENTION_ROUTES } from "./overviewConstants";

interface GovernanceOverviewCardProps {
  governance: IGovernanceSnapshot | null;
}

const GovernanceOverviewCard: React.FC<GovernanceOverviewCardProps> = ({ governance }) => (
  <section className="rounded-2xl border border-white/10 bg-[#0c1322] p-5 shadow-sm">
    <h2 className="flex items-center gap-2.5 text-base font-semibold text-white">
      <Square className="size-3.5 text-indigo-400" />
      Governance &amp; Election Overview
    </h2>

    {governance ? (
      <dl className="mt-5 space-y-3 rounded-xl border border-white/10 bg-[#080d19] p-4 text-xs">
        <div className="flex items-center justify-between gap-3">
          <dt className="shrink-0 whitespace-nowrap text-slate-400">Active Election:</dt>
          <dd className="text-right font-semibold text-white">{governance.electionTitle}</dd>
        </div>
        <div className="flex items-center justify-between gap-3">
          <dt className="shrink-0 whitespace-nowrap text-slate-400">Current Phase:</dt>
          <dd>
            <Tag className="rounded border border-purple-500/70 bg-purple-500/15 px-2 py-0.5 text-[9px] font-semibold text-purple-300">
              {governance.phaseLabel}
            </Tag>
          </dd>
        </div>
        <div className="flex items-center justify-between gap-3">
          <dt className="shrink-0 whitespace-nowrap text-slate-400">Participation Turnout:</dt>
          <dd className="font-semibold text-emerald-400">
            {governance.turnoutPercent}% Quorum Achieved
          </dd>
        </div>
        <div
          role="progressbar"
          aria-valuenow={governance.turnoutPercent}
          aria-valuemin={0}
          aria-valuemax={100}
          className="h-2 overflow-hidden rounded-full bg-white/10"
        >
          <div
            className="h-full rounded-full bg-emerald-500"
            style={{ width: `${governance.turnoutPercent}%` }}
          />
        </div>
      </dl>
    ) : (
      <div className="mt-5 rounded-xl border border-white/10 bg-[#080d19] py-8 text-center text-sm text-secondbase-color">
        No active election.
      </div>
    )}

    <Link
      to={ATTENTION_ROUTES.ELECTION}
      className="mt-4 flex h-10 items-center justify-center rounded-xl border border-white/15 bg-[#10192c] text-xs font-semibold text-white transition-colors hover:bg-white/5"
    >
      Open Governance Workspace →
    </Link>
  </section>
);

export default GovernanceOverviewCard;
