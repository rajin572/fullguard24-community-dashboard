import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import {
  FormInput,
  FormSelect,
  FormTextarea,
} from "@/Components/ui/CustomUi/ReuseForm/Form";
import { SelectItem } from "@/Components/ui/select";
import {
  composeNoticeSchema,
  ComposeNoticeFormValues,
} from "@/schemas/composeNotice";
import {
  COMPOSE_NOTICE_DEFAULT_VALUES,
  NOTICE_PRIORITY_OPTIONS,
} from "../governanceConstants";
import GovernanceModal from "../shared/GovernanceModal";
import GovernanceFieldLabel from "../shared/GovernanceFieldLabel";
import { ModalCancelButton, ModalSubmitButton } from "../shared/ModalButtons";
import {
  MODAL_FIELD_CLASS,
  MODAL_FORM_CLASS,
  MODAL_TEXTAREA_CLASS,
} from "../shared/governanceStyles";
import TargetPhasesField from "./TargetPhasesField";
// import { useCreateNoticeMutation } from "@/redux/features/governance/governanceApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

const FORM_ID = "compose-notice-form";

interface ComposeNoticeModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess?: () => void;
}

const ComposeNoticeModal: React.FC<ComposeNoticeModalProps> = ({
  open,
  onOpenChange,
  onSuccess,
}) => {
  const form = useForm<ComposeNoticeFormValues>({
    resolver: zodResolver(composeNoticeSchema),
    defaultValues: COMPOSE_NOTICE_DEFAULT_VALUES,
  });

  // TODO: wire to useCreateNoticeMutation once the endpoint exists.
  // const [createNotice] = useCreateNoticeMutation();
  //
  // const onSubmit = async (values: ComposeNoticeFormValues) => {
  //   const res = await tryCatchWrapper(
  //     createNotice,
  //     { body: values },
  //     {
  //       toastLoadingMessage: "Broadcasting community notice...",
  //       toastSuccessMessage: "Notice dispatched to resident channels",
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
    <GovernanceModal
      open={open}
      onOpenChange={handleOpenChange}
      title="Dispatch Community Notice Broadcast"
      titleClassName="text-amber-400"
      footer={
        <>
          <ModalCancelButton onClick={() => handleOpenChange(false)} />
          <ModalSubmitButton
            formId={FORM_ID}
            disabled={form.formState.isSubmitting}
            className="bg-orange-500 hover:bg-orange-600"
          >
            Broadcast to Residents
          </ModalSubmitButton>
        </>
      }
    >
      <ReuseableForm id={FORM_ID} form={form} onSubmit={onSubmit} className={MODAL_FORM_CLASS}>
        <FormInput
          control={form.control}
          name="headline"
          label={<GovernanceFieldLabel required>Notice Headline</GovernanceFieldLabel>}
          placeholder="e.g. Mandatory Boil Water Notice Following Main Line Repairs"
          inputClassName={MODAL_FIELD_CLASS}
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FormSelect
            control={form.control}
            name="priority"
            label={<GovernanceFieldLabel>Priority Level</GovernanceFieldLabel>}
            triggerClassName={MODAL_FIELD_CLASS}
          >
            {NOTICE_PRIORITY_OPTIONS.map((option) => (
              <SelectItem key={option} value={option}>
                {option}
              </SelectItem>
            ))}
          </FormSelect>

          <FormInput
            control={form.control}
            name="senderRole"
            label={<GovernanceFieldLabel>Sender Role</GovernanceFieldLabel>}
            placeholder="SUPER ADMIN Office"
            inputClassName={MODAL_FIELD_CLASS}
          />
        </div>

        <FormTextarea
          control={form.control}
          name="content"
          label={<GovernanceFieldLabel required>Notice Content</GovernanceFieldLabel>}
          placeholder="Provide comprehensive details, times, precautions, and instructions for residents..."
          inputClassName={MODAL_TEXTAREA_CLASS}
        />

        <TargetPhasesField control={form.control} />
      </ReuseableForm>
    </GovernanceModal>
  );
};

export default ComposeNoticeModal;
