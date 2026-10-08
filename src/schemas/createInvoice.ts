import * as z from "zod";
import { moneyAmount, requiredDate, requiredText } from "./common";

export const createInvoiceSchema = z.object({
  targetLot: requiredText("Target lot"),
  chargeType: requiredText("Charge type", 80),
  amountJmd: moneyAmount("Amount"),
  dueDate: requiredDate("Due date"),
  lineItemDescription: requiredText("Line item description", 200),
});

export type CreateInvoiceFormValues = z.infer<typeof createInvoiceSchema>;
