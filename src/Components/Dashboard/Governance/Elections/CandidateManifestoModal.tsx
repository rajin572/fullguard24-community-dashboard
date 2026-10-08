import { Button } from "@/Components/ui/button";
import { IElectionCandidate } from "@/types";
import GovernanceModal from "../shared/GovernanceModal";
import { INDIGO_BUTTON_CLASS } from "../shared/governanceStyles";
import CandidateAvatar from "./CandidateAvatar";

interface CandidateManifestoModalProps {
  candidate: IElectionCandidate | null;
  onClose: () => void;
}

const CandidateManifestoModal: React.FC<CandidateManifestoModalProps> = ({
  candidate,
  onClose,
}) => {
  if (!candidate) return null;

  return (
    <GovernanceModal
      open
      onOpenChange={(next) => !next && onClose()}
      title="Candidate Portfolio & Manifesto"
      footer={
        <Button type="button" onClick={onClose} className={`h-9 px-5 ${INDIGO_BUTTON_CLASS}`}>
          Close View
        </Button>
      }
    >
      <div className="flex items-center gap-3">
        <CandidateAvatar
          name={candidate.fullName}
          photo={candidate.photo}
          className="size-14 ring-2 ring-indigo-400"
        />
        <div>
          <h3 className="text-[17px] font-bold text-white">{candidate.fullName}</h3>
          <p className="mt-0.5 text-[11px] font-semibold text-indigo-400">{candidate.lot}</p>
          <p className="mt-0.5 text-[11px] text-slate-300">{candidate.background}</p>
        </div>
      </div>

      <div className="mt-4 rounded-xl border border-white/15 bg-black/60 px-3.5 py-3">
        <p className="text-[11px] font-bold text-white">Candidate Statement:</p>
        <p className="mt-1 text-[11px] leading-snug text-slate-200">{candidate.statement}</p>
      </div>

      <h4 className="mt-4 text-xs font-semibold uppercase text-white">
        Strategic Campaign Pillars:
      </h4>
      <ul className="mt-2 flex flex-col items-start gap-2">
        {candidate.pillars.map((pillar) => (
          <li
            key={pillar}
            className="rounded-lg border border-white/15 bg-[#0b1324] px-2.5 py-1.5 text-[11px] text-white"
          >
            ✓ {pillar}
          </li>
        ))}
      </ul>
    </GovernanceModal>
  );
};

export default CandidateManifestoModal;
