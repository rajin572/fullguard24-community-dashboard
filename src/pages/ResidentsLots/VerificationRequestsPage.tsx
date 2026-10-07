import { useState } from "react";
import PageWraper from "@/Components/ui/CustomUi/PageWraper";
import LotRegisterHeader from "@/Components/Dashboard/LotRegister/LotRegisterHeader";
import VerificationInfoBanner from "@/Components/Dashboard/VerificationRequests/VerificationInfoBanner";
import VerificationRequestCard from "@/Components/Dashboard/VerificationRequests/VerificationRequestCard";
import ExamineDocumentsModal from "@/Components/Dashboard/VerificationRequests/ExamineDocumentsModal";
import RequestMoreInfoModal from "@/Components/Dashboard/VerificationRequests/RequestMoreInfoModal";
import RejectApplicationModal from "@/Components/Dashboard/VerificationRequests/RejectApplicationModal";
import ApproveApplicationModal from "@/Components/Dashboard/VerificationRequests/ApproveApplicationModal";
import { DUMMY_VERIFICATIONS } from "@/Components/Dashboard/VerificationRequests/verificationDummyData";
import { IVerificationItem } from "@/types";
// import { useGetVerificationsQuery } from "@/redux/features/verification/verificationApi";

const VerificationRequestsPage = () => {
  const [selectedItem, setSelectedItem] = useState<IVerificationItem | null>(null);
  const [isExamineOpen, setIsExamineOpen] = useState(false);
  const [isRequestInfoOpen, setIsRequestInfoOpen] = useState(false);
  const [isRejectOpen, setIsRejectOpen] = useState(false);
  const [isApproveOpen, setIsApproveOpen] = useState(false);

  // TODO: wire to useGetVerificationsQuery once the endpoint exists.
  // const { data, isFetching } = useGetVerificationsQuery(
  //   { page: 1, limit: 10 },
  //   { refetchOnMountOrArgChange: true }
  // );
  // const verifications = data?.data?.data ?? DUMMY_VERIFICATIONS;

  const verifications = DUMMY_VERIFICATIONS;

  const handleExamineDocuments = (item: IVerificationItem) => {
    setSelectedItem(item);
    setIsExamineOpen(true);
  };

  const handleRequestMoreInfo = (item: IVerificationItem) => {
    setSelectedItem(item);
    setIsRequestInfoOpen(true);
  };

  const handleReject = (item: IVerificationItem) => {
    setSelectedItem(item);
    setIsRejectOpen(true);
  };

  const handleApprove = (item: IVerificationItem) => {
    setSelectedItem(item);
    setIsApproveOpen(true);
  };

  return (
    <PageWraper className="space-y-6">
      {/* 1. Top Header with title & module tabs (Verification Requests active) */}
      <LotRegisterHeader
        activeTab="verifications"
        lotCount={10}
        verificationCount={verifications.length}
      />

      {/* 2. Verification Workflow Info Banner */}
      <VerificationInfoBanner />

      {/* 3. List of Verification Request Cards */}
      <div className="space-y-4">
        {verifications.map((item) => (
          <VerificationRequestCard
            key={item._id}
            item={item}
            onExamineDocuments={handleExamineDocuments}
            onRequestMoreInfo={handleRequestMoreInfo}
            onReject={handleReject}
            onApprove={handleApprove}
          />
        ))}
      </div>

      {/* 4. Examine Documents Modal */}
      <ExamineDocumentsModal
        open={isExamineOpen}
        onOpenChange={setIsExamineOpen}
        item={selectedItem}
        onApprove={handleApprove}
      />

      {/* 5. Request Additional Information Modal */}
      <RequestMoreInfoModal
        open={isRequestInfoOpen}
        onOpenChange={setIsRequestInfoOpen}
        item={selectedItem}
      />

      {/* 6. Reject Resident Application Modal */}
      <RejectApplicationModal
        open={isRejectOpen}
        onOpenChange={setIsRejectOpen}
        item={selectedItem}
      />

      {/* 7. Confirm Resident Approval Modal */}
      <ApproveApplicationModal
        open={isApproveOpen}
        onOpenChange={setIsApproveOpen}
        item={selectedItem}
      />
    </PageWraper>
  );
};

export default VerificationRequestsPage;

