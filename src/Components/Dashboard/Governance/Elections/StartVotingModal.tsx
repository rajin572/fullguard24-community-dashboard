import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Play } from "lucide-react";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import {
  FormCheckbox,
  FormDatePicker,
  FormInput,
  FormSelect,
  FormTextarea,
  FormTimePicker,
} from "@/Components/ui/CustomUi/ReuseForm/Form";
import { SelectItem } from "@/Components/ui/select";
import { cn } from "@/lib/utils";
import { startVotingSchema, StartVotingFormValues } from "@/schemas/startVoting";
import { IElection } from "@/types";
import GovernanceModal from "../shared/GovernanceModal";
import GovernanceFieldLabel from "../shared/GovernanceFieldLabel";
import { ModalCancelButton, ModalSubmitButton } from "../shared/ModalButtons";
import {
  MODAL_FIELD_CLASS,
  MODAL_FORM_CLASS,
  MODAL_PICKER_CLASS,
  MODAL_TEXTAREA_CLASS,
} from "../shared/governanceStyles";
import {
  VOTING_DURATION_OPTIONS,
  getStartVotingDefaultValues,
} from "./electionConstants";
import BallotStructureSummary from "./BallotStructureSummary";
import QuorumSlider from "./QuorumSlider";
// import dayjs from "dayjs";
// import { useStartVotingMutation } from "@/redux/features/governance/governanceApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

const FORM_ID = "start-voting-form";

const checkboxCardClassName =
  "rounded-xl border border-white/15 bg-[#0b1324] px-3.5 py-2.5 [&_[data-slot=field-content]]:gap-0";

const CheckboxDescription: React.FC<{ children: string }> = ({ children }) => (
  <span className="text-[10px] font-normal text-slate-400">{children}</span>
);

interface StartVotingModalProps {
  election: IElection;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess?: () => void;
}

const StartVotingModal: React.FC<StartVotingModalProps> = ({
  election,
  open,
  onOpenChange,
  onSuccess,
}) => {
  const form = useForm<StartVotingFormValues>({
    resolver: zodResolver(startVotingSchema),
    defaultValues: getStartVotingDefaultValues(election.title, election.requiredQuorumPercent),
  });

  // TODO: wire to useStartVotingMutation once the endpoint exists.
  // const [startVoting] = useStartVotingMutation();
  //
  // const onSubmit = async (values: StartVotingFormValues) => {
  //   const res = await tryCatchWrapper(
  //     startVoting,
  //     {
  //       params: { id: election._id },
  //       body: {
  //         title: values.title,
  //         durationPreset: values.durationPreset,
  //         closesAt: dayjs(values.closeDate)
  //           .hour(values.closeTime.getHours())
  //           .minute(values.closeTime.getMinutes())
  //           .second(0)
  //           .toISOString(),
  //         minimumQuorumPercent: values.minimumQuorumPercent,
  //         resetBallots: values.resetBallots,
  //         sendUrgentNotice: values.sendUrgentNotice,
  //         announcementMessage: values.announcementMessage,
  //       },
  //     },
  //     {
  //       toastLoadingMessage: "Launching electronic voting...",
  //       toastSuccessMessage: "Voting session is now live",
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
      title="Start Electronic Voting Session"
      subtitle="Launch certified ballot voting for registered lot proprietors"
      icon={
        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-emerald-900/70 text-emerald-400">
          <Play className="size-4 fill-current" />
        </span>
      }
      footer={
        <>
          <ModalCancelButton onClick={() => handleOpenChange(false)} />
          <ModalSubmitButton formId={FORM_ID} disabled={form.formState.isSubmitting}>
            <Play className="size-3 fill-current" />
            Launch Voting Now
          </ModalSubmitButton>
        </>
      }
    >
      <ReuseableForm id={FORM_ID} form={form} onSubmit={onSubmit} className={MODAL_FORM_CLASS}>
        <FormInput
          control={form.control}
          name="title"
          label={<GovernanceFieldLabel>Election Title</GovernanceFieldLabel>}
          inputClassName={MODAL_FIELD_CLASS}
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FormSelect
            control={form.control}
            name="durationPreset"
            label={<GovernanceFieldLabel>Voting Duration Preset</GovernanceFieldLabel>}
            triggerClassName={MODAL_FIELD_CLASS}
          >
            {VOTING_DURATION_OPTIONS.map((option) => (
              <SelectItem key={option} value={option}>
                {option}
              </SelectItem>
            ))}
          </FormSelect>

          <div className="space-y-0.5">
            <GovernanceFieldLabel>Polls Close Date &amp; Time</GovernanceFieldLabel>
            <div className="flex items-start gap-2">
              <FormDatePicker
                control={form.control}
                name="closeDate"
                className="min-w-0 flex-1"
                formatString="dd-MMM-yyyy"
                showIcon={false}
                triggerClassName={MODAL_PICKER_CLASS}
              />
              <FormTimePicker
                control={form.control}
                name="closeTime"
                className="w-28 shrink-0"
                triggerClassName={MODAL_PICKER_CLASS}
              />
            </div>
          </div>
        </div>

        <QuorumSlider control={form.control} eligibleLots={election.eligibleLots} />

        <BallotStructureSummary election={election} />

        <FormCheckbox
          control={form.control}
          name="resetBallots"
          className={checkboxCardClassName}
          label={<GovernanceFieldLabel>Reset Ballots &amp; Vote Tallies to Zero</GovernanceFieldLabel>}
          description={
            <CheckboxDescription>
              Clear existing demo votes and lot ballots to begin a brand new tally cycle.
            </CheckboxDescription>
          }
        />

        <FormCheckbox
          control={form.control}
          name="sendUrgentNotice"
          className={checkboxCardClassName}
          label={
            <GovernanceFieldLabel>
              {`Send Urgent Notice to All ${election.eligibleLots} Registered Lots`}
            </GovernanceFieldLabel>
          }
          description={
            <CheckboxDescription>
              Dispatches app push notification, SMS, and email blast with the direct ballot voting link.
            </CheckboxDescription>
          }
        />

        <FormTextarea
          control={form.control}
          name="announcementMessage"
          label={<GovernanceFieldLabel>Broadcast Announcement Message</GovernanceFieldLabel>}
          inputClassName={cn(MODAL_TEXTAREA_CLASS, "min-h-[70px]!")}
        />
      </ReuseableForm>
    </GovernanceModal>
  );
};

export default StartVotingModal;
