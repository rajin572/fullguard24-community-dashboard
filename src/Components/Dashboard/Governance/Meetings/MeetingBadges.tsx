import Tag from "@/Components/ui/CustomUi/ReuseTag";
import { cn } from "@/lib/utils";
import { MeetingClassification, MeetingStatus } from "@/types";
import { MEETING_CLASSIFICATION_CONFIG } from "./meetingConstants";

const STATUS_STYLES: Record<MeetingStatus, string> = {
  Confirmed: "border-emerald-500/50 bg-emerald-500/10 text-emerald-400",
  Pending: "border-amber-500/50 bg-amber-500/10 text-amber-400",
  Cancelled: "border-rose-500/50 bg-rose-500/10 text-rose-400",
};

export const MeetingClassificationTag: React.FC<{
  classification: MeetingClassification;
}> = ({ classification }) => (
  <Tag className="rounded border border-indigo-500/60 bg-indigo-500/15 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide text-indigo-300">
    {MEETING_CLASSIFICATION_CONFIG[classification].tagLabel}
  </Tag>
);

export const MeetingStatusTag: React.FC<{ status: MeetingStatus }> = ({ status }) => (
  <Tag
    className={cn(
      "rounded border px-2 py-0.5 text-[9px] font-semibold",
      STATUS_STYLES[status]
    )}
  >
    {status}
  </Tag>
);
