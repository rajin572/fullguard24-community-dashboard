import { Button } from "@/Components/ui/button";
import { Skeleton } from "@/Components/ui/skeleton";
import { apiErrorMessage } from "@/Components/Dashboard/Households/residentDisplay";
import { useGetCandidateDetailsQuery } from "@/redux/features/governance/governanceApi";
import GovernanceModal from "../shared/GovernanceModal";
import { INDIGO_BUTTON_CLASS } from "../shared/governanceStyles";
import CandidateAvatar from "./CandidateAvatar";
import { CandidateStatusTag } from "./ElectionBadges";

interface CandidateManifestoModalProps {
  candidateId: number | null;
  onClose: () => void;
}

const CandidateManifestoModal: React.FC<CandidateManifestoModalProps> = ({ candidateId, onClose }) => {
  const open = candidateId != null;

  // GET /v1/community/elections/candidates/:id
  const { data, isFetching, isError, error } = useGetCandidateDetailsQuery(candidateId ?? 0, {
    skip: !open,
    refetchOnMountOrArgChange: true,
  });
  const candidate = data?.data;

  const renderBody = () => {
    if (!candidate && isFetching) {
      return (
        <div className="space-y-3 py-1">
          <div className="flex items-center gap-3">
            <Skeleton className="size-14 rounded-full bg-white/5" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-4 w-1/2 bg-white/5" />
              <Skeleton className="h-3 w-1/3 bg-white/5" />
            </div>
          </div>
          <Skeleton className="h-24 w-full rounded-xl bg-white/5" />
        </div>
      );
    }
    if (isError || !candidate) {
      return (
        <p className="py-6 text-center text-sm text-red-300">
          {apiErrorMessage(error, "Couldn't load this candidate.")}
        </p>
      );
    }

    const points = candidate.manifesto_points ?? [];
    return (
      <>
        <div className="flex items-center gap-3">
          <CandidateAvatar name={candidate.name} photo={candidate.avatar} className="size-14 ring-2 ring-indigo-400" />
          <div className="min-w-0">
            <h3 className="text-[17px] font-bold text-white">{candidate.name}</h3>
            <p className="mt-0.5 text-[11px] font-semibold text-indigo-400">
              {candidate.position?.title ?? "Candidate"}
              {candidate.lot_info ? ` • Lot ${candidate.lot_info}` : ""}
            </p>
            <div className="mt-1 flex items-center gap-2">
              <CandidateStatusTag status={candidate.status} />
              <span className="text-[11px] text-slate-300">{candidate.vote_items_count ?? 0} votes</span>
            </div>
          </div>
        </div>

        {candidate.bio && (
          <div className="mt-4 rounded-xl border border-white/15 bg-black/60 px-3.5 py-3">
            <p className="text-[11px] font-bold text-white">Candidate Bio:</p>
            <p className="mt-1 whitespace-pre-line text-[11px] leading-snug text-slate-200">{candidate.bio.trim()}</p>
          </div>
        )}

        <h4 className="mt-4 text-xs font-semibold uppercase text-white">Manifesto Points:</h4>
        {points.length === 0 ? (
          <p className="mt-2 text-[11px] text-slate-400">No manifesto points.</p>
        ) : (
          <ul className="mt-2 flex flex-col items-start gap-2">
            {points.map((point, index) => (
              <li
                key={`${index}-${point}`}
                className="rounded-lg border border-white/15 bg-[#0b1324] px-2.5 py-1.5 text-[11px] text-white"
              >
                ✓ {point}
              </li>
            ))}
          </ul>
        )}
      </>
    );
  };

  return (
    <GovernanceModal
      open={open}
      onOpenChange={(next) => !next && onClose()}
      title="Candidate Profile & Manifesto"
      footer={
        <Button type="button" onClick={onClose} className={`h-9 px-5 ${INDIGO_BUTTON_CLASS}`}>
          Close View
        </Button>
      }
    >
      {renderBody()}
    </GovernanceModal>
  );
};

export default CandidateManifestoModal;
