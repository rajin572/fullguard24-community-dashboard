import { ArrowLeft, Plus } from "lucide-react";
import { Button } from "@/Components/ui/button";
import { Switch } from "@/Components/ui/switch";
import ReuseFilterSelect from "@/Components/ui/CustomUi/ReuseForm/ReuseFilterSelect";
import { ElectionStatus, IElection } from "@/types";
import { ElectionStatusTag, ResultsPublishedTag } from "./ElectionBadges";
import { ELECTION_STATUS_OPTIONS } from "./electionConstants";
import { useCanManage } from "@/hooks/usePermissions";

interface ElectionHeaderCardProps {
  election: IElection;
  isUpdating: boolean;
  /** Why candidates can't be added right now, or null when they can. */
  addCandidateBlockedReason: string | null;
  onBack: () => void;
  onStatusChange: (status: ElectionStatus) => void;
  onPublishChange: (published: boolean) => void;
  onAddCandidate: () => void;
}

const ElectionHeaderCard: React.FC<ElectionHeaderCardProps> = ({
  election,
  isUpdating,
  addCandidateBlockedReason,
  onBack,
  onStatusChange,
  onPublishChange,
  onAddCandidate,
}) => {
  const canManage = useCanManage();

  return (
    <div className="space-y-4">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex cursor-pointer items-center gap-1.5 text-[11px] font-semibold text-slate-300 hover:text-white"
      >
        <ArrowLeft className="size-3.5" />
        All Elections
      </button>

      <div className="flex flex-col justify-between gap-4 xl:flex-row xl:items-start">
        <div className="min-w-0 max-w-2xl flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <ElectionStatusTag status={election.status} />
            {election.is_result_published && <ResultsPublishedTag />}
          </div>
          <h2 className="mt-2 text-base font-bold tracking-tight text-white">{election.title}</h2>
          {election.description && (
            <p className="mt-1 whitespace-pre-line text-[11px] leading-snug text-slate-400">{election.description}</p>
          )}
        </div>

        {canManage && (
          <div className="flex shrink-0 flex-col gap-2 xl:items-end">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-semibold text-white">Election Status:</span>
              <ReuseFilterSelect
                options={ELECTION_STATUS_OPTIONS}
                value={election.status}
                onChange={(value) => value !== election.status && onStatusChange(value as ElectionStatus)}
                disabled={isUpdating}
                triggerClassName="h-8 min-w-36 rounded-lg border-white/20 bg-[#0b1324] px-2.5 text-[10px] sm:h-8 sm:text-[10px]"
              />
              <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-white/20 bg-[#0b1324] px-2.5 py-1.5">
                <span className="text-[10px] font-semibold text-white">Publish Results</span>
                <Switch
                  checked={election.is_result_published}
                  disabled={isUpdating}
                  onCheckedChange={onPublishChange}
                  className="cursor-pointer data-[state=checked]:bg-emerald-500 data-[state=unchecked]:bg-white/15"
                />
              </label>
              <Button
                type="button"
                onClick={onAddCandidate}
                disabled={addCandidateBlockedReason != null}
                title={addCandidateBlockedReason ?? undefined}
                className="h-8 rounded-lg bg-[#5b3df5] px-3 text-[10px] font-semibold text-white hover:bg-[#4c2fe0]"
              >
                <Plus className="size-3" />
                Add Candidate
              </Button>
            </div>
            {addCandidateBlockedReason && <p className="text-[10px] text-amber-300/90">{addCandidateBlockedReason}</p>}
          </div>
        )}
      </div>
    </div>
  );
};

export default ElectionHeaderCard;
