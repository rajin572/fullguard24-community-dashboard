import * as z from "zod";
import { dateNotInPast, moneyAmount, optionalText } from "./common";

export const setPromiseSchema = z.object({
  agreedDate: dateNotInPast("Agreed payment date"),
  promisedAmountJmd: moneyAmount("Promised amount"),
  notes: optionalText("Notes", 500),
});

export type SetPromiseFormValues = z.infer<typeof setPromiseSchema>;
