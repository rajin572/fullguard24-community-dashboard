import { Link } from "react-router-dom";
import { Button, buttonVariants } from "@/Components/ui/button";
import { cn } from "@/lib/utils";
import Tag from "@/Components/ui/CustomUi/ReuseTag";
import { IPendingResidentVerification } from "@/types";
import { formatApplicationTime } from "@/utils/activityTime";
import { ATTENTION_ROUTES } from "./overviewConstants";
import { useCanManage } from "@/hooks/usePermissions";

interface VerificationQueueRowProps {
  verification: IPendingResidentVerification;
  onApprove: (verification: IPendingResidentVerification) => void;
}

const VerificationQueueRow: React.FC<VerificationQueueRowProps> = ({
  verification,
  onApprove,
}) => {
  const canManage = useCanManage("residents.verifications");

  return (
    <li className="flex flex-col justify-between gap-3 py-4 sm:flex-row sm:items-center">
      <div className="flex items-center gap-3.5">
        <span
          aria-hidden="true"
          className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#1b2740] text-sm font-bold uppercase text-white"
        >
          {verification.fullName.trim().slice(0, 1)}
        </span>
        <div>
          <p className="flex flex-wrap items-center gap-2 text-sm font-semibold text-white">
            {verification.fullName}
            <Tag className="rounded border border-emerald-500/60 bg-emerald-500/10 px-2 py-0 text-[9px] font-semibold text-emerald-400">
              {verification.lot}
            </Tag>
            <span className="text-[9px] font-normal text-slate-400">
              ({verification.residentType})
            </span>
          </p>
          <p className="mt-0.5 text-[11px] text-blue-400">
            {verification.address} • Applied: {formatApplicationTime(verification.appliedAt)}
          </p>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2.5">
        <Link
          to={ATTENTION_ROUTES.VERIFICATIONS}
          className={cn(
            buttonVariants({ variant: "outline" }),
            "h-8 rounded-xl border-white/15 bg-[#0b1324] px-3.5 text-[11px] font-semibold text-white hover:bg-white/5 hover:text-white"
          )}
        >
          Review Docs ({verification.documentsCount})
        </Link>
        {canManage && (
          <Button
            type="button"
            onClick={() => onApprove(verification)}
            className="h-8 rounded-xl bg-emerald-500 px-4 text-[11px] font-semibold text-white hover:bg-emerald-600"
          >
            Approve
          </Button>
        )}
      </div>
    </li>
  );
};

export default VerificationQueueRow;
