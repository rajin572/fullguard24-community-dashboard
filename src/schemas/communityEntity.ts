import * as z from "zod";

export const communityEntitySchema = z.object({
  legalName: z.string().trim().min(1, "Community legal name is required"),
  parish: z.string().trim().min(1, "Parish is required"),
  postalZone: z.string().trim().min(1, "Postal zone is required"),
});

export type CommunityEntityFormValues = z.infer<typeof communityEntitySchema>;
