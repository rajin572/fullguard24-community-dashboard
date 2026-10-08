import * as z from "zod";
import { requiredText } from "./common";

export const WATCHLIST_SEVERITIES = [
  "CRITICAL_SEVERITY",
  "HIGH_SEVERITY",
  "MEDIUM_CAUTION",
] as const;

export const addWatchlistSchema = z.object({
  subjectName: requiredText("Subject name or vehicle description", 120),
  licensePlate: z
    .string()
    .trim()
    .refine(
      (value) => value === "" || /^[A-Za-z0-9][A-Za-z0-9 -]{1,9}$/.test(value),
      "License plate must be 2–10 characters (letters, numbers, spaces, -)"
    ),
  severity: z.enum(WATCHLIST_SEVERITIES, { error: "Select a severity level" }),
  reason: requiredText("Reason for flag", 500),
});

export type AddWatchlistFormValues = z.infer<typeof addWatchlistSchema>;
