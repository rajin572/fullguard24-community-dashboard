import { Clock } from "lucide-react";
import { IMeeting } from "@/types";
import { formatMeetingDay, formatMeetingTimeRange } from "@/utils/governanceDate";
import { MeetingClassificationTag, MeetingStatusTag } from "./MeetingBadges";
import MeetingLogistics from "./MeetingLogistics";

const AGENDA_PREVIEW_COUNT = 3;

interface MeetingCardProps {
  meeting: IMeeting;
  onViewDetails: (meeting: IMeeting) => void;
}

const MeetingCard: React.FC<MeetingCardProps> = ({ meeting, onViewDetails }) => (
  <article className="flex flex-col rounded-2xl border border-white/10 bg-[#0c1322] p-5 shadow-sm">
    <header className="flex items-center justify-between">
      <MeetingClassificationTag classification={meeting.classification} />
      <MeetingStatusTag status={meeting.status} />
    </header>

    <h3 className="mt-3 text-base font-bold tracking-tight text-white">{meeting.title}</h3>
    <p className="mt-1 flex items-center gap-1.5 text-[11px] text-slate-400">
      <Clock className="size-3 shrink-0" />
      {formatMeetingDay(meeting.startsAt)} ·{" "}
      {formatMeetingTimeRange(meeting.startsAt, meeting.endsAt)}
    </p>

    <div className="mt-4">
      <MeetingLogistics meeting={meeting} />
    </div>

    <section className="mt-4">
      <h4 className="text-xs font-semibold uppercase text-slate-300">Meeting Agenda:</h4>
      <ul className="mt-1.5 list-disc space-y-0.5 pl-4 text-[11px] text-slate-200 marker:text-slate-400">
        {meeting.agenda.slice(0, AGENDA_PREVIEW_COUNT).map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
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

export default MeetingCard;
