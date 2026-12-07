import Tag from "@/Components/ui/CustomUi/ReuseTag";
import { cn } from "@/lib/utils";
import { CandidateStatus, ElectionStatus } from "@/types";
import { CANDIDATE_STATUS_CONFIG, ELECTION_STATUS_CONFIG } from "./electionConstants";

const badgeClassName = "rounded border px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide";

export const ElectionStatusTag: React.FC<{ status: ElectionStatus }> = ({ status }) => {
  const config = ELECTION_STATUS_CONFIG[status] ?? { label: status, className: ELECTION_STATUS_CONFIG.upcoming.className };
  return <Tag className={cn(badgeClassName, config.className)}>{config.label}</Tag>;
};

export const CandidateStatusTag: React.FC<{ status: CandidateStatus }> = ({ status }) => {
  const config = CANDIDATE_STATUS_CONFIG[status] ?? { label: status, className: CANDIDATE_STATUS_CONFIG.pending.className };
  return <Tag className={cn(badgeClassName, config.className)}>{config.label}</Tag>;
};

export const ResultsPublishedTag: React.FC = () => (
  <Tag className={cn(badgeClassName, "border-emerald-500/60 bg-emerald-500 text-white")}>Results Published</Tag>
);
