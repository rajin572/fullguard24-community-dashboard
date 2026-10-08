import { useState } from "react";
import PageWraper from "@/Components/ui/CustomUi/PageWraper";
import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";
import ConfirmModal from "@/Components/ui/CustomUi/Modal/ConfirmModal";
import PersonaBanner from "@/Components/Dashboard/Overview/PersonaBanner";
import AttentionSection from "@/Components/Dashboard/Overview/AttentionSection";
import OverviewStatsGrid from "@/Components/Dashboard/Overview/OverviewStatsGrid";
import PendingVerificationsCard from "@/Components/Dashboard/Overview/PendingVerificationsCard";
import GovernanceOverviewCard from "@/Components/Dashboard/Overview/GovernanceOverviewCard";
import { DUMMY_DASHBOARD_OVERVIEW } from "@/Components/Dashboard/Overview/overviewDummyData";
import { IPendingResidentVerification } from "@/types";
// import { useGetDashboardOverviewQuery } from "@/redux/features/dashboard/dashboardApi";
// import { useApproveVerificationMutation } from "@/redux/features/verification/verificationApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

const OverviewPage = () => {
  const [verificationToApprove, setVerificationToApprove] =
    useState<IPendingResidentVerification | null>(null);

  // TODO: wire to useGetDashboardOverviewQuery once the endpoint exists.
  // const { data, isFetching } = useGetDashboardOverviewQuery(undefined, {
  //   refetchOnMountOrArgChange: true,
  // });
  // const overview = data?.data;
  const isFetching = false;
  const overview = DUMMY_DASHBOARD_OVERVIEW;

  // TODO: wire to useApproveVerificationMutation once the endpoint exists.
  // const [approveVerification] = useApproveVerificationMutation();
  //
  // const handleConfirmApprove = async (verification: IPendingResidentVerification) => {
  //   const res = await tryCatchWrapper(
  //     approveVerification,
  //     { params: { id: verification._id } },
  //     {
  //       toastLoadingMessage: "Approving resident...",
  //       toastSuccessMessage: `${verification.fullName} has been approved`,
  //     }
  //   );
  //   if (res?.success) {
  //     setVerificationToApprove(null);
  //   }
  // };
  const handleConfirmApprove = () => setVerificationToApprove(null);

  if (isFetching) {
    return (
      <PageWraper>
        <div className="flex justify-center py-20">
          <SpinLoader />
        </div>
      </PageWraper>
    );
  }

  if (!overview) {
    return (
      <PageWraper>
        <div className="py-10 text-center text-sm text-secondbase-color">
          No dashboard data available.
        </div>
      </PageWraper>
    );
  }

  return (
    <PageWraper>
      <div className="space-y-6">
        <PersonaBanner persona={overview.persona} />

        <AttentionSection items={overview.attentionItems} />

        <OverviewStatsGrid metrics={overview.metrics} />

        <div className="grid grid-cols-1 items-start gap-5 xl:grid-cols-[1fr_370px]">
          <PendingVerificationsCard
            verifications={overview.pendingVerifications}
            total={overview.pendingVerificationsTotal}
            onApprove={setVerificationToApprove}
          />
          <GovernanceOverviewCard governance={overview.governance} />
        </div>
      </div>

      <ConfirmModal<IPendingResidentVerification>
        open={verificationToApprove !== null}
        onCancel={() => setVerificationToApprove(null)}
        currentRecord={verificationToApprove}
        onConfirm={handleConfirmApprove}
        title="Approve Resident Verification"
        description={`Are you sure you want to approve ${verificationToApprove?.fullName} (${verificationToApprove?.lot})? They will be granted resident access immediately.`}
        confirmText="Approve"
        cancelText="Cancel"
        variant="success"
        iconPreset="approve"
      />
    </PageWraper>
  );
};

export default OverviewPage;
