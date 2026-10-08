import * as z from "zod";
import { dateNotInPast, requiredText, requiredTime } from "./common";

export const MEETING_CLASSIFICATIONS = ["AGM", "TOWN_HALL", "EXECUTIVE", "SPECIAL"] as const;

export const scheduleMeetingSchema = z
  .object({
    title: requiredText("Meeting title", 150),
    classification: z.enum(MEETING_CLASSIFICATIONS, {
      error: "Select a meeting classification",
    }),
    date: dateNotInPast("Meeting date"),
    startTime: requiredTime("Start time"),
    endTime: requiredTime("End time"),
    venue: requiredText("Location", 150),
    agenda: requiredText("Agenda items", 2000),
  })
  .refine((values) => values.endTime.getTime() > values.startTime.getTime(), {
    message: "End time must be after the start time",
    path: ["endTime"],
  });

export type ScheduleMeetingFormValues = z.infer<typeof scheduleMeetingSchema>;
