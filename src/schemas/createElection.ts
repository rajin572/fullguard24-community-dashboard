import dayjs from "dayjs";
import * as z from "zod";
import { optionalText, requiredDate, requiredText } from "./common";

const position = z.object({
  title: requiredText("Position title", 150),
  description: optionalText("Position description", 500),
});

const isSameOrAfter = (later: Date, earlier: Date) => !dayjs(later).isBefore(earlier, "day");

export const createElectionSchema = z
  .object({
    title: requiredText("Election title", 255),
    description: requiredText("Description", 5000),
    nominationStartsAt: requiredDate("Nomination start date"),
    nominationEndsAt: requiredDate("Nomination end date"),
    votingStartsAt: requiredDate("Voting start date"),
    votingEndsAt: requiredDate("Voting end date"),
    agmAnnouncementAt: requiredDate("AGM announcement date"),
    positions: z.array(position).min(1, "Add at least one position"),
  })
  .superRefine((values, ctx) => {
    const issue = (path: string, message: string) => ctx.addIssue({ code: "custom", path: [path], message });
    if (!isSameOrAfter(values.nominationEndsAt, values.nominationStartsAt)) {
      issue("nominationEndsAt", "Must be on or after the nomination start");
    }
    if (!isSameOrAfter(values.votingStartsAt, values.nominationEndsAt)) {
      issue("votingStartsAt", "Voting must start after nominations close");
    }
    if (!isSameOrAfter(values.votingEndsAt, values.votingStartsAt)) {
      issue("votingEndsAt", "Must be on or after the voting start");
    }
    if (!isSameOrAfter(values.agmAnnouncementAt, values.votingEndsAt)) {
      issue("agmAnnouncementAt", "Must be on or after the voting end");
    }
  });

export type CreateElectionFormValues = z.infer<typeof createElectionSchema>;
