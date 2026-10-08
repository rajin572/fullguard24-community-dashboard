import dayjs from "dayjs";
import * as z from "zod";
import { combineDateAndTime } from "@/utils/dateTime";
import { requiredDate, requiredText, requiredTime } from "./common";

export const VOTING_DURATIONS = [
  "24 Hours (1 Day - Express)",
  "48 Hours (2 Days - Standard)",
  "72 Hours (3 Days - Extended)",
  "7 Days (1 Week - Extended)",
] as const;

export const MIN_QUORUM_PERCENT = 25;
export const MAX_QUORUM_PERCENT = 75;

export const startVotingSchema = z
  .object({
    title: requiredText("Election title", 150),
    durationPreset: z.enum(VOTING_DURATIONS, { error: "Select a voting duration" }),
    closeDate: requiredDate("Polls close date"),
    closeTime: requiredTime("Polls close time"),
    minimumQuorumPercent: z
      .number()
      .int()
      .min(MIN_QUORUM_PERCENT, `Quorum must be at least ${MIN_QUORUM_PERCENT}%`)
      .max(MAX_QUORUM_PERCENT, `Quorum must be ${MAX_QUORUM_PERCENT}% or less`),
    resetBallots: z.boolean(),
    sendUrgentNotice: z.boolean(),
    announcementMessage: requiredText("Announcement message", 1000),
  })
  .refine(
    (values) => dayjs(combineDateAndTime(values.closeDate, values.closeTime)).isAfter(dayjs()),
    { message: "Polls must close in the future", path: ["closeDate"] }
  );

export type StartVotingFormValues = z.infer<typeof startVotingSchema>;
