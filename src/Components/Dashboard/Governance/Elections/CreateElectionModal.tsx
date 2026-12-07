import { useFieldArray, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Plus, Trash2 } from "lucide-react";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import { FormDatePicker, FormInput, FormTextarea } from "@/Components/ui/CustomUi/ReuseForm/Form";
import { createElectionSchema, CreateElectionFormValues } from "@/schemas/createElection";
import { useCreateElectionMutation } from "@/redux/features/governance/governanceApi";
import useUserData from "@/hooks/useUserData";
import tryCatchWrapper from "@/utils/tryCatchWrapper";
import GovernanceModal from "../shared/GovernanceModal";
import GovernanceFieldLabel from "../shared/GovernanceFieldLabel";
import { ModalCancelButton, ModalSubmitButton } from "../shared/ModalButtons";
import {
  MODAL_FIELD_CLASS,
  MODAL_FORM_CLASS,
  MODAL_PICKER_CLASS,
  MODAL_TEXTAREA_CLASS,
} from "../shared/governanceStyles";
import { buildElectionFormData, CREATE_ELECTION_DEFAULT_VALUES } from "./electionConstants";

const FORM_ID = "create-election-form";

interface CreateElectionModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess?: () => void;
}

const CreateElectionModal: React.FC<CreateElectionModalProps> = ({ open, onOpenChange, onSuccess }) => {
  const communityId = useUserData()?.communityId ?? null;
  const form = useForm<CreateElectionFormValues>({
    resolver: zodResolver(createElectionSchema),
    defaultValues: CREATE_ELECTION_DEFAULT_VALUES,
  });
  const positions = useFieldArray({ control: form.control, name: "positions" });
  const [createElection, { isLoading }] = useCreateElectionMutation();

  const handleOpenChange = (next: boolean) => {
    if (!next) form.reset(CREATE_ELECTION_DEFAULT_VALUES);
    onOpenChange(next);
  };

  // POST /v1/community/elections (form-data)
  const onSubmit = async (values: CreateElectionFormValues) => {
    if (communityId == null) return;
    const res = await tryCatchWrapper(
      createElection,
      { body: buildElectionFormData(values, communityId) },
      { toastLoadingMessage: "Creating election..." }
    );
    if (res?.success) {
      handleOpenChange(false);
      onSuccess?.();
    }
  };

  const datePicker = (name: keyof CreateElectionFormValues, label: string) => (
    <FormDatePicker
      control={form.control}
      name={name}
      label={<GovernanceFieldLabel required>{label}</GovernanceFieldLabel>}
      placeholder="Pick a date"
      formatString="MM/dd/yyyy"
      showIcon={false}
      triggerClassName={MODAL_PICKER_CLASS}
    />
  );

  const positionsError = form.formState.errors.positions?.root?.message ?? form.formState.errors.positions?.message;

  return (
    <GovernanceModal
      open={open}
      onOpenChange={handleOpenChange}
      title="Create Community Election"
      maxWidth="sm:max-w-[600px]"
      footer={
        <>
          <ModalCancelButton onClick={() => handleOpenChange(false)} />
          <ModalSubmitButton formId={FORM_ID} disabled={isLoading || communityId == null}>
            {isLoading ? "Creating..." : "Create Election"}
          </ModalSubmitButton>
        </>
      }
    >
      <ReuseableForm id={FORM_ID} form={form} onSubmit={onSubmit} className={MODAL_FORM_CLASS}>
        <FormInput
          control={form.control}
          name="title"
          label={<GovernanceFieldLabel required>Election Title</GovernanceFieldLabel>}
          placeholder="e.g. 2026–2028 Executive Board Election"
          inputClassName={MODAL_FIELD_CLASS}
        />

        <FormTextarea
          control={form.control}
          name="description"
          label={<GovernanceFieldLabel required>Description</GovernanceFieldLabel>}
          placeholder="What is this election for, and who can vote?"
          inputClassName={`${MODAL_TEXTAREA_CLASS} min-h-[64px]!`}
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {datePicker("nominationStartsAt", "Nominations Open")}
          {datePicker("nominationEndsAt", "Nominations Close")}
          {datePicker("votingStartsAt", "Voting Starts")}
          {datePicker("votingEndsAt", "Voting Ends")}
          {datePicker("agmAnnouncementAt", "AGM Announcement")}
        </div>

        <section className="space-y-2 pt-1">
          <div className="flex items-center justify-between">
            <GovernanceFieldLabel required>Contested Positions</GovernanceFieldLabel>
            <button
              type="button"
              onClick={() => positions.append({ title: "", description: "" })}
              className="inline-flex cursor-pointer items-center gap-1 text-[11px] font-semibold text-indigo-300 hover:text-indigo-200"
            >
              <Plus className="size-3.5" />
              Add Position
            </button>
          </div>

          {positions.fields.map((field, index) => (
            <div key={field.id} className="rounded-lg border border-white/10 bg-[#0b1324]/60 p-3">
              <div className="mb-1 flex items-center justify-between">
                <span className="text-[11px] font-semibold text-slate-300">Position {index + 1}</span>
                {positions.fields.length > 1 && (
                  <button
                    type="button"
                    aria-label={`Remove position ${index + 1}`}
                    onClick={() => positions.remove(index)}
                    className="grid size-6 cursor-pointer place-items-center rounded-md text-slate-400 hover:bg-white/5 hover:text-red-400"
                  >
                    <Trash2 className="size-3.5" />
                  </button>
                )}
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <FormInput
                  control={form.control}
                  name={`positions.${index}.title`}
                  placeholder="e.g. Community Chairman"
                  inputClassName={MODAL_FIELD_CLASS}
                />
                <FormInput
                  control={form.control}
                  name={`positions.${index}.description`}
                  placeholder="e.g. Leads the Executive Committee"
                  inputClassName={MODAL_FIELD_CLASS}
                />
              </div>
            </div>
          ))}
          {positionsError && <p className="text-xs text-destructive">{positionsError}</p>}
        </section>
      </ReuseableForm>
    </GovernanceModal>
  );
};

export default CreateElectionModal;
