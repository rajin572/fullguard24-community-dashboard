import * as z from "zod";
import { moneyAmount } from "./common";

export const feeScheduleSchema = z.object({
  standardResidentialMonthlyFee: moneyAmount("Monthly dues amount"),
  latePaymentAdminFee: moneyAmount("Late payment surcharge", { allowZero: true }),
});

export type FeeScheduleFormValues = z.infer<typeof feeScheduleSchema>;
