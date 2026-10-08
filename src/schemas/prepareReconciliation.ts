import * as z from "zod";
import { requiredText } from "./common";

export const prepareReconciliationSchema = z.object({
  period: requiredText("Reconciliation period", 60),
  notes: requiredText("Audit ledger notes", 1000),
});

export type PrepareReconciliationFormValues = z.infer<typeof prepareReconciliationSchema>;
