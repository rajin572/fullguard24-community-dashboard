import { useState } from "react";
import ConfirmModal from "@/Components/ui/CustomUi/Modal/ConfirmModal";
import { ICommunityNotice } from "@/types";
import {
  DUMMY_ACTIVE_UTILITY_NOTICE,
  DUMMY_COMMUNITY_NOTICES,
} from "../governanceDummyData";
import ActiveUtilityBanner from "./ActiveUtilityBanner";
import CommunityNoticesHeader from "./CommunityNoticesHeader";
import NoticeList from "./NoticeList";
import ComposeNoticeModal from "./ComposeNoticeModal";
// import {
//   useGetCommunityNoticesQuery,
//   useGetActiveUtilityNoticeQuery,
//   useDismissUtilityNoticeMutation,
//   useResendPushAlertMutation,
// } from "@/redux/features/governance/governanceApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

const CommunityNoticesView: React.FC = () => {
  const [isComposeOpen, setIsComposeOpen] = useState(false);
  const [resendNotice, setResendNotice] = useState<ICommunityNotice | null>(null);

  // TODO: wire to useGetCommunityNoticesQuery / useGetActiveUtilityNoticeQuery once the endpoints exist.
  // const { data: noticesData, isFetching } = useGetCommunityNoticesQuery(undefined, {
  //   refetchOnMountOrArgChange: true,
  // });
  // const { data: utilityData } = useGetActiveUtilityNoticeQuery();
  // const notices = noticesData?.data?.data ?? [];
  // const utilityNotice = utilityData?.data ?? null;
  const isFetching = false;
  const notices = DUMMY_COMMUNITY_NOTICES;
  const utilityNotice = DUMMY_ACTIVE_UTILITY_NOTICE;

  // TODO: wire to useDismissUtilityNoticeMutation once the endpoint exists.
  // const [dismissUtilityNotice] = useDismissUtilityNoticeMutation();
  //
  // const handleDismissBanner = async () => {
  //   if (!utilityNotice) return;
  //   await tryCatchWrapper(
  //     dismissUtilityNotice,
  //     { params: { id: utilityNotice._id } },
  //     {
  //       toastLoadingMessage: "Dismissing banner...",
  //       toastSuccessMessage: "Banner dismissed",
  //     }
  //   );
  // };
  const handleDismissBanner = () => {};

  // TODO: wire to useResendPushAlertMutation once the endpoint exists.
  // const [resendPushAlert] = useResendPushAlertMutation();
  //
  // const handleConfirmResend = async (notice: ICommunityNotice) => {
  //   const res = await tryCatchWrapper(
  //     resendPushAlert,
  //     { params: { id: notice._id } },
  //     {
  //       toastLoadingMessage: "Broadcasting push alert...",
  //       toastSuccessMessage: `Push alert resent to ${notice.targetDescription}`,
  //     }
  //   );
  //   if (res?.success) {
  //     setResendNotice(null);
  //   }
  // };
  const handleConfirmResend = () => setResendNotice(null);

  return (
    <div className="space-y-4">
      <ActiveUtilityBanner notice={utilityNotice} onDismiss={handleDismissBanner} />

      <CommunityNoticesHeader onCompose={() => setIsComposeOpen(true)} />

      <NoticeList
        notices={notices}
        isFetching={isFetching}
        onResendAlert={setResendNotice}
      />

      <ComposeNoticeModal open={isComposeOpen} onOpenChange={setIsComposeOpen} />

      <ConfirmModal<ICommunityNotice>
        open={resendNotice !== null}
        onCancel={() => setResendNotice(null)}
        currentRecord={resendNotice}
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
