import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import Tag from "@/Components/ui/CustomUi/ReuseTag";
import { IPendingResidentVerification } from "@/types";
import { ATTENTION_ROUTES } from "./overviewConstants";
import VerificationQueueRow from "./VerificationQueueRow";

interface PendingVerificationsCardProps {
  verifications: IPendingResidentVerification[];
  total: number;
  onApprove: (verification: IPendingResidentVerification) => void;
}

const PendingVerificationsCard: React.FC<PendingVerificationsCardProps> = ({
  verifications,
  total,
  onApprove,
}) => (
  <section className="rounded-2xl border border-white/10 bg-[#0c1322] p-5 shadow-sm">
    <header className="flex items-center justify-between gap-3 border-b border-white/10 pb-4">
      <div className="flex items-center gap-3">
        <span className="size-2.5 rounded-full bg-amber-400" aria-hidden="true" />
        <h2 className="text-base font-semibold text-white">
          Pending Resident Verifications Queue
        </h2>
        <Tag className="rounded-full border border-amber-500/50 bg-amber-500/15 px-2.5 py-0.5 text-[10px] font-semibold text-amber-400">
          {`${total} Waiting`}
        </Tag>
      </div>
      <Link
        to={ATTENTION_ROUTES.VERIFICATIONS}
        className="inline-flex items-center gap-0.5 text-[11px] font-semibold text-blue-400 hover:text-blue-300"
      >
        Full Directory
        <ArrowUpRight className="size-3" />
      </Link>
    </header>

    {verifications.length === 0 ? (
      <div className="py-10 text-center text-sm text-secondbase-color">
        No pending verifications.
      </div>
    ) : (
      <ul className="divide-y divide-white/10">
        {verifications.map((verification) => (
          <VerificationQueueRow
            key={verification._id}
            verification={verification}
            onApprove={onApprove}
          />
        ))}
      </ul>
    )}
  </section>
);

export default PendingVerificationsCard;
