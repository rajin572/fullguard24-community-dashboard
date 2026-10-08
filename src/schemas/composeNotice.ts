import * as z from "zod";

export const composeNoticeSchema = z.object({
  headline: z.string().trim().min(1, "Notice headline is required"),
  priority: z.string().min(1, "Priority level is required"),
  senderRole: z.string().trim().min(1, "Sender role is required"),
  content: z.string().trim().min(1, "Notice content is required"),
  targetPhases: z.array(z.string()).min(1, "Select at least one target phase"),
});

export type ComposeNoticeFormValues = z.infer<typeof composeNoticeSchema>;
