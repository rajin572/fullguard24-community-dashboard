import Tag from "@/Components/ui/CustomUi/ReuseTag";
import { cn } from "@/lib/utils";
import { IElectionCandidate } from "@/types";
import CandidateAvatar from "./CandidateAvatar";

const MANIFESTO_PREVIEW_COUNT = 3;

interface CandidateCardProps {
  candidate: IElectionCandidate;
  votes: number;
  percent: number;
  isLeading: boolean;
  isWinner: boolean;
  onSelect: (candidate: IElectionCandidate) => void;
}

const CandidateCard: React.FC<CandidateCardProps> = ({ candidate, votes, percent, isLeading, isWinner, onSelect }) => {
  const points = candidate.manifesto_points ?? [];

  return (
    <button
      type="button"
      onClick={() => onSelect(candidate)}
      className={cn(
        "flex w-full cursor-pointer items-start gap-3 rounded-xl border px-3 py-2.5 text-left transition-colors",
        isWinner
          ? "border-emerald-600/60 bg-[#0f3b2e] hover:bg-[#124434]"
          : "border-white/10 bg-[#0b1324] hover:bg-[#101a30]"
      )}
    >
      <CandidateAvatar name={candidate.name} photo={candidate.avatar} />

      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-3 border-b border-white/10 pb-1.5">
          <div className="min-w-0">
            <p className="flex items-center gap-1.5 text-[11px] font-bold text-white">
              <span className="truncate">{candidate.name}</span>
              {isWinner && (
                <Tag className="rounded bg-emerald-500 px-1.5 py-0 text-[7px] font-bold uppercase tracking-wide text-white">
                  Winner
                </Tag>
              )}
            </p>
            {candidate.lot_info && <p className="truncate text-[10px] text-slate-400">Lot {candidate.lot_info}</p>}
          </div>

          <div className="shrink-0 text-right leading-tight">
            <p className={cn("text-sm font-bold", isLeading ? "text-emerald-400" : "text-slate-300")}>{votes}</p>
            <p className="text-[10px] font-semibold text-slate-400">{percent}%</p>
          </div>
        </div>

        {points.length > 0 && (
          <ul className="mt-1.5 list-disc space-y-px pl-4 text-[10px] text-slate-300 marker:text-slate-500">
            {points.slice(0, MANIFESTO_PREVIEW_COUNT).map((point, index) => (
              <li key={`${index}-${point}`}>{point}</li>
            ))}
          </ul>
        )}
      </div>
    </button>
  );
};

export default CandidateCard;
