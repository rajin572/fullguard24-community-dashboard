import { ArrowUpRight } from "lucide-react";
import { IMeeting } from "@/types";

interface MeetingLogisticsProps {
  meeting: IMeeting;
}

const Row: React.FC<{ label: string; children: React.ReactNode }> = ({ label, children }) => (
  <div className="flex items-start justify-between gap-4">
    <dt className="shrink-0 text-slate-300">{label}</dt>
    <dd className="min-w-0 text-right">{children}</dd>
  </div>
);

const MeetingLogistics: React.FC<MeetingLogisticsProps> = ({ meeting }) => (
  <dl className="space-y-1.5 rounded-xl border border-white/10 bg-[#080d19] px-3.5 py-2.5 text-xs">
    <Row label="Venue:">
      <span className="font-semibold text-white">{meeting.location}</span>
    </Row>
    <Row label="Meeting Link:">
      {meeting.meeting_link ? (
        <a
          href={meeting.meeting_link}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-0.5 text-blue-400 hover:text-blue-300"
        >
          Join Online
          <ArrowUpRight className="size-3" />
        </a>
      ) : (
        <span className="text-slate-500">Not provided</span>
      )}
    </Row>
    <Row label="RSVP Attendance:">
      <span className="text-blue-400">
        {meeting.in_person_count} In-Person · {meeting.online_count} Online · {meeting.proxy_count} Proxy
      </span>
    </Row>
    <Row label="Cancelled RSVPs:">
      <span className={meeting.cancelled_count > 0 ? "text-rose-400" : "text-slate-400"}>
        {meeting.cancelled_count}
      </span>
    </Row>
  </dl>
);

export default MeetingLogistics;
