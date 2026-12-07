import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Upload } from "lucide-react";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import {
  FormBase,
  FormDatePicker,
  FormInput,
  FormTextarea,
  FormTimePicker,
  FormUpload,
} from "@/Components/ui/CustomUi/ReuseForm/Form";
import { Skeleton } from "@/Components/ui/skeleton";
import { Switch } from "@/Components/ui/switch";
import { composeNoticeSchema, ComposeNoticeFormValues } from "@/schemas/composeNotice";
import {
  GOVERNANCE_DOCUMENT_ACCEPT,
  GOVERNANCE_DOCUMENT_MAX_SIZE_MB,
} from "@/schemas/uploadDocument";
import {
  useAddNoticeMutation,
  useGetNoticeDetailsQuery,
  useUpdateNoticeMutation,
} from "@/redux/features/governance/governanceApi";
import useUserData from "@/hooks/useUserData";
import tryCatchWrapper from "@/utils/tryCatchWrapper";
import GovernanceModal from "../shared/GovernanceModal";
import GovernanceFieldLabel from "../shared/GovernanceFieldLabel";
import { ModalCancelButton, ModalSubmitButton } from "../shared/ModalButtons";
import AttachmentPreviewLink from "../shared/AttachmentPreviewLink";
import {
  MODAL_FIELD_CLASS,
  MODAL_FORM_CLASS,
  MODAL_PICKER_CLASS,
  MODAL_TEXTAREA_CLASS,
} from "../shared/governanceStyles";
import TargetPhasesField from "./TargetPhasesField";
import {
  buildNoticeFormData,
  COMPOSE_NOTICE_DEFAULT_VALUES,
  noticeToFormValues,
} from "./noticeConstants";

const FORM_ID = "compose-notice-form";

interface ComposeNoticeModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Set to edit that notice; leave out to compose a new one. */
  noticeId?: number | null;
  onSuccess?: () => void;
}

