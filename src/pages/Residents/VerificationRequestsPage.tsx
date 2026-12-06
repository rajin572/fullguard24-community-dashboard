import { useState } from "react";
import PageWraper from "@/Components/ui/CustomUi/PageWraper";
import ReusablePagination from "@/Components/ui/CustomUi/ReusablePagination";
import { Skeleton } from "@/Components/ui/skeleton";
import ResidentsHeader from "@/Components/Dashboard/Households/ResidentsHeader";
import VerificationInfoBanner from "@/Components/Dashboard/VerificationRequests/VerificationInfoBanner";
import VerificationRequestCard from "@/Components/Dashboard/VerificationRequests/VerificationRequestCard";
import RejectApplicationModal from "@/Components/Dashboard/VerificationRequests/RejectApplicationModal";
import ApproveApplicationModal from "@/Components/Dashboard/VerificationRequests/ApproveApplicationModal";
import AttachmentViewerModal from "@/Components/Dashboard/VerificationRequests/AttachmentViewerModal";
import { identityProofs } from "@/Components/Dashboard/VerificationRequests/verificationDisplay";
import { apiErrorMessage } from "@/Components/Dashboard/Households/residentDisplay";
import { IPendingVerification } from "@/types";
import { useGetPendingVerificationsQuery } from "@/redux/features/verification/verificationApi";
import useUserData from "@/hooks/useUserData";
import { MAX_PAGE_LIMIT } from "@/utils/authSession";

const PER_PAGE = MAX_PAGE_LIMIT;

const StateBox = ({ children, tone = "muted" }: { children: React.ReactNode; tone?: "muted" | "error" }) => (
  <div
    className={
      tone === "error"
        ? "rounded-2xl border border-red-500/30 bg-red-500/5 p-6 text-center text-sm text-red-300"
        : "rounded-2xl border border-white/10 bg-[#0c1322] p-6 text-center text-sm text-[#9fb3cf]"
    }
  >
    {children}
  </div>
);

const VerificationRequestsPage = () => {
  const user = useUserData();
  const communityId = user?.communityId ?? null;

  const [page, setPage] = useState(1);
  const [selectedItem, setSelectedItem] = useState<IPendingVerification | null>(null);
  const [isRejectOpen, setIsRejectOpen] = useState(false);
  const [isApproveOpen, setIsApproveOpen] = useState(false);
  const [viewer, setViewer] = useState<{ item: IPendingVerification; index: number } | null>(null);
  const [isViewerOpen, setIsViewerOpen] = useState(false);

  const { data, isLoading, isFetching, isError, error } = useGetPendingVerificationsQuery(
    { page, per_page: PER_PAGE },
    { skip: communityId == null, refetchOnMountOrArgChange: true }
  );

  const verifications = data?.data?.data ?? [];
  const total = data?.data?.total ?? 0;
  const perPage = data?.data?.per_page ?? PER_PAGE;
  const lastPage = data?.data?.last_page ?? 1;

  // After approve/reject the list refetches; step back if this page emptied.
  const handleActionDone = () => {
    if (verifications.length === 1 && page > 1) setPage(page - 1);
  };

  const handleViewAttachment = (item: IPendingVerification, index: number) => {
    setViewer({ item, index });
    setIsViewerOpen(true);
  };

  const handleReject = (item: IPendingVerification) => {
    setSelectedItem(item);
    setIsRejectOpen(true);
  };

  const handleApprove = (item: IPendingVerification) => {
    setSelectedItem(item);
    setIsApproveOpen(true);
  };

  const renderRequests = () => {
    if (communityId == null) {
      return <StateBox>This account isn't linked to a community yet, so requests can't be loaded.</StateBox>;
    }
    if (isLoading) {
      return (
        <div className="space-y-4">
          {Array.from({ length: 3 }).map((_, index) => (
            <Skeleton key={index} className="h-[260px] rounded-2xl bg-white/5" />
          ))}
        </div>
      );
    }
    if (isError) {
      return <StateBox tone="error">{apiErrorMessage(error, "Couldn't load verification requests.")}</StateBox>;
    }
    if (verifications.length === 0) {
      return <StateBox>No pending verification requests.</StateBox>;
    }
    return (
      <div className={isFetching ? "space-y-4 opacity-60 transition-opacity" : "space-y-4 transition-opacity"}>
        {verifications.map((item) => (
          <VerificationRequestCard
            key={item.id}
            item={item}
            onViewAttachment={handleViewAttachment}
            onReject={handleReject}
            onApprove={handleApprove}
          />
        ))}
      </div>
    );
  };

  return (
    <PageWraper className="space-y-6">
      {/* 1. Top Header with title & module tabs (Verification Requests active) */}
      <ResidentsHeader activeTab="verifications" />

      {/* 2. Verification Workflow Info Banner */}
      <VerificationInfoBanner />

      {/* 3. List of Verification Request Cards */}
      {renderRequests()}

      {lastPage > 1 && (
        <ReusablePagination
          currentPage={page}
          setCurrentPage={setPage}
          limit={perPage}
          total={total}
        />
      )}

      {/* 4. Attachment viewer (opens from a card's "View" button) */}
      <AttachmentViewerModal
        key={viewer ? `${viewer.item.id}-${viewer.index}` : "none"}
        open={isViewerOpen}
        onOpenChange={setIsViewerOpen}
        proofs={viewer ? identityProofs(viewer.item) : []}
        initialIndex={viewer?.index ?? 0}
      />

      {/* 5. Reject Resident Application Modal */}
      <RejectApplicationModal
        key={`reject-${selectedItem?.id ?? "none"}`}
        open={isRejectOpen}
        onOpenChange={setIsRejectOpen}
        item={selectedItem}
        onSuccess={handleActionDone}
      />

      {/* 6. Approve modal: asks for the monthly due amount */}
      <ApproveApplicationModal
        key={`approve-${selectedItem?.id ?? "none"}`}
        open={isApproveOpen}
        onOpenChange={setIsApproveOpen}
        item={selectedItem}
        onSuccess={handleActionDone}
      />
    </PageWraper>
  );
};

export default VerificationRequestsPage;
