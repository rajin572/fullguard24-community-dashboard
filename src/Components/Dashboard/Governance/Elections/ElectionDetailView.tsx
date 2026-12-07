import { useState } from "react";
import ConfirmModal from "@/Components/ui/CustomUi/Modal/ConfirmModal";
import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";
import { apiErrorMessage } from "@/Components/Dashboard/Households/residentDisplay";
import { ElectionStatus, IElection } from "@/types";
import {
  useGetElectionDetailsQuery,
  useUpdateElectionStatusMutation,
} from "@/redux/features/governance/governanceApi";
import tryCatchWrapper from "@/utils/tryCatchWrapper";
import AddCandidateModal from "./AddCandidateModal";
import CandidateApplicationsSection from "./CandidateApplicationsSection";
import CandidateManifestoModal from "./CandidateManifestoModal";
import ElectionDocumentsSection from "./ElectionDocumentsSection";
import ElectionHeaderCard from "./ElectionHeaderCard";
import ElectionPostsSection from "./ElectionPostsSection";
import ElectionStatsRow from "./ElectionStatsRow";
import ElectionTimeline from "./ElectionTimeline";
import { addCandidateBlockedReason, ELECTION_STATUS_CONFIG } from "./electionConstants";

/** A pending change to the election, confirmed before it is sent. */
type ElectionChange = { status: ElectionStatus; published: boolean };

interface ElectionDetailViewProps {
  electionId: number;
  onBack: () => void;
}

const ElectionDetailView: React.FC<ElectionDetailViewProps> = ({ electionId, onBack }) => {
  const [isAddCandidateOpen, setIsAddCandidateOpen] = useState(false);
  const [viewingCandidateId, setViewingCandidateId] = useState<number | null>(null);
  const [change, setChange] = useState<ElectionChange | null>(null);

  // GET /v1/community/elections/:id
  const { data, isLoading, isError, error } = useGetElectionDetailsQuery(electionId, {
    refetchOnMountOrArgChange: true,
  });
  const [updateElectionStatus, { isLoading: isUpdating }] = useUpdateElectionStatusMutation();

  const details = data?.data;

  if (isLoading) {
    return (
      <div className="flex justify-center py-20">
        <SpinLoader />
      </div>
    );
  }

  if (isError || !details) {
    return (
      <div className="space-y-3 py-10 text-center">
        <p className="text-sm text-red-300">{apiErrorMessage(error, "Couldn't load this election.")}</p>
        <button type="button" onClick={onBack} className="cursor-pointer text-xs font-semibold text-blue-400 hover:text-blue-300">
          ← Back to all elections
        </button>
      </div>
    );
  }

  const { election } = details;
  const blockedReason = addCandidateBlockedReason(election);

  // POST /v1/community/elections/:id/status (form-data: status, is_result_published, _method=PUT)
  const handleConfirmChange = async () => {
    if (!change) return;
    const formData = new FormData();
    formData.append("status", change.status);
    formData.append("is_result_published", change.published ? "1" : "0");
    formData.append("_method", "PUT");
    const res = await tryCatchWrapper(
      updateElectionStatus,
      { params: { id: election.id }, body: formData },
      { toastLoadingMessage: "Updating election..." }
    );
    if (res?.success) setChange(null);
  };

  const changeIsPublish = change != null && change.status === election.status;

  return (
    <div className="space-y-5">
      <section className="space-y-4 rounded-2xl border border-white/10 bg-[#0c1322] p-5 shadow-sm">
        <div className="border-b border-white/10 pb-4">
          <ElectionHeaderCard
            election={election}
            isUpdating={isUpdating}
            addCandidateBlockedReason={blockedReason}
            onBack={onBack}
            onStatusChange={(status) => setChange({ status, published: election.is_result_published })}
            onPublishChange={(published) => setChange({ status: election.status, published })}
            onAddCandidate={() => setIsAddCandidateOpen(true)}
          />
        </div>
        <ElectionTimeline election={election} />
        <ElectionStatsRow details={details} />
      </section>

      <ElectionPostsSection
        positions={election.positions}
        showWinners={election.is_result_published}
        onSelectCandidate={(candidate) => setViewingCandidateId(candidate.id)}
      />

      <CandidateApplicationsSection
        electionId={election.id}
        onViewCandidate={(candidate) => setViewingCandidateId(candidate.id)}
      />

      <ElectionDocumentsSection electionId={election.id} />

      {blockedReason == null && (
        <AddCandidateModal
          electionId={election.id}
          positions={election.positions}
          open={isAddCandidateOpen}
          onOpenChange={setIsAddCandidateOpen}
        />
      )}

      <CandidateManifestoModal candidateId={viewingCandidateId} onClose={() => setViewingCandidateId(null)} />

      <ConfirmModal<IElection>
        open={change != null}
        onCancel={() => setChange(null)}
        currentRecord={election}
        onConfirm={handleConfirmChange}
        title={changeIsPublish ? (change?.published ? "Publish Results" : "Unpublish Results") : "Change Election Status"}
        description={
          changeIsPublish
            ? change?.published
              ? "Publish the results of this election? Residents will see the vote counts and winners."
              : "Hide the results of this election from residents?"
            : `Change the status from "${ELECTION_STATUS_CONFIG[election.status]?.label ?? election.status}" to "${
                change ? ELECTION_STATUS_CONFIG[change.status]?.label ?? change.status : ""
              }"? Residents will see the new status straight away.`
        }
        confirmText={changeIsPublish ? (change?.published ? "Publish" : "Unpublish") : "Change Status"}
        cancelText="Cancel"
        variant={changeIsPublish && change?.published ? "success" : "warning"}
        iconPreset={changeIsPublish && change?.published ? "accept" : undefined}
        loading={isUpdating}
      />
    </div>
  );
};

export default ElectionDetailView;
