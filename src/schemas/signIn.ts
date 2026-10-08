import * as z from "zod";
import { emailAddress } from "./common";

export const signInSchema = z.object({
  email: emailAddress,
  password: z.string().min(1, "Password is required"),
});

export type SignInFormValues = z.infer<typeof signInSchema>;
