import * as z from "zod";
import type { FileWithPreview } from "@/Components/ui/CustomUi/ReuseForm/FileUpload";
import { emailAddress, lotNumber, moneyAmount, phoneNumber, requiredText } from "./common";
import { newPassword } from "./changePassword";

export const RESIDENT_PHASES = ["Phase 1", "Phase 2", "Phase 3", "Phase 4", "Phase 5"] as const;

/** Values the API expects for resident_type. */
export const RESIDENT_TYPES = [
  { value: "HomeOwner", label: "Homeowner" },
  { value: "Tenant", label: "Tenant" },
] as const;

export const PROOF_OF_IDENTITY_MAX_FILES = 3;
export const PROOF_OF_IDENTITY_MAX_SIZE_MB = 15;
export const PROOF_OF_IDENTITY_ACCEPT = ".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png";

export const addResidentSchema = z.object({
  firstName: requiredText("First name", 50),
  lastName: requiredText("Last name", 50),
  email: emailAddress,
  phone: phoneNumber,
  residentType: z.enum(["HomeOwner", "Tenant"], { error: "Select a resident type" }),
  phase: z.enum(RESIDENT_PHASES, { error: "Select a phase" }),
  lotNumber,
  monthlyDueAmount: moneyAmount("Monthly due amount", { allowZero: true }),
  streetAddress: requiredText("Street address", 150),
  temporaryPassword: newPassword,
  proofOfIdentity: z
    .array(z.custom<FileWithPreview>())
    .max(PROOF_OF_IDENTITY_MAX_FILES, `Attach up to ${PROOF_OF_IDENTITY_MAX_FILES} documents`),
});

export type AddResidentFormValues = z.infer<typeof addResidentSchema>;
