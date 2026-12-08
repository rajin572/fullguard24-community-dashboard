import * as z from "zod";
import { emailAddress, phoneNumber, requiredText } from "./common";
import { PASSWORD_MAX_LENGTH, PASSWORD_MIN_LENGTH } from "./changePassword";

export const createCommunityUserSchema = z.object({
  firstName: requiredText("First name", 100),
  lastName: requiredText("Last name", 100),
  email: emailAddress,
  phone: phoneNumber,
  roleId: z.string().min(1, "Select a role"),
  password: z
    .string()
    .min(1, "Password is required")
    .min(PASSWORD_MIN_LENGTH, `Password must be at least ${PASSWORD_MIN_LENGTH} characters`)
    .max(PASSWORD_MAX_LENGTH, `Password must be ${PASSWORD_MAX_LENGTH} characters or fewer`),
});

export type CreateCommunityUserFormValues = z.infer<typeof createCommunityUserSchema>;
