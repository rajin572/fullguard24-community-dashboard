import { MeetingClassification } from "@/types";
import { ScheduleMeetingFormValues } from "@/schemas/scheduleMeeting";

export const MEETING_CLASSIFICATION_CONFIG: Record<
  MeetingClassification,
  { label: string; tagLabel: string }
> = {
  AGM: { label: "AGM", tagLabel: "AGM" },
  TOWN_HALL: { label: "Town Hall", tagLabel: "TOWN HALL" },
  EXECUTIVE: { label: "Executive Committee", tagLabel: "EXECUTIVE" },
  SPECIAL: { label: "Special General Meeting", tagLabel: "SPECIAL GM" },
};

export const MEETING_CLASSIFICATION_OPTIONS = (
  Object.keys(MEETING_CLASSIFICATION_CONFIG) as MeetingClassification[]
).map((value) => ({ value, label: MEETING_CLASSIFICATION_CONFIG[value].label }));

export const SCHEDULE_MEETING_DEFAULT_VALUES: ScheduleMeetingFormValues = {
  title: "",
  classification: "TOWN_HALL",
  date: new Date(2026, 9, 18),
  startTime: new Date(2026, 9, 18, 18, 30),
  endTime: new Date(2026, 9, 18, 20, 30),
  venue: "Community Clubhouse & Zoom Livestream",
  agenda: [
    "1. Call to Order & Quorum Check",
    "2. Review of Q3 Financial Report",
    "3. Solar Streetlighting Proposal",
    "4. Resident Q&A Session",
  ].join("\n"),
};
