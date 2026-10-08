import * as z from "zod";
import { lotNumber, optionalText, requiredText } from "./common";

export const nominateCandidateSchema = z.object({
  postId: requiredText("Contested post", 80),
  fullName: requiredText("Candidate name", 100),
  lot: lotNumber,
  background: optionalText("Occupation & background", 150),
  pillars: optionalText("Key policy pillars", 500),
  statement: optionalText("Candidate statement", 1000),
});

export type NominateCandidateFormValues = z.infer<typeof nominateCandidateSchema>;
