import { useEffect, useMemo, useState } from "react";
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
import { Skeleton } from "@/Components/ui/skeleton";
import { buildScheduleMeetingSchema, ScheduleMeetingFormValues } from "@/schemas/scheduleMeeting";
import {
  useAddMeetingMutation,
  useGetMeetingDetailsQuery,
  useUpdateMeetingMutation,
} from "@/redux/features/governance/governanceApi";
import { apiErrorMessage } from "@/Components/Dashboard/Households/residentDisplay";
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
import {
  buildMeetingFormData,
  meetingClassificationOptions,
  meetingToFormValues,
  SCHEDULE_MEETING_DEFAULT_VALUES,
} from "./meetingConstants";

const FORM_ID = "schedule-meeting-form";

interface ScheduleMeetingModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Set to edit that meeting; leave out to schedule a new one. */
  meetingId?: number | null;
  onSuccess?: () => void;
}

const ScheduleMeetingModal: React.FC<ScheduleMeetingModalProps> = ({
  open,
  onOpenChange,
  meetingId,
  onSuccess,
}) => {
  const isEdit = meetingId != null;
  const communityId = useUserData()?.communityId ?? null;

  const schema = useMemo(() => buildScheduleMeetingSchema({ allowPastDate: isEdit }), [isEdit]);
  const form = useForm<ScheduleMeetingFormValues>({
    resolver: zodResolver(schema),
    defaultValues: SCHEDULE_MEETING_DEFAULT_VALUES,
  });

  // GET /v1/meetings/:id (edit only)
  const { data: detailsData, isError: isDetailsError, error: detailsError } = useGetMeetingDetailsQuery(meetingId ?? 0, {
    skip: !open || !isEdit,
    refetchOnMountOrArgChange: true,
  });
  const current = isEdit ? detailsData?.data : undefined;

  // The form mounts only after the saved values are in: a Radix Select that mounts while its value
  // is being reset clears itself to "".
  const [isPrefilled, setIsPrefilled] = useState(false);
  useEffect(() => {
    if (open && current) {
      form.reset(meetingToFormValues(current));
      setIsPrefilled(true);
    }
  }, [open, current, form]);

  const [addMeeting, { isLoading: isAdding }] = useAddMeetingMutation();
  const [updateMeeting, { isLoading: isUpdating }] = useUpdateMeetingMutation();
  const isSaving = isAdding || isUpdating;

  const handleOpenChange = (next: boolean) => {
    if (!next) {
      form.reset(SCHEDULE_MEETING_DEFAULT_VALUES);
      setIsPrefilled(false);
    }
    onOpenChange(next);
  };

  // POST /v1/meetings, or POST /v1/meetings/:id with _method=PUT (form-data)
  const onSubmit = async (values: ScheduleMeetingFormValues) => {
    if (communityId == null) return;
    const formData = buildMeetingFormData(values, communityId);

    let res;
    if (isEdit) {
      formData.append("_method", "PUT");
      res = await tryCatchWrapper(
        updateMeeting,
        { params: { id: meetingId }, body: formData },
        { toastLoadingMessage: "Saving meeting..." }
      );
    } else {
      res = await tryCatchWrapper(addMeeting, { body: formData }, { toastLoadingMessage: "Publishing meeting..." });
    }

    if (res?.success) {
      handleOpenChange(false);
      onSuccess?.();
    }
  };

  return (
    <GovernanceModal
      open={open}
      onOpenChange={handleOpenChange}
      title={isEdit ? "Edit Community Meeting" : "Schedule Community Meeting or AGM"}
      footer={
        <>
          <ModalCancelButton onClick={() => handleOpenChange(false)} />
          <ModalSubmitButton formId={FORM_ID} disabled={isSaving || communityId == null || (isEdit && !isPrefilled)}>
            {isSaving ? "Saving..." : isEdit ? "Save Changes" : "Publish Meeting"}
          </ModalSubmitButton>
        </>
      }
    >
      {isEdit && !isPrefilled && isDetailsError ? (
        <p className="py-6 text-center text-sm text-red-300">
          {apiErrorMessage(detailsError, "Couldn't load this meeting.")}
        </p>
      ) : isEdit && !isPrefilled ? (
        <div className="space-y-4 py-1">
          {[0, 1, 2, 3].map((row) => (
            <div key={row} className="space-y-2">
              <Skeleton className="h-4 w-28 bg-white/5" />
              <Skeleton className="h-10 w-full rounded-lg bg-white/5" />
            </div>
          ))}
          <Skeleton className="h-20 w-full rounded-lg bg-white/5" />
        </div>
      ) : (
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
              label={<GovernanceFieldLabel required>Meeting Classification</GovernanceFieldLabel>}
              triggerClassName={MODAL_FIELD_CLASS}
            >
              {meetingClassificationOptions(current?.meeting_classification).map((option) => (
                <SelectItem key={option} value={option}>
                  {option}
                </SelectItem>
              ))}
            </FormSelect>

            <FormDatePicker
              control={form.control}
              name="date"
              label={<GovernanceFieldLabel required>Date</GovernanceFieldLabel>}
              placeholder="Pick a date"
              formatString="MM/dd/yyyy"
              showIcon={false}
              triggerClassName={MODAL_PICKER_CLASS}
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-0.5">
              <GovernanceFieldLabel required>Time</GovernanceFieldLabel>
              <div className="flex items-start gap-2">
                <FormTimePicker
                  control={form.control}
                  name="startTime"
                  placeholder="Start"
                  className="min-w-0 flex-1"
                  triggerClassName={MODAL_PICKER_CLASS}
                />
                <span className="pt-2.5 text-xs text-slate-400">–</span>
                <FormTimePicker
                  control={form.control}
                  name="endTime"
                  placeholder="End"
                  className="min-w-0 flex-1"
                  triggerClassName={MODAL_PICKER_CLASS}
                />
              </div>
            </div>

            <FormInput
              control={form.control}
              name="venue"
              label={<GovernanceFieldLabel required>Location / Venue</GovernanceFieldLabel>}
              placeholder="Community Clubhouse & Zoom Livestream"
              inputClassName={MODAL_FIELD_CLASS}
            />
          </div>

          <FormInput
            control={form.control}
            name="meetingLink"
            type="url"
            label={<GovernanceFieldLabel>Zoom Meeting Link</GovernanceFieldLabel>}
            placeholder="https://zoom.us/j/1234567890"
            inputClassName={MODAL_FIELD_CLASS}
          />

          <FormTextarea
            control={form.control}
            name="agenda"
            label={<GovernanceFieldLabel required>Agenda Items (One per line)</GovernanceFieldLabel>}
            placeholder={"1. Call to Order & Quorum Check\n2. Review of Q3 Financial Report"}
            inputClassName={MODAL_TEXTAREA_CLASS}
          />
        </ReuseableForm>
      )}
    </GovernanceModal>
  );
};

export default ScheduleMeetingModal;
