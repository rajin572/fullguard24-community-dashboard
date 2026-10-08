import { IMeeting } from "@/types";
import { Button } from "@/Components/ui/button";
import { formatMeetingDay, formatMeetingTimeRange } from "@/utils/governanceDate";
import GovernanceModal from "../shared/GovernanceModal";
import { INDIGO_BUTTON_CLASS } from "../shared/governanceStyles";
import { MEETING_CLASSIFICATION_CONFIG } from "./meetingConstants";

interface DetailRowProps {
  label: string;
  value: string;
  valueClassName?: string;
}

const DetailRow: React.FC<DetailRowProps> = ({ label, value, valueClassName }) => (
  <div className="flex items-center justify-between gap-4">
    <dt className="text-slate-300">{label}</dt>
    <dd className={valueClassName ?? "text-right font-semibold text-white"}>{value}</dd>
  </div>
);

interface MeetingDetailModalProps {
  meeting: IMeeting | null;
  onClose: () => void;
}

const MeetingDetailModal: React.FC<MeetingDetailModalProps> = ({ meeting, onClose }) => {
  if (!meeting) return null;

  const confirmedLots = meeting.rsvpInPerson + meeting.rsvpOnline;

  return (
    <GovernanceModal
      open
      onOpenChange={(next) => !next && onClose()}
      title={meeting.title}
      footer={
        <Button
          type="button"
          onClick={onClose}
          className={`h-9 px-5 ${INDIGO_BUTTON_CLASS}`}
        >
          Close
        </Button>
      }
    >
      <dl className="space-y-1.5 rounded-xl border border-white/10 bg-[#080d19] px-4 py-3 text-xs">
        <DetailRow
          label="Classification:"
          value={MEETING_CLASSIFICATION_CONFIG[meeting.classification].label}
        />
        <DetailRow
          label="Scheduled Date:"
          value={`${formatMeetingDay(meeting.startsAt)} (${formatMeetingTimeRange(
            meeting.startsAt,
            meeting.endsAt
          )})`}
        />
        <DetailRow label="Location:" value={meeting.venue} />
        <DetailRow
          label="Confirmed Attendance:"
          value={`${confirmedLots} Lots`}
          valueClassName="text-right font-semibold text-emerald-400"
        />
      </dl>

      <h4 className="mt-4 text-xs font-semibold uppercase text-white">
        Official Agenda Outline:
      </h4>
      <ol className="mt-2 space-y-1.5">
        {meeting.agenda.map((item, index) => (
          <li
            key={item}
            className="flex items-center gap-2 rounded-lg border border-white/15 bg-[#0b1324] px-3 py-2 text-xs text-white"
          >
            <span className="font-bold text-indigo-400">{index + 1}.</span>
            {item}
          </li>
        ))}
      </ol>
    </GovernanceModal>
  );
};

export default MeetingDetailModal;
