import dayjs from "dayjs";
import { ICommunityNotice } from "@/types";
import { ComposeNoticeFormValues, TARGET_PHASES } from "@/schemas/composeNotice";

export const PHASE_FILTER_OPTIONS = TARGET_PHASES.map((phase) => ({ value: phase, label: phase }));

export const COMPOSE_NOTICE_DEFAULT_VALUES: Partial<ComposeNoticeFormValues> = {
  noticeType: "",
  title: "",
  description: "",
  location: "",
  reason: "",
  isImportant: false,
  targetPhases: [],
  attachment: [],
};

/** "09:10:00" → a Date carrying that time of day (for the time picker). */
const timeToDate = (time: string) => dayjs(`2000-01-01T${time}`).toDate();

const isTargetPhase = (phase: string): phase is ComposeNoticeFormValues["targetPhases"][number] =>
  (TARGET_PHASES as readonly string[]).includes(phase);

export const noticeToFormValues = (notice: ICommunityNotice): ComposeNoticeFormValues => ({
  noticeType: notice.notice_type,
  title: notice.notice_title,
  description: notice.description,
  affectedDate: dayjs(notice.affected_date).toDate(),
  startTime: timeToDate(notice.affected_start_time),
  endTime: timeToDate(notice.affected_end_time),
  location: notice.location,
  reason: notice.reason,
  isImportant: notice.is_important,
  targetPhases: notice.target_phases.filter(isTargetPhase),
  attachment: [],
});

/** Form-data body shared by POST /v1/notices and the _method=PUT update. */
export const buildNoticeFormData = (values: ComposeNoticeFormValues, communityId: number) => {
  const formData = new FormData();
  formData.append("community_id", String(communityId));
  formData.append("notice_type", values.noticeType.trim());
  formData.append("notice_title", values.title.trim());
  formData.append("description", values.description.trim());
  formData.append("affected_date", dayjs(values.affectedDate).format("YYYY-MM-DD"));
  formData.append("affected_start_time", dayjs(values.startTime).format("HH:mm"));
  formData.append("affected_end_time", dayjs(values.endTime).format("HH:mm"));
  formData.append("location", values.location.trim());
  formData.append("reason", values.reason.trim());
  formData.append("is_important", values.isImportant ? "1" : "0");
  values.targetPhases.forEach((phase) => formData.append("target_phases[]", phase));
  if (values.attachment[0]) formData.append("attachment", values.attachment[0].file);
  return formData;
};

export const formatNoticeDate = (date: string) => dayjs(date).format("MMM D, YYYY");

export const formatNoticeTimeRange = (start: string, end: string) =>
  `${dayjs(`2000-01-01T${start}`).format("h:mm A")} – ${dayjs(`2000-01-01T${end}`).format("h:mm A")}`;
