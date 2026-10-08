import * as z from "zod";
import { requiredText } from "./common";

export const rejectApplicationSchema = z.object({
  reason: requiredText("Reason for rejection", 500),
});

export type RejectApplicationFormValues = z.infer<typeof rejectApplicationSchema>;
