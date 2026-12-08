import * as z from "zod";
import { requiredText } from "./common";

export const rolePermissionsSchema = z.object({
  name: requiredText("Role name", 100),
  permissions: z.array(z.string()).min(1, "Select at least one permission"),
});

export type RolePermissionsFormValues = z.infer<typeof rolePermissionsSchema>;
