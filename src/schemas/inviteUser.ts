import * as z from "zod";

export const inviteUserSchema = z.object({
  fullName: z.string().trim().min(1, "Full legal name is required"),
  email: z.string().trim().min(1, "Email address is required").email("Enter a valid email address"),
  role: z.string().min(1, "Community role is required"),
  phone: z.string().trim().min(1, "Phone number is required"),
});

export type InviteUserFormValues = z.infer<typeof inviteUserSchema>;
