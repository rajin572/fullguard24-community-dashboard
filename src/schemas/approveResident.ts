import * as z from "zod";
import { moneyAmount } from "./common";

export const approveResidentSchema = z.object({
  monthlyDueAmount: moneyAmount("Monthly due amount", { allowZero: true }),
});

export type ApproveResidentFormValues = z.infer<typeof approveResidentSchema>;
