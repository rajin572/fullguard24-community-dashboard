import { ReactNode } from "react";
import { Button } from "@/Components/ui/button";
import Tag from "@/Components/ui/CustomUi/ReuseTag";
import { IElectionCertification } from "@/types";
import { INDIGO_BUTTON_CLASS } from "../shared/governanceStyles";

const InfoBox: React.FC<{ children: ReactNode }> = ({ children }) => (
  <div className="rounded-xl border border-white/10 bg-[#0b1324] px-3.5 py-2.5 text-[11px] text-slate-300">
    {children}
  </div>
);

interface CertificationPanelProps {
  certification: IElectionCertification;
  onViewSeal: () => void;
}

const CertificationPanel: React.FC<CertificationPanelProps> = ({
  certification,
  onViewSeal,
}) => (
  <section className="rounded-2xl border border-white/10 bg-[#0c1322] p-4 shadow-sm">
    <header className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
      <h2 className="text-sm font-semibold uppercase tracking-tight text-white sm:text-base">
        Cryptographic Ballots &amp; Supervisory Audit Certification
      </h2>
      <div className="flex items-center gap-2">
        <Button
          type="button"
          onClick={onViewSeal}
          className={`h-7 px-3 text-[11px] ${INDIGO_BUTTON_CLASS}`}
        >
          View Official Seal
        </Button>
        <Tag className="rounded-lg border border-emerald-500/50 bg-emerald-500/10 px-3 py-1 text-[11px] font-semibold text-emerald-400">
          {`Certified by ${certification.certifiedByRole}`}
        </Tag>
      </div>
    </header>

    <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-3">
      <InfoBox>
        <p>Certified By</p>
        <p className="mt-0.5 text-[13px] font-bold text-white">
          {certification.certifiedBy} ({certification.certifiedByRole})
        </p>
        <p>{certification.legalPercent}% Legal</p>
      </InfoBox>
      <InfoBox>
        <p>Verification Hash</p>
        <p className="mt-0.5 break-all text-white">{certification.verificationHash}</p>
        <p>{certification.hashStatus}</p>
      </InfoBox>
      <InfoBox>
        <p className="font-semibold text-white">Audit Notes:</p>
        <p className="mt-0.5 text-slate-300">{certification.auditNotes}</p>
      </InfoBox>
    </div>
  </section>
);

export default CertificationPanel;
