import * as z from "zod";
import { dateNotInPast, requiredText } from "./common";

export const blockTimeSlotSchema = z.object({
  blockedDate: dateNotInPast("Date to block"),
  slotLabel: requiredText("Time slot", 120),
  reason: requiredText("Reason", 300),
});

export type BlockTimeSlotFormValues = z.infer<typeof blockTimeSlotSchema>;
