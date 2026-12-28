import * as z from "zod";
import type { FileWithPreview } from "@/Components/ui/CustomUi/ReuseForm/FileUpload";
import { requiredDate, requiredText, requiredTime } from "./common";

export const composeNoticeSchema = z
  .object({
    noticeType: requiredText("Notice type", 100),
    title: requiredText("Notice title", 255),
    description: requiredText("Description", 5000),
    affectedDate: requiredDate("Affected date"),
    startTime: requiredTime("Start time"),
    endTime: requiredTime("End time"),
    location: requiredText("Location", 255),
    reason: requiredText("Reason", 2000),
    isImportant: z.boolean(),
    /** Options come from the community's phases (GET /v1/auth/me). */
    targetPhases: z.array(z.string()).min(1, "Select at least one target phase"),
    /** Optional; on edit the current file stays unless a new one is attached. */
    attachment: z.array(z.custom<FileWithPreview>()).max(1, "Attach one file"),
  })
  .refine(
    (values) =>
      values.endTime.getHours() * 60 + values.endTime.getMinutes() >
      values.startTime.getHours() * 60 + values.startTime.getMinutes(),
    { message: "End time must be after the start time", path: ["endTime"] }
  );

export type ComposeNoticeFormValues = z.infer<typeof composeNoticeSchema>;
