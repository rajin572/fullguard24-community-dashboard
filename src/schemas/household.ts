import * as z from "zod";
import {
  emailAddress,
  lotNumber,
  optionalIsoDate,
  optionalPhoneNumber,
  phoneNumber,
  requiredText,
} from "./common";

export const householdSchema = z.object({
  lotNumber,
  phase: requiredText("Phase", 40),
  fullName: requiredText("Full name", 100),
  streetAddress: requiredText("Street address", 150),
  tenure: z.enum(["HOMEOWNER", "TENANT"], { error: "Select a tenure type" }),
  phone: phoneNumber,
  email: emailAddress,
  emergencyContact: optionalPhoneNumber,
  moveInDate: optionalIsoDate("Move-in date"),
});

export type HouseholdFormValues = z.infer<typeof householdSchema>;
