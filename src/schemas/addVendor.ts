import * as z from "zod";
import { emailAddress, phoneNumber, requiredText } from "./common";

export const addVendorSchema = z.object({
  companyName: requiredText("Company name", 120),
  serviceCategory: requiredText("Service category", 80),
  contactPerson: requiredText("Contact person", 100),
  phone: phoneNumber,
  email: emailAddress,
});

export type AddVendorFormValues = z.infer<typeof addVendorSchema>;
