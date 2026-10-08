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
  nominateCandidateSchema,
  NominateCandidateFormValues,
} from "@/schemas/nominateCandidate";
import { IElection } from "@/types";
import GovernanceModal from "../shared/GovernanceModal";
import GovernanceFieldLabel from "../shared/GovernanceFieldLabel";
import { ModalCancelButton, ModalSubmitButton } from "../shared/ModalButtons";
import {
  MODAL_FIELD_CLASS,
  MODAL_FORM_CLASS,
  MODAL_TEXTAREA_CLASS,
} from "../shared/governanceStyles";
import { getNominateCandidateDefaultValues } from "./electionConstants";
// import { useAddCandidateMutation } from "@/redux/features/governance/governanceApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

const FORM_ID = "nominate-candidate-form";

interface NominateCandidateModalProps {
  election: IElection;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess?: () => void;
}

const NominateCandidateModal: React.FC<NominateCandidateModalProps> = ({
  election,
  open,
  onOpenChange,
  onSuccess,
}) => {
  const form = useForm<NominateCandidateFormValues>({
    resolver: zodResolver(nominateCandidateSchema),
    defaultValues: getNominateCandidateDefaultValues(election.posts[0]?._id ?? ""),
  });

  // TODO: wire to useAddCandidateMutation once the endpoint exists.
  // const [addCandidate] = useAddCandidateMutation();
  //
  // const onSubmit = async (values: NominateCandidateFormValues) => {
  //   const res = await tryCatchWrapper(
  //     addCandidate,
  //     {
  //       params: { id: election._id },
  //       body: {
  //         ...values,
  //         pillars: values.pillars.split(",").map((pillar) => pillar.trim()).filter(Boolean),
  //       },
  //     },
  //     {
  //       toastLoadingMessage: "Registering candidate...",
  //       toastSuccessMessage: "Candidate registered successfully",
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
      title="Nominate Candidate for Executive Board"
      footer={
        <>
          <ModalCancelButton onClick={() => handleOpenChange(false)} />
          <ModalSubmitButton formId={FORM_ID} disabled={form.formState.isSubmitting}>
            Register Candidate
          </ModalSubmitButton>
        </>
      }
    >
      <ReuseableForm id={FORM_ID} form={form} onSubmit={onSubmit} className={MODAL_FORM_CLASS}>
        <FormSelect
          control={form.control}
          name="postId"
          label={<GovernanceFieldLabel>Contested Post</GovernanceFieldLabel>}
          triggerClassName={MODAL_FIELD_CLASS}
        >
          {election.posts.map((post) => (
            <SelectItem key={post._id} value={post._id}>
              {post.title}
            </SelectItem>
          ))}
        </FormSelect>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FormInput
            control={form.control}
            name="fullName"
            label={<GovernanceFieldLabel required>Full Candidate Name</GovernanceFieldLabel>}
            placeholder="e.g. Sandra M. Thompson"
            inputClassName={MODAL_FIELD_CLASS}
          />
          <FormInput
            control={form.control}
            name="lot"
            label={<GovernanceFieldLabel required>Lot Number</GovernanceFieldLabel>}
            placeholder="e.g. Lot 142"
            inputClassName={MODAL_FIELD_CLASS}
          />
        </div>

        <FormInput
          control={form.control}
          name="background"
          label={<GovernanceFieldLabel>Occupation &amp; Background</GovernanceFieldLabel>}
          placeholder="e.g. Certified Financial Planner & Community Volunteer"
          inputClassName={MODAL_FIELD_CLASS}
        />

        <FormInput
          control={form.control}
          name="pillars"
          label={<GovernanceFieldLabel>Key Policy Pillars (comma-separated)</GovernanceFieldLabel>}
          placeholder="Solar perimeter lighting, Enhanced gate security"
          inputClassName={MODAL_FIELD_CLASS}
        />

        <FormTextarea
          control={form.control}
          name="statement"
          label={<GovernanceFieldLabel>Candidate Statement / Bio</GovernanceFieldLabel>}
          placeholder="Briefly state vision for community enhancements and stewardship..."
          inputClassName={MODAL_TEXTAREA_CLASS}
        />
      </ReuseableForm>
    </GovernanceModal>
  );
};

export default NominateCandidateModal;
