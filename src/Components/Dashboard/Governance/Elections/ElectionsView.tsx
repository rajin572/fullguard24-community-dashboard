import { useState } from "react";
import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";
import ConfirmModal from "@/Components/ui/CustomUi/Modal/ConfirmModal";
import { ElectionStage, IElection, IElectionCandidate } from "@/types";
import { DUMMY_ELECTION } from "./electionDummyData";
import { getQuorumPercent } from "./electionUtils";
import ElectionHeaderCard from "./ElectionHeaderCard";
import ElectionStatsRow from "./ElectionStatsRow";
import StartVotingBanner from "./StartVotingBanner";
import ElectionPostsSection from "./ElectionPostsSection";
import CertificationPanel from "./CertificationPanel";
import StartVotingModal from "./StartVotingModal";
import NominateCandidateModal from "./NominateCandidateModal";
import CertificateModal from "./CertificateModal";
import CandidateManifestoModal from "./CandidateManifestoModal";
// import {
//   useGetCurrentElectionQuery,
//   useUpdateElectionStageMutation,
//   useCertifyElectionResultsMutation,
// } from "@/redux/features/governance/governanceApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

interface ElectionsContentProps {
  election: IElection;
}

const ElectionsContent: React.FC<ElectionsContentProps> = ({ election }) => {
  const [stage, setStage] = useState<ElectionStage>(election.stage);
  const [isStartVotingOpen, setIsStartVotingOpen] = useState(false);
  const [isNominateOpen, setIsNominateOpen] = useState(false);
  const [isCertifyConfirmOpen, setIsCertifyConfirmOpen] = useState(false);
  const [isSealOpen, setIsSealOpen] = useState(false);
  const [selectedCandidate, setSelectedCandidate] = useState<IElectionCandidate | null>(null);

  // TODO: wire to useUpdateElectionStageMutation once the endpoint exists.
  // const [updateElectionStage] = useUpdateElectionStageMutation();
  //
  // const handleStageChange = async (nextStage: ElectionStage) => {
  //   await tryCatchWrapper(
  //     updateElectionStage,
  //     { params: { id: election._id }, body: { stage: nextStage } },
  //     {
  //       toastLoadingMessage: "Updating election stage...",
  //       toastSuccessMessage: "Election stage updated",
  //     }
  //   );
  // };
  const handleStageChange = setStage;

  // TODO: wire to useCertifyElectionResultsMutation once the endpoint exists.
  // const [certifyElectionResults] = useCertifyElectionResultsMutation();
  //
  // const handleConfirmCertify = async () => {
  //   const res = await tryCatchWrapper(
  //     certifyElectionResults,
  //     { params: { id: election._id } },
  //     {
  //       toastLoadingMessage: "Certifying election results...",
  //       toastSuccessMessage: "Election results certified",
  //     }
  //   );
  //   if (res?.success) {
  //     setIsCertifyConfirmOpen(false);
  //   }
  // };
  const handleConfirmCertify = () => setIsCertifyConfirmOpen(false);

  const openStartVoting = () => setIsStartVotingOpen(true);

  return (
    <div className="space-y-5">
      <section className="space-y-4 rounded-2xl border border-white/10 bg-[#0c1322] p-5 shadow-sm">
        <div className="border-b border-white/10 pb-4">
          <ElectionHeaderCard
            election={election}
            stage={stage}
            onStageChange={handleStageChange}
            onStartVoting={openStartVoting}
            onAddCandidate={() => setIsNominateOpen(true)}
            onCertify={() => setIsCertifyConfirmOpen(true)}
          />
        </div>
        <ElectionStatsRow election={election} />
        <StartVotingBanner eligibleLots={election.eligibleLots} onStartVoting={openStartVoting} />
      </section>

      <ElectionPostsSection
        posts={election.posts}
        showWinners={election.resultsCertified}
        onSelectCandidate={setSelectedCandidate}
      />

      {election.certification && (
        <CertificationPanel
          certification={election.certification}
          onViewSeal={() => setIsSealOpen(true)}
        />
      )}

      <StartVotingModal
        election={election}
        open={isStartVotingOpen}
        onOpenChange={setIsStartVotingOpen}
      />
      <NominateCandidateModal
        election={election}
        open={isNominateOpen}
        onOpenChange={setIsNominateOpen}
      />
      <CertificateModal
        certification={isSealOpen ? election.certification : null}
        quorumPercent={getQuorumPercent(election)}
        onClose={() => setIsSealOpen(false)}
      />
      <CandidateManifestoModal
        candidate={selectedCandidate}
        onClose={() => setSelectedCandidate(null)}
      />

      <ConfirmModal<IElection>
        open={isCertifyConfirmOpen}
        onCancel={() => setIsCertifyConfirmOpen(false)}
        currentRecord={election}
        onConfirm={handleConfirmCertify}
        title="Certify Election Results"
        description={`Are you sure you want to certify the results of "${election.title}"? Certified results are published to all residents and cannot be changed.`}
        confirmText="Certify Results"
        cancelText="Cancel"
        variant="success"
        iconPreset="approve"
      />
    </div>
  );
};

const ElectionsView: React.FC = () => {
  // TODO: wire to useGetCurrentElectionQuery once the endpoint exists.
  // const { data, isFetching } = useGetCurrentElectionQuery(undefined, {
  //   refetchOnMountOrArgChange: true,
  // });
  // const election = data?.data ?? null;
  const isFetching = false;
  const election = DUMMY_ELECTION;

  if (isFetching) {
    return (
      <div className="flex justify-center py-20">
        <SpinLoader />
      </div>
    );
  }

  if (!election) {
    return (
      <div className="py-10 text-center text-sm text-secondbase-color">
        No active election found.
      </div>
    );
  }

  return <ElectionsContent election={election} />;
};

export default ElectionsView;
