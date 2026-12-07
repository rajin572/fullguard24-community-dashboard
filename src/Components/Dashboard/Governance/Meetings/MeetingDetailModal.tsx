import { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/Components/ui/button";
import { Skeleton } from "@/Components/ui/skeleton";
import { apiErrorMessage } from "@/Components/Dashboard/Households/residentDisplay";
import { useGetMeetingDetailsQuery } from "@/redux/features/governance/governanceApi";
import { formatMeetingDay, formatMeetingTimeRange } from "@/utils/governanceDate";
import { cn } from "@/lib/utils";
import GovernanceModal from "../shared/GovernanceModal";
import { INDIGO_BUTTON_CLASS } from "../shared/governanceStyles";
import { MeetingClassificationTag } from "./MeetingBadges";
import { confirmedAttendance, meetingEnd, meetingStart } from "./meetingConstants";

const DetailRow: React.FC<{ label: string; children: ReactNode }> = ({ label, children }) => (
  <div className="flex items-start justify-between gap-4">
    <dt className="shrink-0 text-slate-300">{label}</dt>
    <dd className="min-w-0 text-right font-semibold text-white">{children}</dd>
  </div>
);

const CountTile: React.FC<{ label: string; value: number; className: string }> = ({ label, value, className }) => (
  <div className="rounded-lg border border-white/10 bg-[#0b1324] px-3 py-2 text-center">
    <p className={cn("text-lg font-bold leading-tight", className)}>{value}</p>
    <p className="mt-0.5 text-[10px] uppercase tracking-wide text-slate-400">{label}</p>
  </div>
);

interface MeetingDetailModalProps {
  meetingId: number | null;
  onClose: () => void;
}

const MeetingDetailModal: React.FC<MeetingDetailModalProps> = ({ meetingId, onClose }) => {
  const open = meetingId != null;

  // GET /v1/meetings/:id
  const { data, isFetching, isError, error } = useGetMeetingDetailsQuery(meetingId ?? 0, {
    skip: !open,
    refetchOnMountOrArgChange: true,
  });
  const meeting = data?.data;

  const renderBody = () => {
    if (!meeting && isFetching) {
      return (
        <div className="space-y-3 py-1">
          <Skeleton className="h-5 w-3/4 bg-white/5" />
          <Skeleton className="h-24 w-full rounded-xl bg-white/5" />
          <Skeleton className="h-16 w-full rounded-xl bg-white/5" />
          <Skeleton className="h-24 w-full rounded-xl bg-white/5" />
        </div>
      );
    }
    if (isError || !meeting) {
      return (
        <p className="py-6 text-center text-sm text-red-300">
          {apiErrorMessage(error, "Couldn't load this meeting.")}
        </p>
      );
    }

    const start = meetingStart(meeting);
    return (
      <>
        <div className="space-y-2">
          <MeetingClassificationTag classification={meeting.meeting_classification} />
          <h3 className="text-base font-semibold leading-snug tracking-tight text-white">{meeting.meeting_title}</h3>
        </div>

        <dl className="mt-4 space-y-1.5 rounded-xl border border-white/10 bg-[#080d19] px-4 py-3 text-xs">
          <DetailRow label="Scheduled Date:">
            {formatMeetingDay(start)} ({formatMeetingTimeRange(start, meetingEnd(meeting))})
          </DetailRow>
          <DetailRow label="Location:">{meeting.location}</DetailRow>
          <DetailRow label="Meeting Link:">
            {meeting.meeting_link ? (
              <a
                href={meeting.meeting_link}
                target="_blank"
                rel="noreferrer"
                className="inline-flex max-w-full items-center gap-0.5 break-all font-normal text-blue-400 hover:text-blue-300"
              >
                {meeting.meeting_link}
                <ArrowUpRight className="size-3 shrink-0" />
              </a>
            ) : (
              <span className="font-normal text-slate-500">Not provided</span>
            )}
          </DetailRow>
          <DetailRow label="Confirmed Attendance:">
            <span className="text-emerald-400">{confirmedAttendance(meeting)} Lots</span>
          </DetailRow>
        </dl>

        <h4 className="mt-4 text-xs font-semibold uppercase text-white">RSVP Breakdown:</h4>
        <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
          <CountTile label="In-Person" value={meeting.in_person_count} className="text-white" />
          <CountTile label="Online" value={meeting.online_count} className="text-blue-400" />
          <CountTile label="Proxy" value={meeting.proxy_count} className="text-indigo-300" />
          <CountTile label="Cancelled" value={meeting.cancelled_count} className="text-rose-400" />
        </div>

        <h4 className="mt-4 text-xs font-semibold uppercase text-white">Official Agenda Outline:</h4>
        {meeting.agenda.length === 0 ? (
          <p className="mt-2 text-xs text-slate-400">No agenda items.</p>
        ) : (
          <ol className="mt-2 space-y-1.5">
            {meeting.agenda.map((item, index) => (
              <li
                key={`${index}-${item}`}
                className="flex items-start gap-2 rounded-lg border border-white/15 bg-[#0b1324] px-3 py-2 text-xs text-white"
              >
                <span className="font-bold text-indigo-400">{index + 1}.</span>
                {item}
              </li>
            ))}
          </ol>
        )}
      </>
    );
  };

  return (
    <GovernanceModal
      open={open}
      onOpenChange={(next) => !next && onClose()}
      title="Meeting Details"
      maxWidth="sm:max-w-[560px]"
      footer={
        <Button type="button" onClick={onClose} className={`h-9 px-5 ${INDIGO_BUTTON_CLASS}`}>
          Close
        </Button>
      }
    >
      {renderBody()}
    </GovernanceModal>
  );
};

export default MeetingDetailModal;
