import * as z from "zod";
import { requiredText } from "./common";

export const requestMoreInfoSchema = z.object({
  informationRequired: requiredText("Required information or documents", 500),
});

export type RequestMoreInfoFormValues = z.infer<typeof requestMoreInfoSchema>;
