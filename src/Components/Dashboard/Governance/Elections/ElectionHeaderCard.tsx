import { Play, Plus } from "lucide-react";
import { Button } from "@/Components/ui/button";
import ReuseFilterSelect from "@/Components/ui/CustomUi/ReuseForm/ReuseFilterSelect";
import { ElectionStage, IElection } from "@/types";
import { ELECTION_STAGE_OPTIONS } from "./electionConstants";

const actionButtonClassName = "h-7 rounded-lg px-2.5 text-[10px] font-semibold text-white";

interface ElectionHeaderCardProps {
  election: IElection;
  stage: ElectionStage;
  onStageChange: (stage: ElectionStage) => void;
  onStartVoting: () => void;
  onAddCandidate: () => void;
  onCertify: () => void;
}

const ElectionHeaderCard: React.FC<ElectionHeaderCardProps> = ({
  election,
  stage,
  onStageChange,
  onStartVoting,
  onAddCandidate,
  onCertify,
}) => (
  <div className="flex flex-col justify-between gap-4 xl:flex-row xl:items-start">
    <div className="min-w-0 max-w-xl flex-1">
      <p className="text-[10px] font-bold uppercase tracking-wide text-indigo-400">
        {election.eyebrow}
      </p>
      <h2 className="mt-1.5 text-base font-bold tracking-tight text-white">
        {election.title}
      </h2>
      <p className="mt-1 text-[11px] leading-snug text-slate-400">{election.description}</p>
    </div>

    <div className="flex shrink-0 flex-wrap items-center gap-2 xl:flex-nowrap">
      <span className="text-[11px] font-semibold text-white">Election Stage:</span>
      <ReuseFilterSelect
        options={ELECTION_STAGE_OPTIONS}
        value={stage}
        onChange={(value) => onStageChange(value as ElectionStage)}
        triggerClassName="h-8 min-w-28 rounded-lg border-white/20 bg-[#0b1324] px-2.5 text-[10px] sm:h-8 sm:text-[10px]"
      />
      <Button
        type="button"
        onClick={onStartVoting}
        className={`${actionButtonClassName} bg-emerald-500 hover:bg-emerald-600`}
      >
        <Play className="size-2.5 fill-current" />
        Start Voting
      </Button>
      <Button
        type="button"
        variant="outline"
        className={`${actionButtonClassName} border-white/20 bg-[#0b1324] hover:bg-white/5 hover:text-white`}
      >
        Review My Ballot
      </Button>
      <Button
        type="button"
        onClick={onAddCandidate}
        className={`${actionButtonClassName} bg-[#5b3df5] hover:bg-[#4c2fe0]`}
      >
        <Plus className="size-3" />
        Add Candidate
      </Button>
      <Button
        type="button"
        onClick={onCertify}
        className={`${actionButtonClassName} bg-emerald-500 hover:bg-emerald-600`}
      >
        Certify Results
      </Button>
    </div>
  </div>
);

export default ElectionHeaderCard;
