import * as z from "zod";

export const uploadDocumentSchema = z.object({
  title: z.string().trim().min(1, "Document title is required"),
  category: z.string().min(1, "Category is required"),
  fileFormat: z.string().min(1, "File format is required"),
  fileSize: z.string().trim().min(1, "File size is required"),
});

export type UploadDocumentFormValues = z.infer<typeof uploadDocumentSchema>;
