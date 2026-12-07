import { ReactNode } from "react";
import { IElectionDetails } from "@/types";

const StatCard: React.FC<{ label: string; children: ReactNode }> = ({ label, children }) => (
  <div className="rounded-xl border border-white/10 bg-[#0b1324] px-4 py-3">
    <p className="text-[11px] text-slate-400">{label}</p>
    {children}
  </div>
);

interface ElectionStatsRowProps {
  details: IElectionDetails;
}

const ElectionStatsRow: React.FC<ElectionStatsRowProps> = ({ details }) => {
  const { election, turnout } = details;
  const percent = Math.min(100, Math.max(0, Math.round(turnout.turnout_percentage)));
  const approved = election.positions.reduce(
    (total, position) => total + (position.candidates ?? []).filter((c) => c.status === "approved").length,
    0
  );

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
      <StatCard label="Voter Turnout">
        <p className="mt-2 text-xl font-bold text-white">
          {turnout.votes_cast}{" "}
          <span className="text-[9px] font-semibold text-slate-300">/ {turnout.eligible_households} Eligible Households</span>
        </p>
        <div
          role="progressbar"
          aria-valuenow={percent}
          aria-valuemin={0}
          aria-valuemax={100}
          className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10"
        >
          <div className="h-full rounded-full bg-[#5b3df5]" style={{ width: `${percent}%` }} />
        </div>
        <p className="mt-1.5 text-[10px] text-slate-400">{percent}% turnout • {election.votes_count} votes recorded</p>
      </StatCard>

      <StatCard label="Positions Contested">
        <p className="mt-2 text-xl font-bold text-white">
          {election.positions.length} {election.positions.length === 1 ? "Position" : "Positions"}
        </p>
        <p className="mt-2 truncate text-[10px] text-slate-400">
          {election.positions.map((position) => position.title).join(", ") || "—"}
        </p>
      </StatCard>

      <StatCard label="Registered Candidates">
        <p className="mt-2 text-xl font-bold text-emerald-400">{election.candidates_count} Nominees</p>
        <p className="mt-2 text-[10px] text-slate-400">{approved} approved for the ballot</p>
      </StatCard>
    </div>
  );
};

export default ElectionStatsRow;
