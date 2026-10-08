import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import ReuseableModal from "@/Components/ui/CustomUi/ReuseableModal";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import {
  FormInput,
  FormSelect,
} from "@/Components/ui/CustomUi/ReuseForm/Form";
import { SelectItem } from "@/Components/ui/select";
import { Button } from "@/Components/ui/button";
import { inviteUserSchema, InviteUserFormValues } from "@/schemas/inviteUser";
import SettingsFieldLabel from "../SettingsFieldLabel";
import { DEFAULT_INVITE_ROLE, ROLE_OPTIONS } from "../settingsConstants";
// import { useInviteUserMutation } from "@/redux/features/settings/settingsApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";
// import { SettingsUserRole } from "@/types";

const FORM_ID = "invite-user-form";

const DEFAULT_VALUES: InviteUserFormValues = {
  fullName: "",
  email: "",
  role: DEFAULT_INVITE_ROLE,
  phone: "",
};

const fieldClassName =
  "bg-[#060b17]! border-white/20! text-white! text-[10px]! h-[34px]! py-0! rounded-lg! placeholder:text-slate-400!";

interface InviteUserModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess?: () => void;
}

const InviteUserModal: React.FC<InviteUserModalProps> = ({
  open,
  onOpenChange,
  onSuccess,
}) => {
  const form = useForm<InviteUserFormValues>({
    resolver: zodResolver(inviteUserSchema),
    defaultValues: DEFAULT_VALUES,
  });

  // TODO: wire to useInviteUserMutation once the endpoint exists.
  // const [inviteUser] = useInviteUserMutation();
  //
  // const onSubmit = async (values: InviteUserFormValues) => {
  //   const res = await tryCatchWrapper(
  //     inviteUser,
  //     { body: { ...values, role: values.role as SettingsUserRole } },
  //     {
  //       toastLoadingMessage: "Sending invitation...",
  //       toastSuccessMessage: "Invitation sent successfully",
  //     }
  //   );
  //   if (res?.success) {
  //     handleOpenChange(false);
  //     onSuccess?.();
  //   }
  // };

  const handleOpenChange = (next: boolean) => {
    if (!next) form.reset();
    onOpenChange(next);
  };

  const onSubmit = () => {
    handleOpenChange(false);
    onSuccess?.();
  };

  return (
    <ReuseableModal
      open={open}
      onOpenChange={handleOpenChange}
      title="Invite Community User"
      maxWidth="sm:max-w-[447px]"
      className="gap-0 rounded-2xl border-white/15 bg-[#0c1322] p-0 text-white shadow-2xl"
      headerClassName="h-[52px] justify-center border-b border-white/10 px-5"
      titleClassName="text-[15px]! font-semibold! tracking-tight text-white"
      closeButtonClassName="top-[19px] right-5 text-white"
      bodyClassName="px-5 pt-4 pb-3"
      footerClassName="border-t border-white/10 px-5 py-3 sm:items-center"
      footer={
        <>
          <Button
            type="button"
            variant="ghost"
            onClick={() => handleOpenChange(false)}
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
            Send Invitation
          </Button>
        </>
      }
    >
      <ReuseableForm id={FORM_ID} form={form} onSubmit={onSubmit} className="space-y-3">
        <FormInput
          control={form.control}
          name="fullName"
          label={<SettingsFieldLabel bold={false}>Full Legal Name</SettingsFieldLabel>}
          placeholder="e.g. Tashoya Brown"
          className="gap-0.5"
          inputClassName={fieldClassName}
        />

        <FormInput
          control={form.control}
          name="email"
          type="email"
          label={<SettingsFieldLabel bold={false}>Email Address</SettingsFieldLabel>}
          placeholder="e.g. tbrown@phoenixparkvillage2.jm"
          className="gap-0.5"
          inputClassName={fieldClassName}
        />

        <FormSelect
          control={form.control}
          name="role"
          label={<SettingsFieldLabel bold={false}>Assign Community Role</SettingsFieldLabel>}
          className="gap-0.5"
          triggerClassName={fieldClassName}
        >
          {ROLE_OPTIONS.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </FormSelect>

        <FormInput
          control={form.control}
          name="phone"
          type="tel"
          label={<SettingsFieldLabel bold={false}>Phone Number</SettingsFieldLabel>}
          placeholder="+1 (876) 555-0100"
          className="gap-0.5"
          inputClassName={fieldClassName}
        />
      </ReuseableForm>
    </ReuseableModal>
  );
};

export default InviteUserModal;
