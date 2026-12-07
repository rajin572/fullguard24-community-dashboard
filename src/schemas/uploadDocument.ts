import * as z from "zod";
import type { FileWithPreview } from "@/Components/ui/CustomUi/ReuseForm/FileUpload";
import { requiredText } from "./common";

export const GOVERNANCE_DOCUMENT_ACCEPT =
  ".pdf,.doc,.docx,.xls,.xlsx,.jpg,.jpeg,.png,.webp,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/vnd.ms-excel,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,image/jpeg,image/png,image/webp";
export const GOVERNANCE_DOCUMENT_MAX_SIZE_MB = 20;

const documentTitle = requiredText("Document title", 255);
const documentFile = z.array(z.custom<FileWithPreview>()).max(1, "Attach one file");

/** Add: the file is required. */
export const uploadDocumentSchema = z.object({
  title: documentTitle,
  file: documentFile.min(1, "Attach the document file"),
});

/** Edit: the current file stays unless a new one is attached. */
export const editDocumentSchema = z.object({
  title: documentTitle,
  file: documentFile,
});

export type UploadDocumentFormValues = z.infer<typeof uploadDocumentSchema>;
