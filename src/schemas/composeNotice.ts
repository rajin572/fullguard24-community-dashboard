import * as z from "zod";
import { requiredText } from "./common";

export const NOTICE_PRIORITIES = [
  "Urgent / Important",
  "Operations",
  "Security",
  "General Announcement",
  "Maintenance",
] as const;

export const TARGET_PHASES = ["Phase 1", "Phase 2", "Phase 3"] as const;

export const composeNoticeSchema = z.object({
  headline: requiredText("Notice headline", 150),
  priority: z.enum(NOTICE_PRIORITIES, { error: "Select a priority level" }),
  senderRole: requiredText("Sender role", 80),
  content: requiredText("Notice content", 2000),
  targetPhases: z.array(z.enum(TARGET_PHASES)).min(1, "Select at least one target phase"),
});

export type ComposeNoticeFormValues = z.infer<typeof composeNoticeSchema>;
