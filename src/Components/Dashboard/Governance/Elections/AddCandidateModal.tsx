import { useFieldArray, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ImagePlus, Plus, Trash2 } from "lucide-react";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import { FormInput, FormSelect, FormTextarea, FormUpload } from "@/Components/ui/CustomUi/ReuseForm/Form";
import { SelectItem } from "@/Components/ui/select";
import ResidentSelectField from "@/Components/Dashboard/Maintenance/ResidentSelectField";
import {
  addCandidateSchema,
  AddCandidateFormValues,
  CANDIDATE_AVATAR_ACCEPT,
  CANDIDATE_AVATAR_MAX_SIZE_MB,
} from "@/schemas/addCandidate";
import { IElectionPosition } from "@/types";
import { useAddElectionCandidateMutation } from "@/redux/features/governance/governanceApi";
import tryCatchWrapper from "@/utils/tryCatchWrapper";
import GovernanceModal from "../shared/GovernanceModal";
import GovernanceFieldLabel from "../shared/GovernanceFieldLabel";
import { ModalCancelButton, ModalSubmitButton } from "../shared/ModalButtons";
import { MODAL_FIELD_CLASS, MODAL_FORM_CLASS, MODAL_TEXTAREA_CLASS } from "../shared/governanceStyles";
import { ADD_CANDIDATE_DEFAULT_VALUES, buildCandidateFormData } from "./electionConstants";

const FORM_ID = "add-candidate-form";

