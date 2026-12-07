import * as z from "zod";
import type { FileWithPreview } from "@/Components/ui/CustomUi/ReuseForm/FileUpload";
import { requiredText } from "./common";

export const WORK_ORDER_ATTACHMENTS_MAX_FILES = 5;
export const WORK_ORDER_ATTACHMENTS_MAX_SIZE_MB = 10;
export const WORK_ORDER_ATTACHMENTS_ACCEPT = "image/jpeg,image/png,image/webp";

export const createWorkOrderSchema = z.object({
  issueTitle: requiredText("Issue title", 120),
  category: requiredText("Category", 80),
  priority: z.enum(["low", "medium", "high", "critical"], { error: "Priority is required" }),
  location: requiredText("Location", 150),
  /** GET /v1/resident id, as a string (select value). */
  residentId: z.string().min(1, "Resident is required"),
  /** GET /v1/vendors id (active only); optional, can be assigned later. */
  vendorId: z.string(),
  description: requiredText("Description", 1000),
  attachments: z
    .array(z.custom<FileWithPreview>())
    .max(WORK_ORDER_ATTACHMENTS_MAX_FILES, `Attach up to ${WORK_ORDER_ATTACHMENTS_MAX_FILES} photos`),
});

export type CreateWorkOrderFormValues = z.infer<typeof createWorkOrderSchema>;

export const assignVendorSchema = z.object({
  vendorId: z.string().min(1, "Vendor is required"),
});

export type AssignVendorFormValues = z.infer<typeof assignVendorSchema>;
