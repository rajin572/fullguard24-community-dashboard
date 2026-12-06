import * as z from "zod";
import { requiredText } from "./common";

export const createWorkOrderSchema = z.object({
  issueTitle: requiredText("Issue title", 120),
  category: requiredText("Category", 80),
  priority: requiredText("Priority", 40),
  location: requiredText("Location", 150),
  /** GET /v1/resident id, as a string (select value). */
  residentId: z.string().min(1, "Resident is required"),
  description: requiredText("Description", 1000),
});

export type CreateWorkOrderFormValues = z.infer<typeof createWorkOrderSchema>;
