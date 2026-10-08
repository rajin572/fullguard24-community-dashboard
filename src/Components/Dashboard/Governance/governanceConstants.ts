import { ComposeNoticeFormValues } from "@/schemas/composeNotice";

export const NOTICE_PRIORITY_OPTIONS = [
  "Urgent / Important",
  "Operations",
  "Security",
  "General Announcement",
  "Maintenance",
] as const;

export const TARGET_PHASE_OPTIONS = ["Phase 1", "Phase 2", "Phase 3"] as const;

export const COMPOSE_NOTICE_DEFAULT_VALUES: ComposeNoticeFormValues = {
  headline: "",
  priority: "Urgent / Important",
  senderRole: "SUPER ADMIN Office",
  content: "",
  targetPhases: ["Phase 2"],
};
