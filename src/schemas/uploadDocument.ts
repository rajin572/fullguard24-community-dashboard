import * as z from "zod";
import { requiredText } from "./common";

export const DOCUMENT_CATEGORIES = ["BY_LAWS", "SECURITY_RULES", "MEETING_MINUTES"] as const;

export const DOCUMENT_FORMATS = ["PDF", "DOCX", "XLSX"] as const;

export const uploadDocumentSchema = z.object({
  title: requiredText("Document title", 150),
  category: z.enum(DOCUMENT_CATEGORIES, { error: "Select a category" }),
  fileFormat: z.enum(DOCUMENT_FORMATS, { error: "Select a file format" }),
  fileSize: z
    .string()
    .trim()
    .min(1, "File size is required")
    .refine(
      (value) => value === "" || /^\d+(\.\d+)?\s?(KB|MB|GB)$/i.test(value),
      "Use a size like 840 KB or 1.8 MB"
    ),
});

export type UploadDocumentFormValues = z.infer<typeof uploadDocumentSchema>;
