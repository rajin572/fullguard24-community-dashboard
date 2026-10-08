import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import {
  FormDatePicker,
  FormInput,
  FormSelect,
  FormTextarea,
  FormTimePicker,
} from "@/Components/ui/CustomUi/ReuseForm/Form";
import { SelectItem } from "@/Components/ui/select";
import {
  scheduleMeetingSchema,
  ScheduleMeetingFormValues,
} from "@/schemas/scheduleMeeting";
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
  MEETING_CLASSIFICATION_OPTIONS,
  SCHEDULE_MEETING_DEFAULT_VALUES,
} from "./meetingConstants";
// import dayjs from "dayjs";
// import { useCreateMeetingMutation } from "@/redux/features/governance/governanceApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";
// import { MeetingClassification } from "@/types";

const FORM_ID = "schedule-meeting-form";

interface ScheduleMeetingModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess?: () => void;
}

const ScheduleMeetingModal: React.FC<ScheduleMeetingModalProps> = ({
  open,
  onOpenChange,
  onSuccess,
}) => {
  const form = useForm<ScheduleMeetingFormValues>({
    resolver: zodResolver(scheduleMeetingSchema),
    defaultValues: SCHEDULE_MEETING_DEFAULT_VALUES,
  });

  // TODO: wire to useCreateMeetingMutation once the endpoint exists.
  // const [createMeeting] = useCreateMeetingMutation();
  //
  // const toDateTime = (date: Date, time: Date) =>
  //   dayjs(date).hour(time.getHours()).minute(time.getMinutes()).second(0).toISOString();
  //
  // const onSubmit = async (values: ScheduleMeetingFormValues) => {
  //   const res = await tryCatchWrapper(
  //     createMeeting,
  //     {
  //       body: {
  //         title: values.title,
  //         classification: values.classification as MeetingClassification,
  //         startsAt: toDateTime(values.date, values.startTime),
  //         endsAt: toDateTime(values.date, values.endTime),
  //         venue: values.venue,
  //         agenda: values.agenda.split("\n").map((item) => item.trim()).filter(Boolean),
  //       },
  //     },
  //     {
  //       toastLoadingMessage: "Publishing meeting...",
  //       toastSuccessMessage: "Meeting published and invites sent",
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
      title="Schedule Community Meeting or AGM"
      footer={
        <>
          <ModalCancelButton onClick={() => handleOpenChange(false)} />
          <ModalSubmitButton formId={FORM_ID} disabled={form.formState.isSubmitting}>
            Publish Meeting &amp; Send Invites
          </ModalSubmitButton>
        </>
      }
    >
      <ReuseableForm id={FORM_ID} form={form} onSubmit={onSubmit} className={MODAL_FORM_CLASS}>
        <FormInput
          control={form.control}
          name="title"
          label={<GovernanceFieldLabel required>Meeting Title</GovernanceFieldLabel>}
          placeholder="e.g. Town Hall on Solar Streetlighting & CCTV Upgrades"
          inputClassName={MODAL_FIELD_CLASS}
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FormSelect
            control={form.control}
            name="classification"
            label={<GovernanceFieldLabel>Meeting Classification</GovernanceFieldLabel>}
            triggerClassName={MODAL_FIELD_CLASS}
          >
            {MEETING_CLASSIFICATION_OPTIONS.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </FormSelect>

          <FormDatePicker
            control={form.control}
            name="date"
            label={<GovernanceFieldLabel>Date</GovernanceFieldLabel>}
            formatString="MM/dd/yyyy"
            showIcon={false}
            triggerClassName={MODAL_PICKER_CLASS}
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-0.5">
            <GovernanceFieldLabel>Time</GovernanceFieldLabel>
            <div className="flex items-start gap-2">
              <FormTimePicker
                control={form.control}
                name="startTime"
                className="min-w-0 flex-1"
                triggerClassName={MODAL_PICKER_CLASS}
              />
              <span className="pt-2.5 text-xs text-slate-400">–</span>
              <FormTimePicker
                control={form.control}
                name="endTime"
                className="min-w-0 flex-1"
                triggerClassName={MODAL_PICKER_CLASS}
              />
            </div>
          </div>

          <FormInput
            control={form.control}
            name="venue"
            label={<GovernanceFieldLabel>Location / Venue</GovernanceFieldLabel>}
            placeholder="Community Clubhouse & Zoom Livestream"
            inputClassName={MODAL_FIELD_CLASS}
          />
        </div>

        <FormTextarea
          control={form.control}
          name="agenda"
          label={<GovernanceFieldLabel>Agenda Items (One per line)</GovernanceFieldLabel>}
          placeholder="1. Call to Order & Quorum Check"
          inputClassName={MODAL_TEXTAREA_CLASS}
        />
      </ReuseableForm>
    </GovernanceModal>
  );
};

export default ScheduleMeetingModal;
