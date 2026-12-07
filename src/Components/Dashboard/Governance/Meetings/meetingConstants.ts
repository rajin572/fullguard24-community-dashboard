import dayjs from "dayjs";
import { IMeeting } from "@/types";
import { MEETING_CLASSIFICATIONS, ScheduleMeetingFormValues } from "@/schemas/scheduleMeeting";

export const SCHEDULE_MEETING_DEFAULT_VALUES: Partial<ScheduleMeetingFormValues> = {
  title: "",
  classification: MEETING_CLASSIFICATIONS[0],
  venue: "",
  meetingLink: "",
  agenda: "",
};

/** Select options, plus the meeting's own value when it isn't one of the known ones. */
export const meetingClassificationOptions = (current?: string): string[] =>
  current && !(MEETING_CLASSIFICATIONS as readonly string[]).includes(current)
    ? [...MEETING_CLASSIFICATIONS, current]
    : [...MEETING_CLASSIFICATIONS];

/** "09:10:00" on the meeting date → Date */
const toDateTime = (date: string, time: string) => dayjs(`${date}T${time}`).toDate();

export const meetingStart = (meeting: IMeeting) => toDateTime(meeting.meeting_date, meeting.meeting_start);
export const meetingEnd = (meeting: IMeeting) => toDateTime(meeting.meeting_date, meeting.meeting_end);

/** Lots that will attend in person, online or by proxy. */
export const confirmedAttendance = (meeting: IMeeting) =>
  meeting.in_person_count + meeting.online_count + meeting.proxy_count;

/** "1. Call to Order" → "Call to Order" (the list adds its own numbers). */
const stripNumbering = (line: string) => line.replace(/^\s*\d+[.)]\s*/, "").trim();

export const meetingToFormValues = (meeting: IMeeting): ScheduleMeetingFormValues => ({
  title: meeting.meeting_title,
  classification: meeting.meeting_classification,
  date: dayjs(meeting.meeting_date).toDate(),
  startTime: meetingStart(meeting),
  endTime: meetingEnd(meeting),
  venue: meeting.location,
  meetingLink: meeting.meeting_link ?? "",
  agenda: meeting.agenda.join("\n"),
});

/** Form-data body shared by POST /v1/meetings and the _method=PUT update. */
export const buildMeetingFormData = (values: ScheduleMeetingFormValues, communityId: number) => {
  const formData = new FormData();
  formData.append("community_id", String(communityId));
  formData.append("meeting_title", values.title.trim());
  formData.append("meeting_classification", values.classification.trim());
  formData.append("location", values.venue.trim());
  formData.append("meeting_link", values.meetingLink.trim());
  formData.append("meeting_date", dayjs(values.date).format("YYYY-MM-DD"));
  formData.append("meeting_start", dayjs(values.startTime).format("HH:mm"));
  formData.append("meeting_end", dayjs(values.endTime).format("HH:mm"));
  values.agenda
    .split("\n")
    .map(stripNumbering)
    .filter(Boolean)
    .forEach((item) => formData.append("agenda[]", item));
  return formData;
};
