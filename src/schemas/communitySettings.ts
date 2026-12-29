import * as z from "zod";
import { emailAddress, phoneNumber, requiredText } from "./common";

/** The editable fields of POST /v1/communities/:id. */
export const communitySettingsSchema = z.object({
  adminFirstName: requiredText("First name", 50),
  adminLastName: requiredText("Last name", 50),
  adminPhone: phoneNumber,
  communityName: requiredText("Community name", 150),
  legalEntityName: requiredText("Legal entity name", 150),
  classificationType: requiredText("Classification type", 150),
  parish: requiredText("Parish", 80),
  city: requiredText("City", 80),
  streetAddress: requiredText("Street address", 255),
  officialEmail: emailAddress,
  officePhone: phoneNumber,
  phases: z
    .array(z.object({ value: requiredText("Phase", 40) }))
    .min(1, "Add at least one phase")
    .refine(
      (list) => new Set(list.map((item) => item.value.trim().toLowerCase())).size === list.length,
      "Each phase must be unique"
    ),
});

export type CommunitySettingsFormValues = z.infer<typeof communitySettingsSchema>;
