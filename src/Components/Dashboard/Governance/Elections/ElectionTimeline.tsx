import { IElection } from "@/types";
import { cn } from "@/lib/utils";
import { formatElectionDate, formatElectionRange } from "./electionConstants";

interface ElectionTimelineProps {
  election: IElection;
  className?: string;
}

const Step: React.FC<{ label: string; value: string; active: boolean }> = ({ label, value, active }) => (
  <div
    className={cn(
      "rounded-lg border px-3 py-2",
      active ? "border-indigo-400/50 bg-indigo-500/10" : "border-white/10 bg-[#0b1324]"
    )}
  >
    <dt className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">{label}</dt>
    <dd className="mt-0.5 text-[11px] font-semibold text-white">{value}</dd>
  </div>
);

/** Nomination → Voting → AGM dates; the step matching the current status is highlighted. */
const ElectionTimeline: React.FC<ElectionTimelineProps> = ({ election, className }) => (
  <dl className={cn("grid grid-cols-1 gap-2 sm:grid-cols-3", className)}>
    <Step
      label="Nomination"
      value={formatElectionRange(election.nomination_starts_at, election.nomination_ends_at)}
      active={election.status === "nomination"}
    />
    <Step
      label="Voting"
      value={formatElectionRange(election.voting_starts_at, election.voting_ends_at)}
      active={election.status === "voting_open"}
    />
    <Step
      label="AGM Announcement"
      value={formatElectionDate(election.agm_announcement_at)}
      active={election.status === "voting_closed" || election.status === "completed"}
    />
  </dl>
);

export default ElectionTimeline;
