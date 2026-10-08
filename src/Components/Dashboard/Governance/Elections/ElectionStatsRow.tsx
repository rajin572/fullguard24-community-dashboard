import { ReactNode } from "react";
import { IElection } from "@/types";
import { countNominees, getQuorumPercent } from "./electionUtils";

interface ElectionStatCardProps {
  label: string;
  children: ReactNode;
}

const ElectionStatCard: React.FC<ElectionStatCardProps> = ({ label, children }) => (
  <div className="rounded-xl border border-white/10 bg-[#0b1324] px-4 py-3">
    <p className="text-[11px] text-slate-400">{label}</p>
    {children}
  </div>
);

interface ElectionStatsRowProps {
  election: IElection;
}

const ElectionStatsRow: React.FC<ElectionStatsRowProps> = ({ election }) => {
  const quorumPercent = getQuorumPercent(election);

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
      <ElectionStatCard label="Verified Lots Voted">
        <p className="mt-2 text-xl font-bold text-white">
          {election.verifiedLotsVoted}{" "}
          <span className="text-[9px] font-semibold text-slate-300">
            / {election.eligibleLots} Eligible Lots
          </span>
        </p>
        <div
          role="progressbar"
          aria-valuenow={quorumPercent}
          aria-valuemin={0}
          aria-valuemax={100}
          className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10"
        >
          <div
            className="h-full rounded-full bg-[#5b3df5]"
            style={{ width: `${quorumPercent}%` }}
          />
        </div>
        <p className="mt-1.5 text-[10px] text-slate-400">
          {quorumPercent}% Quorum Reached ({election.requiredQuorumPercent}% min required)
        </p>
      </ElectionStatCard>

      <ElectionStatCard label="Executive Posts Contested">
        <p className="mt-2 text-xl font-bold text-white">{election.posts.length} Positions</p>
        <p className="mt-2 truncate text-[10px] text-slate-400">
          {election.posts.map((post) => post.title).join(", ")}
        </p>
      </ElectionStatCard>

      <ElectionStatCard label="Total Registered Candidates">
        <p className="mt-2 text-xl font-bold text-emerald-400">
          {countNominees(election)} Nominees
        </p>
        <p className="mt-2 text-[10px] text-slate-400">Vetted by Electoral Committee</p>
      </ElectionStatCard>
    </div>
  );
};

export default ElectionStatsRow;
