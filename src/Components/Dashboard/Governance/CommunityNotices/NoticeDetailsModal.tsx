import { ReactNode } from "react";
import { Skeleton } from "@/Components/ui/skeleton";
import { apiErrorMessage } from "@/Components/Dashboard/Households/residentDisplay";
import { useGetNoticeDetailsQuery } from "@/redux/features/governance/governanceApi";
import GovernanceModal from "../shared/GovernanceModal";
import { ModalCancelButton } from "../shared/ModalButtons";
import AttachmentPreviewLink from "../shared/AttachmentPreviewLink";
import { formatNoticeDate, formatNoticeTimeRange } from "./noticeConstants";
import NoticeImportantTag from "./NoticeImportantTag";

const DetailRow: React.FC<{ label: string; children: ReactNode }> = ({ label, children }) => (
  <div className="grid grid-cols-[110px_1fr] gap-3 text-xs">
    <dt className="text-slate-400">{label}</dt>
    <dd className="text-white">{children}</dd>
  </div>
);

interface NoticeDetailsModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  noticeId: number | null;
}

const NoticeDetailsModal: React.FC<NoticeDetailsModalProps> = ({ open, onOpenChange, noticeId }) => {
  // GET /v1/notices/:id
  const { data, isFetching, isError, error } = useGetNoticeDetailsQuery(noticeId ?? 0, {
    skip: !open || noticeId == null,
    refetchOnMountOrArgChange: true,
  });
  const notice = data?.data;

  const renderBody = () => {
    if (!notice && isFetching) {
      return (
        <div className="space-y-3 py-1">
          <Skeleton className="h-5 w-2/3 bg-white/5" />
          <Skeleton className="h-16 w-full rounded-lg bg-white/5" />
          <Skeleton className="h-28 w-full rounded-lg bg-white/5" />
        </div>
      );
    }
    if (isError || !notice) {
      return (
        <p className="py-6 text-center text-sm text-red-300">
          {apiErrorMessage(error, "Couldn't load this notice.")}
        </p>
      );
    }
    return (
      <div className="space-y-4">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            {notice.is_important && <NoticeImportantTag />}
            <span className="text-xs text-slate-400">• {notice.notice_type}</span>
          </div>
          <h3 className="text-base font-semibold leading-snug tracking-tight text-white">{notice.notice_title}</h3>
          <p className="text-[11px] text-slate-400">Published {formatNoticeDate(notice.created_at)}</p>
        </div>

        <p className="whitespace-pre-line text-xs leading-relaxed text-slate-200">{notice.description}</p>

        <dl className="space-y-2.5 rounded-xl border border-white/10 bg-[#0b1324] p-4">
          <DetailRow label="Affected Date">{formatNoticeDate(notice.affected_date)}</DetailRow>
          <DetailRow label="Affected Time">
            {formatNoticeTimeRange(notice.affected_start_time, notice.affected_end_time)}
          </DetailRow>
          <DetailRow label="Location">{notice.location}</DetailRow>
          <DetailRow label="Target Phases">
            <span className="text-blue-400">{notice.target_phases.join(", ")}</span>
          </DetailRow>
          <DetailRow label="Reason">
            <span className="whitespace-pre-line">{notice.reason}</span>
          </DetailRow>
        </dl>

        {notice.attachment && <AttachmentPreviewLink url={notice.attachment} title="Notice Attachment" />}
      </div>
    );
  };

  return (
    <GovernanceModal
      open={open}
      onOpenChange={onOpenChange}
      title="Notice Details"
      maxWidth="sm:max-w-[560px]"
      footer={<ModalCancelButton onClick={() => onOpenChange(false)}>Close</ModalCancelButton>}
    >
      {renderBody()}
    </GovernanceModal>
  );
};

export default NoticeDetailsModal;
