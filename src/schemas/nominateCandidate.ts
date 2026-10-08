import * as z from "zod";

export const nominateCandidateSchema = z.object({
  postId: z.string().min(1, "Contested post is required"),
  fullName: z.string().trim().min(1, "Candidate name is required"),
  lot: z.string().trim().min(1, "Lot number is required"),
  background: z.string().trim(),
  pillars: z.string().trim(),
  statement: z.string().trim(),
});

export type NominateCandidateFormValues = z.infer<typeof nominateCandidateSchema>;