const ComposeNoticeModal: React.FC<ComposeNoticeModalProps> = ({
  open,
  onOpenChange,
  noticeId,
  onSuccess,
}) => {
  const isEdit = noticeId != null;
  const communityId = useUserData()?.communityId ?? null;

  const form = useForm<ComposeNoticeFormValues>({
    resolver: zodResolver(composeNoticeSchema),
    defaultValues: COMPOSE_NOTICE_DEFAULT_VALUES,
  });

  // GET /v1/notices/:id (edit only)
  const { data: detailsData, isFetching: isDetailsLoading } = useGetNoticeDetailsQuery(noticeId ?? 0, {
    skip: !open || !isEdit,
    refetchOnMountOrArgChange: true,
  });
  const current = isEdit ? detailsData?.data : undefined;

  useEffect(() => {
    if (open && current) form.reset(noticeToFormValues(current));
  }, [open, current, form]);

  const [addNotice, { isLoading: isAdding }] = useAddNoticeMutation();
  const [updateNotice, { isLoading: isUpdating }] = useUpdateNoticeMutation();
  const isSaving = isAdding || isUpdating;

  const handleOpenChange = (next: boolean) => {
    if (!next) {
      (form.getValues("attachment") ?? []).forEach(({ preview }) => URL.revokeObjectURL(preview));
      form.reset(COMPOSE_NOTICE_DEFAULT_VALUES);
    }
    onOpenChange(next);
  };

  // POST /v1/notices, or POST /v1/notices/:id with _method=PUT (form-data)
  const onSubmit = async (values: ComposeNoticeFormValues) => {
    if (communityId == null) return;
    const formData = buildNoticeFormData(values, communityId);

    let res;
    if (isEdit) {
      formData.append("_method", "PUT");
      res = await tryCatchWrapper(
        updateNotice,
        { params: { id: noticeId }, body: formData },
        { toastLoadingMessage: "Saving notice..." }
      );
    } else {
      res = await tryCatchWrapper(addNotice, { body: formData }, { toastLoadingMessage: "Publishing notice..." });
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
      title={isEdit ? "Edit Community Notice" : "Compose Community Notice"}
      titleClassName="text-amber-400"
      maxWidth="sm:max-w-[560px]"
      footer={
        <>
          <ModalCancelButton onClick={() => handleOpenChange(false)} />
          <ModalSubmitButton
            formId={FORM_ID}
            disabled={isSaving || communityId == null || (isEdit && !current)}
            className="bg-orange-500 hover:bg-orange-600"
          >
            {isSaving ? "Saving..." : isEdit ? "Save Changes" : "Publish Notice"}
          </ModalSubmitButton>
        </>
      }
    >
      {isEdit && !current && isDetailsLoading ? (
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
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-[1fr_2fr]">
            <FormInput
              control={form.control}
              name="noticeType"
              label={<GovernanceFieldLabel required>Notice Type</GovernanceFieldLabel>}
              placeholder="e.g. Maintenance"
              inputClassName={MODAL_FIELD_CLASS}
            />
            <FormInput
              control={form.control}
              name="title"
              label={<GovernanceFieldLabel required>Notice Title</GovernanceFieldLabel>}
              placeholder="e.g. Mandatory Boil Water Notice Following Main Line Repairs"
              inputClassName={MODAL_FIELD_CLASS}
            />
          </div>

          <FormTextarea
            control={form.control}
            name="description"
            label={<GovernanceFieldLabel required>Description</GovernanceFieldLabel>}
            placeholder="Provide comprehensive details, precautions, and instructions for residents..."
            inputClassName={MODAL_TEXTAREA_CLASS}
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <FormDatePicker
              control={form.control}
              name="affectedDate"
              label={<GovernanceFieldLabel required>Affected Date</GovernanceFieldLabel>}
              placeholder="Pick a date"
              formatString="MM/dd/yyyy"
              showIcon={false}
              triggerClassName={MODAL_PICKER_CLASS}
            />

            <div className="space-y-0.5">
              <GovernanceFieldLabel required>Affected Time</GovernanceFieldLabel>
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
          </div>

          <FormInput
            control={form.control}
            name="location"
            label={<GovernanceFieldLabel required>Location</GovernanceFieldLabel>}
            placeholder="e.g. Phase 2 main water line, Orchid Way"
            inputClassName={MODAL_FIELD_CLASS}
          />

          <FormTextarea
            control={form.control}
            name="reason"
            label={<GovernanceFieldLabel required>Reason</GovernanceFieldLabel>}
            placeholder="Why is this happening?"
            inputClassName={`${MODAL_TEXTAREA_CLASS} min-h-[64px]!`}
          />

          <TargetPhasesField control={form.control} />

          <FormBase control={form.control} name="isImportant">
            {({ value, onChange, id }) => (
              <label
                htmlFor={id}
                className="flex cursor-pointer items-center justify-between gap-4 rounded-lg border border-white/15 bg-[#0b1324] px-3 py-2.5"
              >
                <span>
                  <span className="block text-[13px] font-semibold text-white">Mark as Important</span>
                  <span className="block text-[11px] text-slate-400">
                    Shows the IMPORTANT tag on the notice.
                  </span>
                </span>
                <Switch
                  id={id}
                  checked={Boolean(value)}
                  onCheckedChange={onChange}
                  className="cursor-pointer data-[state=checked]:bg-amber-500 data-[state=unchecked]:bg-white/15"
                />
              </label>
            )}
          </FormBase>

          {current?.attachment && (
            <AttachmentPreviewLink url={current.attachment} title="Notice Attachment" label="Current attachment:" />
          )}

          <FormUpload
            control={form.control}
            name="attachment"
            label={
              <GovernanceFieldLabel>
                {current?.attachment ? "Replace Attachment (optional)" : "Attachment (optional)"}
              </GovernanceFieldLabel>
            }
            maxFiles={1}
            accept={GOVERNANCE_DOCUMENT_ACCEPT}
            maxSizeMB={GOVERNANCE_DOCUMENT_MAX_SIZE_MB}
            triggerClassName="h-[96px] w-full gap-0 rounded-lg border-[1.5px] border-dashed border-white/15 bg-[#0b1324] p-0 hover:border-amber-500 hover:bg-[#0e1730] data-[dragging=true]:border-amber-500"
            itemClassName="w-full justify-start rounded-lg border-white/15 bg-[#0b1324] text-white"
            icon={<Upload className="mb-2 size-5 text-amber-400" strokeWidth={2.2} />}
            title={<span className="text-xs font-semibold text-white">Drop a file here or click to browse</span>}
            description={
              <span className="mt-1 text-[11px] text-slate-400">
                PDF, Word, Excel or image (up to {GOVERNANCE_DOCUMENT_MAX_SIZE_MB}MB)
              </span>
            }
          />
        </ReuseableForm>
      )}
    </GovernanceModal>
  );
};

export default ComposeNoticeModal;
