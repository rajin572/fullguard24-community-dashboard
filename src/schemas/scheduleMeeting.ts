import * as z from "zod";
import { dateNotInPast, requiredDate, requiredText, requiredTime } from "./common";

/**
 * Placeholder options: the backend stores `meeting_classification` as free text,
 * and the real list is still to come from the client (see completed-pages/client-pending-items.md).
 */
export const MEETING_CLASSIFICATIONS = [
  "AGM",
  "Town Hall",
  "Executive Committee",
  "Special General Meeting",
] as const;

const minutesOfDay = (time: Date) => time.getHours() * 60 + time.getMinutes();

/** New meetings can't be dated in the past; an existing one can keep its date when edited. */
export const buildScheduleMeetingSchema = ({ allowPastDate = false } = {}) =>
  z
    .object({
      title: requiredText("Meeting title", 500),
      classification: requiredText("Meeting classification", 100),
      date: allowPastDate ? requiredDate("Meeting date") : dateNotInPast("Meeting date"),
      startTime: requiredTime("Start time"),
      endTime: requiredTime("End time"),
      venue: requiredText("Location", 255),
      meetingLink: z
        .string()
        .trim()
        .max(500, "Meeting link must be 500 characters or fewer")
        .refine((value) => value === "" || /^https?:\/\/\S+$/i.test(value), "Enter a valid link (https://...)"),
      agenda: requiredText("Agenda items", 5000),
    })
    .refine((values) => minutesOfDay(values.endTime) > minutesOfDay(values.startTime), {
      message: "End time must be after the start time",
      path: ["endTime"],
    });

export type ScheduleMeetingFormValues = z.infer<ReturnType<typeof buildScheduleMeetingSchema>>;
