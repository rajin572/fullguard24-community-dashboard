import * as z from "zod";
import type { FileWithPreview } from "@/Components/ui/CustomUi/ReuseForm/FileUpload";
import { emailAddress, lotNumber, phoneNumber, requiredText } from "./common";
import { newPassword } from "./changePassword";
import { TARGET_PHASES } from "./composeNotice";

export const RESIDENT_PHASES = TARGET_PHASES;

export const PROOF_OF_IDENTITY_MAX_FILES = 3;
export const PROOF_OF_IDENTITY_MAX_SIZE_MB = 15;
export const PROOF_OF_IDENTITY_ACCEPT = ".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png";

export const addResidentSchema = z.object({
  firstName: requiredText("First name", 50),
  lastName: requiredText("Last name", 50),
  email: emailAddress,
  phone: phoneNumber,
  phase: z.enum(RESIDENT_PHASES, { error: "Select a phase" }),
  lotNumber,
  streetAddress: requiredText("Street address", 150),
  temporaryPassword: newPassword,
  proofOfIdentity: z
    .array(z.custom<FileWithPreview>())
    .max(PROOF_OF_IDENTITY_MAX_FILES, `Attach up to ${PROOF_OF_IDENTITY_MAX_FILES} documents`),
});

export type AddResidentFormValues = z.infer<typeof addResidentSchema>;
