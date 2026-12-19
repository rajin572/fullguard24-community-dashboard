import * as z from "zod";
import { moneyAmount, optionalText, requiredDate, requiredText } from "./common";

export const OFFICE_PAYMENT_METHOD_VALUES = ["cash", "bank_transfer", "cheque"] as const;

/**
 * Staff recording a Pay Later amenity booking that the resident settled at the office.
 * POST /v1/amenity_booking/:id/record-office-payment (the API records who received it).
 */
export const recordOfficePaymentSchema = z.object({
  amountReceived: moneyAmount("Amount received"),
  paymentMethod: z.enum(OFFICE_PAYMENT_METHOD_VALUES, { error: "Payment method is required" }),
  referenceNumber: requiredText("Receipt / reference no.", 40).refine(
    (value) => value === "" || /^[A-Za-z0-9][A-Za-z0-9\-_/ ]{2,39}$/.test(value),
    "Reference must be 3–40 characters (letters, numbers, - _ /)"
  ),
  paymentDate: requiredDate("Payment date"),
  note: optionalText("Note", 500),
});

export type RecordOfficePaymentFormValues = z.infer<typeof recordOfficePaymentSchema>;
