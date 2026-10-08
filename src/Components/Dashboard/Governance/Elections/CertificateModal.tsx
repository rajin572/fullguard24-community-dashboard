import { Download, Vote } from "lucide-react";
import { Button } from "@/Components/ui/button";
import { IElectionCertification } from "@/types";
import { formatCertificateTimestamp } from "@/utils/governanceDate";
import GovernanceModal from "../shared/GovernanceModal";
import { INDIGO_BUTTON_CLASS } from "../shared/governanceStyles";

interface CertificateModalProps {
  certification: IElectionCertification | null;
  quorumPercent: number;
  onClose: () => void;
}

const CertificateModal: React.FC<CertificateModalProps> = ({
  certification,
  quorumPercent,
  onClose,
}) => {
  if (!certification) return null;

  return (
    <GovernanceModal
      open
      onOpenChange={(next) => !next && onClose()}
      title="Official Certificate of Declaration"
      hideHeader
      hideCloseButton
    >
      <div className="flex flex-col items-center text-center">
        <span className="flex size-16 items-center justify-center rounded-full border-2 border-emerald-500 text-emerald-400">
          <Vote className="size-7" />
        </span>

        <p className="mt-4 text-sm font-semibold uppercase tracking-wider text-emerald-400">
          Official Certificate of Declaration
        </p>
        <h3 className="mt-2 text-xl font-bold text-white">Phoenix Park Village 2</h3>
        <p className="mt-1 text-xs text-slate-300">
          Democratic Executive Committee General Election 2026/2027
        </p>

        <dl className="mt-5 w-full space-y-2 rounded-xl border border-white/15 bg-[#0b1324] px-4 py-3 text-xs">
          <div className="flex items-center justify-between gap-4">
            <dt className="text-slate-300">Certified By:</dt>
            <dd className="font-semibold text-white">{certification.certifiedBy} ({certification.certifiedByRole})</dd>
          </div>
          <div className="flex items-center justify-between gap-4">
            <dt className="text-slate-300">Timestamp:</dt>
            <dd className="font-semibold text-white">
              {formatCertificateTimestamp(certification.certifiedAt)}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-4">
            <dt className="text-slate-300">Quorum Achieved:</dt>
            <dd className="font-semibold text-emerald-400">
              {quorumPercent}% of cadastral lots
            </dd>
          </div>
        </dl>

        <div className="mt-5 flex items-center gap-3">
          <Button type="button" className={`h-9 px-4 ${INDIGO_BUTTON_CLASS}`}>
            <Download className="size-3.5" />
            Export PDF Certificate
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={onClose}
            className="h-9 rounded-xl border-white/10 bg-[#1e293b] px-4 text-xs font-semibold text-white hover:bg-slate-700 hover:text-white"
          >
            Close
          </Button>
        </div>
      </div>
    </GovernanceModal>
  );
};

export default CertificateModal;
