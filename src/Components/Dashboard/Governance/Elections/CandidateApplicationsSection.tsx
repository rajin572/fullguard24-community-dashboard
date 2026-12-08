import { useState } from "react";
import { Button } from "@/Components/ui/button";
import ConfirmModal from "@/Components/ui/CustomUi/Modal/ConfirmModal";
import ReusablePagination from "@/Components/ui/CustomUi/ReusablePagination";
import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";
import { apiErrorMessage } from "@/Components/Dashboard/Households/residentDisplay";
import { cn } from "@/lib/utils";
import { CandidateStatus, IElectionCandidate } from "@/types";
import {
  useGetElectionCandidatesQuery,
  useUpdateCandidateStatusMutation,
} from "@/redux/features/governance/governanceApi";
import { MAX_PAGE_LIMIT } from "@/utils/authSession";
import tryCatchWrapper from "@/utils/tryCatchWrapper";
import CandidateAvatar from "./CandidateAvatar";
import { CANDIDATE_STATUS_CONFIG, CANDIDATE_STATUS_TABS } from "./electionConstants";
import { useCanManage } from "@/hooks/usePermissions";

interface CandidateApplicationsSectionProps {
  electionId: number;
  onViewCandidate: (candidate: IElectionCandidate) => void;
}

type StatusChange = { candidate: IElectionCandidate; status: Exclude<CandidateStatus, "pending"> };

const smallButtonClassName = "h-7 rounded-lg px-2.5 text-[10px] font-semibold";

const CandidateApplicationsSection: React.FC<CandidateApplicationsSectionProps> = ({ electionId, onViewCandidate }) => {
  const canManage = useCanManage();
  const [status, setStatus] = useState<CandidateStatus>("pending");
  const [page, setPage] = useState(1);
  const [change, setChange] = useState<StatusChange | null>(null);

  // GET /v1/community/elections/candidates/list/:electionId?page=&per_page=&status=
  const { data, isLoading, isFetching, isError, error } = useGetElectionCandidatesQuery(
    { electionId, page, per_page: MAX_PAGE_LIMIT, status },
    { refetchOnMountOrArgChange: true }
  );
  const [updateCandidateStatus, { isLoading: isUpdating }] = useUpdateCandidateStatusMutation();

  const candidates = data?.data?.data ?? [];
  const total = data?.data?.total ?? 0;
  const lastPage = data?.data?.last_page ?? 1;

  // POST /v1/community/elections/candidates/:id/status (form-data: status, _method=PUT)
  const handleConfirm = async () => {
    if (!change) return;
    const formData = new FormData();
    formData.append("_method", "PUT");
    formData.append("status", change.status);
    const res = await tryCatchWrapper(
      updateCandidateStatus,
      { params: { id: change.candidate.id }, body: formData },
      { toastLoadingMessage: change.status === "approved" ? "Approving candidate..." : "Rejecting candidate..." }
    );
    if (res?.success) {
      setChange(null);
      if (candidates.length === 1 && page > 1) setPage(page - 1);
    }
  };

  const renderList = () => {
    if (isLoading) {
      return (
        <div className="flex justify-center py-10">
          <SpinLoader />
        </div>
      );
    }
    if (isError) {
      return <p className="py-6 text-center text-sm text-red-300">{apiErrorMessage(error, "Couldn't load candidates.")}</p>;
    }
    if (candidates.length === 0) {
      return (
        <p className="py-6 text-center text-sm text-secondbase-color">
          No {CANDIDATE_STATUS_CONFIG[status].label.toLowerCase()} candidates.
        </p>
      );
    }
    return (
      <ul className={cn("divide-y divide-white/5 transition-opacity", isFetching && "opacity-60")}>
        {candidates.map((candidate) => (
          <li key={candidate.id} className="flex flex-col gap-3 py-3 sm:flex-row sm:items-center">
            <div className="flex min-w-0 flex-1 items-center gap-3">
              <CandidateAvatar name={candidate.name} photo={candidate.avatar} />
              <div className="min-w-0">
                <p className="truncate text-xs font-semibold text-white">{candidate.name}</p>
                <p className="truncate text-[10px] text-slate-400">
                  {candidate.position?.title ?? "—"}
                  {candidate.lot_info ? ` • Lot ${candidate.lot_info}` : ""}
                </p>
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => onViewCandidate(candidate)}
                className={`${smallButtonClassName} border-white/20 bg-[#0b1324] text-white hover:bg-white/5 hover:text-white`}
              >
                View
              </Button>
              {canManage && candidate.status !== "approved" && (
                <Button
                  type="button"
                  onClick={() => setChange({ candidate, status: "approved" })}
                  className={`${smallButtonClassName} bg-emerald-500 text-white hover:bg-emerald-600`}
                >
                  Approve
                </Button>
              )}
              {canManage && candidate.status !== "rejected" && (
                <Button
                  type="button"
                  onClick={() => setChange({ candidate, status: "rejected" })}
                  className={`${smallButtonClassName} bg-rose-500/90 text-white hover:bg-rose-600`}
                >
                  Reject
                </Button>
              )}
            </div>
          </li>
        ))}
      </ul>
    );
  };

  return (
    <section className="rounded-2xl border border-white/10 bg-[#0c1322] p-5 shadow-sm">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-tight text-white sm:text-base">Candidate Applications</h2>
          <p className="text-[11px] text-slate-400">Approve or reject nominations before voting opens.</p>
        </div>
        <div role="tablist" className="flex gap-1 rounded-xl border border-white/10 bg-[#080d19] p-1">
          {CANDIDATE_STATUS_TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={tab === status}
              onClick={() => {
                setStatus(tab);
                setPage(1);
              }}
              className={cn(
                "cursor-pointer rounded-lg px-3 py-1.5 text-[11px] font-semibold transition-colors",
                tab === status ? "bg-[#5b3df5] text-white" : "text-slate-300 hover:text-white"
              )}
            >
              {CANDIDATE_STATUS_CONFIG[tab].label}
              {tab === status && !isLoading ? ` (${total})` : ""}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-3">{renderList()}</div>

      {lastPage > 1 && (
        <div className="mt-3">
          <ReusablePagination currentPage={page} setCurrentPage={setPage} limit={MAX_PAGE_LIMIT} total={total} />
        </div>
      )}

      <ConfirmModal<IElectionCandidate>
        open={change != null}
        onCancel={() => setChange(null)}
        currentRecord={change?.candidate as IElectionCandidate}
        onConfirm={handleConfirm}
        title={change?.status === "approved" ? "Approve Candidate" : "Reject Candidate"}
        description={
          change?.status === "approved"
            ? `Approve ${change?.candidate.name} as a candidate for ${change?.candidate.position?.title ?? "this position"}? They will appear on the ballot.`
            : `Reject ${change?.candidate.name ?? ""}'s nomination? They won't appear on the ballot.`
        }
        confirmText={change?.status === "approved" ? "Approve" : "Reject"}
        cancelText="Cancel"
        variant={change?.status === "approved" ? "success" : "danger"}
        iconPreset={change?.status === "approved" ? "approve" : "cancel"}
        loading={isUpdating}
      />
    </section>
  );
};

export default CandidateApplicationsSection;
