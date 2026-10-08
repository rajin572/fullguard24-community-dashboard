import { ComposeNoticeFormValues } from "@/schemas/composeNotice";

export {
  NOTICE_PRIORITIES as NOTICE_PRIORITY_OPTIONS,
  TARGET_PHASES as TARGET_PHASE_OPTIONS,
} from "@/schemas/composeNotice";

export const COMPOSE_NOTICE_DEFAULT_VALUES: ComposeNoticeFormValues = {
  headline: "",
  priority: "Urgent / Important",
  senderRole: "SUPER ADMIN Office",
  content: "",
  targetPhases: ["Phase 2"],
};
