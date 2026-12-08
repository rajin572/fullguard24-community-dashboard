import { Clock, Pencil, Trash2 } from "lucide-react";
import { IMeeting } from "@/types";
import { formatMeetingDay, formatMeetingTimeRange } from "@/utils/governanceDate";
import { MeetingClassificationTag } from "./MeetingBadges";
import MeetingLogistics from "./MeetingLogistics";
import { meetingEnd, meetingStart } from "./meetingConstants";
import { useCanManage } from "@/hooks/usePermissions";

const AGENDA_PREVIEW_COUNT = 3;

const iconButtonClassName =
  "grid size-7 shrink-0 cursor-pointer place-items-center rounded-md text-slate-400 transition-colors hover:bg-white/5";

interface MeetingCardProps {
  meeting: IMeeting;
  onViewDetails: (meeting: IMeeting) => void;
  onEdit: (meeting: IMeeting) => void;
  onDelete: (meeting: IMeeting) => void;
}

const MeetingCard: React.FC<MeetingCardProps> = ({ meeting, onViewDetails, onEdit, onDelete }) => {
  const canManage = useCanManage();
  const start = meetingStart(meeting);

  return (
    <article className="flex flex-col rounded-2xl border border-white/10 bg-[#0c1322] p-5 shadow-sm">
      <header className="flex items-center justify-between gap-3">
        <MeetingClassificationTag classification={meeting.meeting_classification} />
        <div className="-mr-1.5 flex items-center">
          {canManage && (
            <button
              type="button"
              aria-label="Edit meeting"
              onClick={() => onEdit(meeting)}
              className={`${iconButtonClassName} hover:text-white`}
            >
              <Pencil className="size-3.5" />
            </button>
          )}
          {canManage && (
            <button
              type="button"
              aria-label="Delete meeting"
              onClick={() => onDelete(meeting)}
              className={`${iconButtonClassName} hover:text-red-400`}
            >
              <Trash2 className="size-3.5" />
            </button>
          )}
        </div>
      </header>

      <h3 className="mt-3 line-clamp-2 text-base font-bold tracking-tight text-white" title={meeting.meeting_title}>
        {meeting.meeting_title}
      </h3>
      <p className="mt-1 flex items-center gap-1.5 text-[11px] text-slate-400">
        <Clock className="size-3 shrink-0" />
        {formatMeetingDay(start)} · {formatMeetingTimeRange(start, meetingEnd(meeting))}
      </p>

      <div className="mt-4">
        <MeetingLogistics meeting={meeting} />
      </div>

      <section className="mt-4 flex-1">
        <h4 className="text-xs font-semibold uppercase text-slate-300">Meeting Agenda:</h4>
        <ul className="mt-1.5 list-disc space-y-0.5 pl-4 text-[11px] text-slate-200 marker:text-slate-400">
          {meeting.agenda.slice(0, AGENDA_PREVIEW_COUNT).map((item, index) => (
            <li key={`${index}-${item}`}>{item}</li>
          ))}
        </ul>
        {meeting.agenda.length > AGENDA_PREVIEW_COUNT && (
          <p className="mt-1 text-[11px] text-slate-400">
            +{meeting.agenda.length - AGENDA_PREVIEW_COUNT} more
          </p>
        )}
      </section>

      <footer className="mt-4 border-t border-white/10 pt-3">
        <button
          type="button"
          onClick={() => onViewDetails(meeting)}
          className="cursor-pointer text-xs font-semibold text-blue-400 transition-colors hover:text-blue-300"
        >
          View Details &amp; Motions →
        </button>
      </footer>
    </article>
  );
};

export default MeetingCard;
