import * as z from "zod";
import { emailAddress, lotNumber, phoneNumber, requiredText } from "./common";

export const lotFormSchema = z.object({
  lotNumber,
  phase: requiredText("Phase", 40),
  streetAddress: requiredText("Street address", 150),
  primaryResident: requiredText("Primary resident", 100),
  email: emailAddress,
  phone: phoneNumber,
  occupancyRole: requiredText("Occupancy role", 80),
});

export type LotFormValues = z.infer<typeof lotFormSchema>;
