import * as z from "zod";
import { requiredText } from "./common";

export const communityEntitySchema = z.object({
  legalName: requiredText("Community legal name", 150),
  parish: requiredText("Parish", 80),
  postalZone: requiredText("Postal zone", 80),
});

export type CommunityEntityFormValues = z.infer<typeof communityEntitySchema>;
