import * as z from "zod";
import { moneyAmount, requiredDate, requiredText } from "./common";

export const createExpenseVoucherSchema = z.object({
  contractorName: requiredText("Contractor / vendor name", 120),
  expenseCategory: requiredText("Category", 80),
  amountJmd: moneyAmount("Amount"),
  dueDate: requiredDate("Due date"),
  disbursementChannel: requiredText("Disbursement channel", 80),
  description: requiredText("Scope of works", 500),
});

export type CreateExpenseVoucherFormValues = z.infer<typeof createExpenseVoucherSchema>;
