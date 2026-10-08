import { ArrowUpRight } from "lucide-react";
import { IMeeting } from "@/types";

interface MeetingLogisticsProps {
  meeting: IMeeting;
}

const MeetingLogistics: React.FC<MeetingLogisticsProps> = ({ meeting }) => (
  <dl className="space-y-1.5 rounded-xl border border-white/10 bg-[#080d19] px-3.5 py-2.5 text-xs">
    <div className="flex items-center justify-between gap-4">
      <dt className="text-slate-300">Venue:</dt>
      <dd className="text-right font-semibold text-white">{meeting.venue}</dd>
    </div>
    <div className="flex items-center justify-between gap-4">
      <dt className="text-slate-300">Broadcast:</dt>
      <dd className="text-right">
        <a
          href={meeting.broadcastUrl || undefined}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-0.5 text-blue-400 hover:text-blue-300"
        >
          {meeting.broadcastLabel}
          <ArrowUpRight className="size-3" />
        </a>
      </dd>
    </div>
    <div className="flex items-center justify-between gap-4">
      <dt className="text-slate-300">RSVP Attendance:</dt>
      <dd className="text-right text-blue-400">
        {meeting.rsvpInPerson} In-Person · {meeting.rsvpOnline} Online
      </dd>
    </div>
  </dl>
);

export default MeetingLogistics;
