import * as z from "zod";

export const scheduleMeetingSchema = z
  .object({
    title: z.string().trim().min(1, "Meeting title is required"),
    classification: z.string().min(1, "Meeting classification is required"),
    date: z.date({ error: "Meeting date is required" }),
    startTime: z.date({ error: "Start time is required" }),
    endTime: z.date({ error: "End time is required" }),
    venue: z.string().trim().min(1, "Location is required"),
    agenda: z.string().trim().min(1, "At least one agenda item is required"),
  })
  .refine((values) => values.endTime.getTime() > values.startTime.getTime(), {
    message: "End time must be after the start time",
    path: ["endTime"],
  });

export type ScheduleMeetingFormValues = z.infer<typeof scheduleMeetingSchema>;
