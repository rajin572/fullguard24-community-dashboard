import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import ReuseableModal from "@/Components/ui/CustomUi/ReuseableModal";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import { FormBase, FormInput } from "@/Components/ui/CustomUi/ReuseForm/Form";
import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";
import { Button } from "@/Components/ui/button";
import {
  useCreateRoleMutation,
  useGetRoleDetailsQuery,
  useUpdateRoleMutation,
} from "@/redux/features/settings/settingsApi";
import { rolePermissionsSchema, RolePermissionsFormValues } from "@/schemas/rolePermissions";
import tryCatchWrapper from "@/utils/tryCatchWrapper";
import SettingsFieldLabel from "../SettingsFieldLabel";
import {
  otherPermissions,
  SETTINGS_FIELD_CLASS,
  SETTINGS_MODAL_PROPS,
} from "../settingsConstants";
import PermissionMatrixField from "./PermissionMatrixField";

const FORM_ID = "role-permissions-form";

const DEFAULT_VALUES: RolePermissionsFormValues = { name: "", permissions: [] };

const buildRoleFormData = (values: RolePermissionsFormValues, isEdit: boolean) => {
  const formData = new FormData();
  formData.append("name", values.name.trim());
  values.permissions.forEach((permission) => formData.append("permissions[]", permission));
  if (isEdit) formData.append("_method", "PUT");
  return formData;
};

interface RoleFormModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Role to edit; null creates a new role. */
  roleId: number | null;
}

const RoleFormModal: React.FC<RoleFormModalProps> = ({ open, onOpenChange, roleId }) => {
  const isEdit = roleId !== null;
  const form = useForm<RolePermissionsFormValues>({
    resolver: zodResolver(rolePermissionsSchema),
    defaultValues: DEFAULT_VALUES,
  });
  // The edit form mounts only once it holds the role, so nothing flashes empty.
  const [prefilledId, setPrefilledId] = useState<number | null>(null);

  const { data, isFetching } = useGetRoleDetailsQuery(roleId ?? 0, {
    skip: !open || !isEdit,
    refetchOnMountOrArgChange: true,
  });
  const role = data?.data;

  useEffect(() => {
    if (!open) {
      form.reset(DEFAULT_VALUES);
      setPrefilledId(null);
      return;
    }
    if (isEdit && role && !isFetching && role.id === roleId) {
      form.reset({ name: role.name, permissions: role.permissions ?? [] });
      setPrefilledId(role.id);
    }
  }, [open, isEdit, role, isFetching, roleId, form]);

  const [createRole] = useCreateRoleMutation();
  const [updateRole] = useUpdateRoleMutation();

  const onSubmit = async (values: RolePermissionsFormValues) => {
    const body = buildRoleFormData(values, isEdit);
    const res = isEdit
      ? await tryCatchWrapper(
          updateRole,
          { params: { id: roleId }, body },
          { toastLoadingMessage: "Updating role..." }
        )
      : await tryCatchWrapper(createRole, { body }, { toastLoadingMessage: "Creating role..." });
    if (res?.success) onOpenChange(false);
  };

  const isReady = !isEdit || prefilledId === roleId;
  const extra = otherPermissions(form.watch("permissions"));

  return (
    <ReuseableModal
      open={open}
      onOpenChange={onOpenChange}
      title={isEdit ? "Edit Role & Permissions" : "Create Role & Permissions"}
      maxWidth="sm:max-w-[560px]"
      {...SETTINGS_MODAL_PROPS}
      bodyClassName="px-5 pt-4 pb-3 max-h-[70vh] overflow-y-auto"
      footer={
        <>
          <Button
            type="button"
            variant="ghost"
            onClick={() => onOpenChange(false)}
            className="h-9 px-3 text-[11px] font-normal text-slate-300! hover:bg-transparent hover:text-white!"
          >
            Cancel
          </Button>
          <Button
            type="submit"
            form={FORM_ID}
            disabled={!isReady || form.formState.isSubmitting}
            className="h-9 rounded-lg bg-[#5b3df5] px-4 text-[11px] font-semibold text-white hover:bg-[#4c2fe0]"
          >
            {isEdit ? "Save Changes" : "Create Role"}
          </Button>
        </>
      }
    >
      {!isReady ? (
        <div className="flex justify-center py-16">
          <SpinLoader />
        </div>
      ) : (
        <ReuseableForm id={FORM_ID} form={form} onSubmit={onSubmit} className="space-y-4">
          <FormInput
            control={form.control}
            name="name"
            label={<SettingsFieldLabel bold={false}>Role Name</SettingsFieldLabel>}
            placeholder="e.g. Treasurer"
            className="gap-1"
            inputClassName={SETTINGS_FIELD_CLASS}
          />

          <FormBase
            control={form.control}
            name="permissions"
            label={<SettingsFieldLabel bold={false}>Permissions</SettingsFieldLabel>}
            description="View shows the page in the menu. Manage also shows its action buttons (add, edit, approve, delete)."
            className="gap-1.5 [&_[data-slot=field-description]]:text-[11px] [&_[data-slot=field-description]]:text-slate-400"
          >
            {(field) => (
              <PermissionMatrixField
                value={field.value}
                onChange={field.onChange}
                invalid={field["aria-invalid"]}
              />
            )}
          </FormBase>

          {extra.length > 0 && (
            <p className="text-[11px] text-slate-400">
              Also kept (not used by this dashboard):{" "}
              <span className="text-slate-300">{extra.join(", ")}</span>
            </p>
          )}
        </ReuseableForm>
      )}
    </ReuseableModal>
  );
};

export default RoleFormModal;
