import * as z from "zod";
import type { FileWithPreview } from "@/Components/ui/CustomUi/ReuseForm/FileUpload";
import { optionalText, requiredText } from "./common";

export const CANDIDATE_AVATAR_ACCEPT = ".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp";
export const CANDIDATE_AVATAR_MAX_SIZE_MB = 5;

export const addCandidateSchema = z.object({
  positionId: requiredText("Position", 20),
  residentId: requiredText("Resident", 20),
  name: requiredText("Candidate name", 150),
  lotInfo: requiredText("Lot", 50),
  /** Optional; the backend uses a default avatar when none is sent. */
  avatar: z.array(z.custom<FileWithPreview>()).max(1, "Attach one photo"),
  manifestoPoints: z
    .array(z.object({ value: requiredText("Manifesto point", 255) }))
    .min(1, "Add at least one manifesto point"),
  bio: optionalText("Bio", 5000),
});

export type AddCandidateFormValues = z.infer<typeof addCandidateSchema>;

export const uploadElectionDocumentSchema = z.object({
  title: requiredText("Document title", 255),
  file: z.array(z.custom<FileWithPreview>()).min(1, "Attach the document file").max(1, "Attach one file"),
});

export type UploadElectionDocumentFormValues = z.infer<typeof uploadElectionDocumentSchema>;
