import * as z from "zod";

export const startVotingSchema = z.object({
  title: z.string().trim().min(1, "Election title is required"),
  durationPreset: z.string().min(1, "Voting duration is required"),
  closeDate: z.date({ error: "Polls close date is required" }),
  closeTime: z.date({ error: "Polls close time is required" }),
  minimumQuorumPercent: z.number().min(1).max(100),
  resetBallots: z.boolean(),
  sendUrgentNotice: z.boolean(),
  announcementMessage: z.string().trim().min(1, "Announcement message is required"),
});

export type StartVotingFormValues = z.infer<typeof startVotingSchema>;
