import React, { useState } from "react";
import ActiveUtilityBanner from "./ActiveUtilityBanner";
import CommunityNoticesHeader from "./CommunityNoticesHeader";
import NoticeCard from "./NoticeCard";
import ComposeNoticeModal from "./ComposeNoticeModal";
import ConfirmModal from "@/Components/ui/CustomUi/Modal/ConfirmModal";
import { ICommunityNotice, IActiveUtilityNotice } from "@/types";
import {
  DUMMY_ACTIVE_UTILITY_NOTICE,
  DUMMY_COMMUNITY_NOTICES,
} from "../governanceDummyData";
// import {
//   useGetCommunityNoticesQuery,
//   useGetActiveUtilityNoticeQuery,
//   useDismissUtilityNoticeMutation,
//   useResendPushAlertMutation,
// } from "@/redux/features/governance/governanceApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

const CommunityNoticesView: React.FC = () => {
  // Modal states
  const [isComposeOpen, setIsComposeOpen] = useState(false);
  const [resendNotice, setResendNotice] = useState<ICommunityNotice | null>(null);
  const [isResendConfirmOpen, setIsResendConfirmOpen] = useState(false);

  // Active utility banner dismissal state
  const [utilityNotice, setUtilityNotice] = useState<IActiveUtilityNotice | null>(
    DUMMY_ACTIVE_UTILITY_NOTICE
  );

  // Real API hooks (commented out per AGENTS.md §2.8)
  /*
  const { data: noticesData, isFetching: isFetchingNotices } =
    useGetCommunityNoticesQuery();
  const { data: activeUtilityData } = useGetActiveUtilityNoticeQuery();
  const [dismissUtilityMutation] = useDismissUtilityNoticeMutation();
  const [resendAlertMutation] = useResendPushAlertMutation();

  const handleRealDismiss = async () => {
    if (!utilityNotice) return;
    const res = await tryCatchWrapper(
      dismissUtilityMutation,
      { params: { id: utilityNotice._id } },
      {
        toastLoadingMessage: "Dismissing utility banner...",
        toastSuccessMessage: "Banner dismissed",
      }
    );
    if (res?.success) {
      setUtilityNotice(null);
    }
  };

  const handleRealResend = async () => {
    if (!resendNotice) return;
    const res = await tryCatchWrapper(
      resendAlertMutation,
      { params: { id: resendNotice._id } },
      {
        toastLoadingMessage: "Broadcasting push alert...",
        toastSuccessMessage: `Push alert resent to ${resendNotice.targetDescription}`,
      }
    );
    if (res?.success) {
      setIsResendConfirmOpen(false);
      setResendNotice(null);
    }
  };
  */

  // TODO: wire to useGetCommunityNoticesQuery once the endpoint exists.
  const notices = DUMMY_COMMUNITY_NOTICES;

  const handleDismissBanner = () => {
    setUtilityNotice(null);
  };

  const handleOpenResendConfirm = (notice: ICommunityNotice) => {
    setResendNotice(notice);
    setIsResendConfirmOpen(true);
  };

  const handleConfirmResend = () => {
    setIsResendConfirmOpen(false);
    setResendNotice(null);
  };

  return (
    <div className="space-y-4">
      {/* Active Utility Banner (e.g. JPS Maintenance) */}
      <ActiveUtilityBanner
        notice={utilityNotice}
        onDismiss={handleDismissBanner}
      />

      {/* Action Header */}
      <CommunityNoticesHeader onCompose={() => setIsComposeOpen(true)} />

      {/* Community Notices Feed Cards */}
      <div className="space-y-4">
        {notices.map((notice) => (
          <NoticeCard
            key={notice._id}
            notice={notice}
            onResendAlert={handleOpenResendConfirm}
          />
        ))}
      </div>

      {/* Compose / Dispatch Modal */}
      <ComposeNoticeModal
        open={isComposeOpen}
        onOpenChange={setIsComposeOpen}
      />

      {/* Confirm Resend Push Alert Modal */}
      <ConfirmModal<ICommunityNotice>
        open={isResendConfirmOpen}
        onCancel={() => {
          setIsResendConfirmOpen(false);
          setResendNotice(null);
        }}
        currentRecord={resendNotice || ({} as ICommunityNotice)}
        onConfirm={handleConfirmResend}
        title="Resend Community Push Alert"
        description={`Are you sure you want to re-broadcast "${resendNotice?.headline}" to ${resendNotice?.targetDescription}? Push notifications and SMS alerts will be sent immediately.`}
        confirmText="Resend Alert"
        cancelText="Cancel"
        variant="info"
        iconPreset="approve"
      />
    </div>
  );
};

export default CommunityNoticesView;
