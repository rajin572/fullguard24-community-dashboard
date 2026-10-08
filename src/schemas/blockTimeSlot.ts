import * as z from "zod";
import { isoDateNotInPast, requiredText } from "./common";

export const blockTimeSlotSchema = z.object({
  dateToBlock: isoDateNotInPast("Date to block"),
  timeSlot: requiredText("Time slot", 80),
  reason: requiredText("Reason", 300),
});

export type BlockTimeSlotFormValues = z.infer<typeof blockTimeSlotSchema>;
