import * as z from "zod";
import { emailAddress } from "./common";

export const forgetPasswordSchema = z.object({
  email: emailAddress,
});

export type ForgetPasswordFormValues = z.infer<typeof forgetPasswordSchema>;
