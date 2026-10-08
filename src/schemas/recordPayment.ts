import * as z from "zod";
import { lotNumber, moneyAmount, requiredText } from "./common";

export const recordPaymentSchema = z.object({
  lotNumber,
  residentName: requiredText("Resident name", 100),
  amountJmd: moneyAmount("Amount"),
  paymentMethod: requiredText("Payment method", 80),
  referenceNumber: z
    .string()
    .trim()
    .refine(
      (value) => value === "" || /^[A-Za-z0-9][A-Za-z0-9\-_/ ]{2,39}$/.test(value),
      "Reference must be 3–40 characters (letters, numbers, - _ /)"
    ),
});

export type RecordPaymentFormValues = z.infer<typeof recordPaymentSchema>;
