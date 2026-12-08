import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import ReuseableModal from "@/Components/ui/CustomUi/ReuseableModal";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import {
  FormInput,
  FormPassword,
  FormSelect,
} from "@/Components/ui/CustomUi/ReuseForm/Form";
import { SelectItem } from "@/Components/ui/select";
import { Button } from "@/Components/ui/button";
import {
  useCreateUserMutation,
  useGetRolesQuery,
} from "@/redux/features/settings/settingsApi";
import {
  createCommunityUserSchema,
  CreateCommunityUserFormValues,
} from "@/schemas/createCommunityUser";
import tryCatchWrapper from "@/utils/tryCatchWrapper";
import SettingsFieldLabel from "../SettingsFieldLabel";
import { SETTINGS_FIELD_CLASS, SETTINGS_MODAL_PROPS } from "../settingsConstants";

const FORM_ID = "add-community-user-form";

/** Every account made from this dashboard is a community_user. */
const USER_TYPE = "community_user";

const DEFAULT_VALUES: CreateCommunityUserFormValues = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  roleId: "",
  password: "",
};

const buildUserFormData = (values: CreateCommunityUserFormValues) => {
  const formData = new FormData();
  formData.append("first_name", values.firstName.trim());
  formData.append("last_name", values.lastName.trim());
  formData.append("email", values.email.trim());
  formData.append("phone", values.phone.trim());
  formData.append("user_type", USER_TYPE);
  formData.append("role_id", values.roleId);
  formData.append("password", values.password);
  return formData;
};

interface AddUserModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const AddUserModal: React.FC<AddUserModalProps> = ({ open, onOpenChange }) => {
  const form = useForm<CreateCommunityUserFormValues>({
    resolver: zodResolver(createCommunityUserSchema),
    defaultValues: DEFAULT_VALUES,
  });

  const { data: rolesData, isFetching: isRolesFetching } = useGetRolesQuery(undefined, {
    skip: !open,
  });
  const roles = rolesData?.data ?? [];

  const [createUser] = useCreateUserMutation();

  useEffect(() => {
    if (!open) form.reset(DEFAULT_VALUES);
  }, [open, form]);

  const onSubmit = async (values: CreateCommunityUserFormValues) => {
    const res = await tryCatchWrapper(
      createUser,
      { body: buildUserFormData(values) },
      { toastLoadingMessage: "Creating user..." }
    );
    if (res?.success) onOpenChange(false);
  };

  return (
    <ReuseableModal
      open={open}
      onOpenChange={onOpenChange}
      title="Add New Community User"
      maxWidth="sm:max-w-[480px]"
      {...SETTINGS_MODAL_PROPS}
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
            disabled={form.formState.isSubmitting}
            className="h-9 rounded-lg bg-[#5b3df5] px-4 text-[11px] font-semibold text-white hover:bg-[#4c2fe0]"
          >
            Create User
          </Button>
        </>
      }
    >
      <ReuseableForm id={FORM_ID} form={form} onSubmit={onSubmit} className="space-y-3">
        <div className="grid grid-cols-1 items-start gap-3 sm:grid-cols-2">
          <FormInput
            control={form.control}
            name="firstName"
            label={<SettingsFieldLabel bold={false}>First Name</SettingsFieldLabel>}
            placeholder="e.g. Tashoya"
            className="gap-1"
            inputClassName={SETTINGS_FIELD_CLASS}
          />
          <FormInput
            control={form.control}
            name="lastName"
            label={<SettingsFieldLabel bold={false}>Last Name</SettingsFieldLabel>}
            placeholder="e.g. Brown"
            className="gap-1"
            inputClassName={SETTINGS_FIELD_CLASS}
          />
        </div>

        <FormInput
          control={form.control}
          name="email"
          type="email"
          label={<SettingsFieldLabel bold={false}>Email Address</SettingsFieldLabel>}
          placeholder="e.g. tbrown@example.com"
          className="gap-1"
          inputClassName={SETTINGS_FIELD_CLASS}
        />

        <FormInput
          control={form.control}
          name="phone"
          type="tel"
          label={<SettingsFieldLabel bold={false}>Phone Number</SettingsFieldLabel>}
          placeholder="+1 (876) 555-0100"
          className="gap-1"
          inputClassName={SETTINGS_FIELD_CLASS}
        />

        <FormSelect
          control={form.control}
          name="roleId"
          label={<SettingsFieldLabel bold={false}>Assign Role</SettingsFieldLabel>}
          placeholder={
            isRolesFetching ? "Loading roles..." : roles.length ? "Select a role" : "Create a role first"
          }
          disabled={isRolesFetching || roles.length === 0}
          className="gap-1"
          triggerClassName={SETTINGS_FIELD_CLASS}
        >
          {roles.map((role) => (
            <SelectItem key={role.id} value={String(role.id)}>
              {role.name}
            </SelectItem>
          ))}
        </FormSelect>

        <FormPassword
          control={form.control}
          name="password"
          label={<SettingsFieldLabel bold={false}>Temporary Password</SettingsFieldLabel>}
          placeholder="At least 8 characters"
          className="gap-1"
          inputClassName={SETTINGS_FIELD_CLASS}
        />
      </ReuseableForm>
    </ReuseableModal>
  );
};

export default AddUserModal;
