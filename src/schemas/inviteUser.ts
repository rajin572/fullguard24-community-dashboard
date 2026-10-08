import * as z from "zod";
import { emailAddress, phoneNumber, requiredText } from "./common";

export const SETTINGS_USER_ROLES = [
  "president",
  "vice_president",
  "secretary",
  "treasurer",
  "property_manager",
  "admin_staff",
  "super_admin",
] as const;

export const inviteUserSchema = z.object({
  fullName: requiredText("Full legal name", 100),
  email: emailAddress,
  role: z.enum(SETTINGS_USER_ROLES, { error: "Select a community role" }),
  phone: phoneNumber,
});

export type InviteUserFormValues = z.infer<typeof inviteUserSchema>;