interface AddCandidateModalProps {
  electionId: number;
  positions: IElectionPosition[];
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const AddCandidateModal: React.FC<AddCandidateModalProps> = ({ electionId, positions, open, onOpenChange }) => {
  const form = useForm<AddCandidateFormValues>({
    resolver: zodResolver(addCandidateSchema),
    defaultValues: {
      ...ADD_CANDIDATE_DEFAULT_VALUES,
      positionId: positions.length === 1 ? String(positions[0].id) : "",
    },
  });
  const manifesto = useFieldArray({ control: form.control, name: "manifestoPoints" });
  const [addCandidate, { isLoading }] = useAddElectionCandidateMutation();

  const handleOpenChange = (next: boolean) => {
    if (!next) {
      form.getValues("avatar").forEach(({ preview }) => URL.revokeObjectURL(preview));
      form.reset();
    }
    onOpenChange(next);
  };

  // POST /v1/community/elections/:id/candidates (form-data)
  const onSubmit = async (values: AddCandidateFormValues) => {
    const res = await tryCatchWrapper(
      addCandidate,
      { params: { id: electionId }, body: buildCandidateFormData(values) },
      { toastLoadingMessage: "Adding candidate..." }
    );
    if (res?.success) handleOpenChange(false);
  };

  const manifestoError =
    form.formState.errors.manifestoPoints?.root?.message ?? form.formState.errors.manifestoPoints?.message;

  return (
    <GovernanceModal
      open={open}
      onOpenChange={handleOpenChange}
      title="Add Candidate to Election"
      maxWidth="sm:max-w-[560px]"
      footer={
        <>
          <ModalCancelButton onClick={() => handleOpenChange(false)} />
          <ModalSubmitButton formId={FORM_ID} disabled={isLoading}>
            {isLoading ? "Adding..." : "Add Candidate"}
          </ModalSubmitButton>
        </>
      }
    >
      <ReuseableForm id={FORM_ID} form={form} onSubmit={onSubmit} className={MODAL_FORM_CLASS}>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FormSelect
            control={form.control}
            name="positionId"
            label={<GovernanceFieldLabel required>Position</GovernanceFieldLabel>}
            placeholder="Select position"
            triggerClassName={MODAL_FIELD_CLASS}
          >
            {positions.map((position) => (
              <SelectItem key={position.id} value={String(position.id)}>
                {position.title}
              </SelectItem>
            ))}
          </FormSelect>

          <ResidentSelectField
            control={form.control}
            name="residentId"
            label={<GovernanceFieldLabel required>Resident</GovernanceFieldLabel>}
            triggerClassName={`${MODAL_FIELD_CLASS} bg-[#0b1324]`}
            onSelectOption={(option) => {
              form.setValue("name", option.meta?.name ?? option.label, { shouldValidate: true });
              form.setValue("lotInfo", option.meta?.lotNumber ?? "", { shouldValidate: true });
            }}
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FormInput
            control={form.control}
            name="name"
            label={<GovernanceFieldLabel required>Candidate Name</GovernanceFieldLabel>}
            placeholder="Filled from the resident"
            inputClassName={MODAL_FIELD_CLASS}
          />
          <FormInput
            control={form.control}
            name="lotInfo"
            label={<GovernanceFieldLabel required>Lot</GovernanceFieldLabel>}
            placeholder="e.g. 128"
            inputClassName={MODAL_FIELD_CLASS}
          />
        </div>

        <section className="space-y-2">
          <div className="flex items-center justify-between">
            <GovernanceFieldLabel required>Manifesto Points</GovernanceFieldLabel>
            <button
              type="button"
              onClick={() => manifesto.append({ value: "" })}
              className="inline-flex cursor-pointer items-center gap-1 text-[11px] font-semibold text-indigo-300 hover:text-indigo-200"
            >
              <Plus className="size-3.5" />
              Add Point
            </button>
          </div>
          {manifesto.fields.map((field, index) => (
            <div key={field.id} className="flex items-start gap-2">
              <FormInput
                control={form.control}
                name={`manifestoPoints.${index}.value`}
                placeholder={index === 0 ? "e.g. Solar Perimeter Lighting" : "Another point"}
                className="min-w-0 flex-1"
                inputClassName={MODAL_FIELD_CLASS}
              />
              {manifesto.fields.length > 1 && (
                <button
                  type="button"
                  aria-label={`Remove point ${index + 1}`}
                  onClick={() => manifesto.remove(index)}
                  className="mt-1 grid size-8 shrink-0 cursor-pointer place-items-center rounded-md text-slate-400 hover:bg-white/5 hover:text-red-400"
                >
                  <Trash2 className="size-3.5" />
                </button>
              )}
            </div>
          ))}
          {manifestoError && <p className="text-xs text-destructive">{manifestoError}</p>}
        </section>

        <FormTextarea
          control={form.control}
          name="bio"
          label={<GovernanceFieldLabel>Bio</GovernanceFieldLabel>}
          placeholder="Background, experience and vision for the community..."
          inputClassName={MODAL_TEXTAREA_CLASS}
        />

        <FormUpload
          control={form.control}
          name="avatar"
          label={<GovernanceFieldLabel>Photo (optional)</GovernanceFieldLabel>}
          maxFiles={1}
          accept={CANDIDATE_AVATAR_ACCEPT}
          maxSizeMB={CANDIDATE_AVATAR_MAX_SIZE_MB}
          triggerClassName="h-[84px] w-full gap-0 rounded-lg border-[1.5px] border-dashed border-white/15 bg-[#0b1324] p-0 hover:border-[#5b3df5] hover:bg-[#0e1730] data-[dragging=true]:border-[#5b3df5]"
          itemClassName="w-full justify-start rounded-lg border-white/15 bg-[#0b1324] text-white"
          icon={<ImagePlus className="mb-1.5 size-5 text-[#8b7bff]" strokeWidth={2.2} />}
          title={<span className="text-xs font-semibold text-white">Upload a candidate photo</span>}
          description={
            <span className="mt-1 text-[11px] text-slate-400">
              JPG, PNG or WEBP (up to {CANDIDATE_AVATAR_MAX_SIZE_MB}MB)
            </span>
          }
        />
      </ReuseableForm>
    </GovernanceModal>
  );
};

export default AddCandidateModal;
