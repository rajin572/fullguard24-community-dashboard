import * as z from "zod";
import { optionalText } from "./common";

export const resolveExceptionSchema = z.object({
  overrideNotes: optionalText("Override notes", 500),
});

export type ResolveExceptionFormValues = z.infer<typeof resolveExceptionSchema>;
