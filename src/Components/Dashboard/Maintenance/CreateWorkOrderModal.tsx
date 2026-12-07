import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CloudUpload, Wrench } from "lucide-react";
import ReuseableModal from "@/Components/ui/CustomUi/ReuseableModal";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import {
  FormInput,
  FormSelect,
  FormTextarea,
  FormUpload,
} from "@/Components/ui/CustomUi/ReuseForm/Form";
import { SelectItem } from "@/Components/ui/select";
import {
  createWorkOrderSchema,
  CreateWorkOrderFormValues,
  WORK_ORDER_ATTACHMENTS_ACCEPT,
  WORK_ORDER_ATTACHMENTS_MAX_FILES,
  WORK_ORDER_ATTACHMENTS_MAX_SIZE_MB,
} from "@/schemas/createWorkOrder";
import {
  RESIDENT_DROPZONE_CLASS,
  RESIDENT_DROPZONE_STYLE,
  RESIDENT_UPLOAD_ITEM_CLASS,
} from "@/Components/Dashboard/Households/householdStyles";
import { useAddWorkOrderMutation } from "@/redux/features/maintenance/maintenanceApi";
import useUserData from "@/hooks/useUserData";
import tryCatchWrapper from "@/utils/tryCatchWrapper";
import ResidentSelectField from "./ResidentSelectField";
import VendorSelectField from "./VendorSelectField";
import { WORK_ORDER_CATEGORIES, WORK_ORDER_PRIORITIES } from "./workOrderDisplay";

const DEFAULT_VALUES: CreateWorkOrderFormValues = {
  issueTitle: "",
  category: WORK_ORDER_CATEGORIES[0],
  priority: "medium",
  location: "",
  residentId: "",
  vendorId: "",
  description: "",
  attachments: [],
};

interface CreateWorkOrderModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess?: () => void;
}

const CreateWorkOrderModal: React.FC<CreateWorkOrderModalProps> = ({
  open,
  onOpenChange,
  onSuccess,
}) => {
  const form = useForm<CreateWorkOrderFormValues>({
    resolver: zodResolver(createWorkOrderSchema),
    defaultValues: DEFAULT_VALUES,
  });

  const user = useUserData();
  const communityId = user?.communityId ?? null;
  const [addWorkOrder, { isLoading }] = useAddWorkOrderMutation();

  const handleOpenChange = (next: boolean) => {
    if (!next) {
      form.getValues("attachments").forEach(({ preview }) => URL.revokeObjectURL(preview));
      form.reset(DEFAULT_VALUES);
    }
    onOpenChange(next);
  };

  // POST /v1/work-orders (form-data)
  const onSubmit = async (values: CreateWorkOrderFormValues) => {
    const formData = new FormData();
    formData.append("community_id", String(communityId ?? ""));
    formData.append("user_id", user?.userId ?? "");
    formData.append("resident_id", values.residentId);
    if (values.vendorId) formData.append("vendor_id", values.vendorId);
    formData.append("category", values.category);
    formData.append("issue_title", values.issueTitle);
    formData.append("description", values.description);
    formData.append("priority", values.priority);
    formData.append("location_details", values.location);
    values.attachments.forEach(({ file }) => formData.append("attachments[]", file));

    const res = await tryCatchWrapper(
      addWorkOrder,
      { body: formData },
      { toastLoadingMessage: "Creating work order..." }
    );
    if (res?.success) {
      handleOpenChange(false);
      onSuccess?.();
    }
  };

  return (
    <ReuseableModal
      open={open}
      onOpenChange={handleOpenChange}
      title=""
      className="bg-[#0c1322] border-white/10 text-white max-w-lg p-6 rounded-2xl"
      showCloseButton={false}
      headerClassName="hidden"
      bodyClassName="py-0 px-0"
    >
      <div className="flex flex-col gap-5">
        {/* Modal Header */}
        <div className="flex items-center gap-2">
          <Wrench className="size-5 text-[#a855f7]" />
          <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight">
            Create Facilities Work Order
          </h2>
        </div>

        {/* Reuseable Form */}
        <ReuseableForm form={form} onSubmit={onSubmit} className="space-y-4">
          {/* Issue Title */}
          <FormInput
            control={form.control}
            name="issueTitle"
            label={<span className="text-xs font-semibold text-[#9fb3cf]">Issue Title</span>}
            placeholder="e.g. Boulevard Solar Light #14 Flickering"
            inputClassName="bg-[#080d19]! border-white/10! text-white! rounded-xl! text-xs! sm:text-sm! py-2.5!"
          />

          {/* Category & Priority Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormSelect
              control={form.control}
              name="category"
              label={<span className="text-xs font-semibold text-[#9fb3cf]">Category</span>}
              placeholder="Select Category"
              triggerClassName="bg-[#080d19]! border-white/10! text-white! rounded-xl! text-xs! sm:text-sm! h-10!"
            >
              {WORK_ORDER_CATEGORIES.map((category) => (
                <SelectItem key={category} value={category}>
                  {category}
                </SelectItem>
              ))}
            </FormSelect>

            <FormSelect
              control={form.control}
              name="priority"
              label={<span className="text-xs font-semibold text-[#9fb3cf]">Priority</span>}
              placeholder="Select Priority"
              triggerClassName="bg-[#080d19]! border-white/10! text-white! rounded-xl! text-xs! sm:text-sm! h-10!"
            >
              {WORK_ORDER_PRIORITIES.map((priority) => (
                <SelectItem key={priority.value} value={priority.value}>
                  {priority.label}
                </SelectItem>
              ))}
            </FormSelect>
          </div>

          {/* Location Details */}
          <FormInput
            control={form.control}
            name="location"
            label={<span className="text-xs font-semibold text-[#9fb3cf]">Location Details</span>}
            placeholder="Palm Crescent Phase 2"
            inputClassName="bg-[#080d19]! border-white/10! text-white! rounded-xl! text-xs! sm:text-sm! py-2.5!"
          />

          {/* Resident & Vendor (searchable, paged API lists) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <ResidentSelectField
              control={form.control}
              name="residentId"
              label={<span className="text-xs font-semibold text-[#9fb3cf]">Resident</span>}
              placeholder="Select resident"
              triggerClassName="bg-[#080d19] border-white/10 text-white rounded-xl text-xs sm:text-sm h-10"
            />

            <VendorSelectField
              control={form.control}
              name="vendorId"
              label={<span className="text-xs font-semibold text-[#9fb3cf]">Contractor Vendor (optional)</span>}
              placeholder="Assign later"
              triggerClassName="bg-[#080d19] border-white/10 text-white rounded-xl text-xs sm:text-sm h-10"
            />
          </div>

          {/* Description & Access Instructions */}
          <FormTextarea
            control={form.control}
            name="description"
            label={<span className="text-xs font-semibold text-[#9fb3cf]">Description &amp; Access Instructions</span>}
            placeholder="Describe the failure, required trade, and preferred contractor access time..."
            inputClassName="bg-[#080d19]! border-white/10! text-white! rounded-xl! text-xs! sm:text-sm! min-h-24!"
          />

          {/* Photo attachments */}
          <FormUpload
            control={form.control}
            name="attachments"
            label={
              <span className="text-xs font-semibold text-[#9fb3cf]">
                Photos (optional, max {WORK_ORDER_ATTACHMENTS_MAX_FILES})
              </span>
            }
            maxFiles={WORK_ORDER_ATTACHMENTS_MAX_FILES}
            maxSizeMB={WORK_ORDER_ATTACHMENTS_MAX_SIZE_MB}
            accept={WORK_ORDER_ATTACHMENTS_ACCEPT}
            triggerClassName={RESIDENT_DROPZONE_CLASS}
            triggerStyle={RESIDENT_DROPZONE_STYLE}
            itemClassName={RESIDENT_UPLOAD_ITEM_CLASS}
            icon={<CloudUpload className="mb-1 size-6 text-[#a3a3a8]" strokeWidth={1.5} />}
            title={<p className="text-[13px] leading-4.5 text-[#bfbfbf]">Tap or Drag to attach photos</p>}
            description={
              <p className="mt-0.75 text-xs leading-4.5 text-[#909097]">
                JPG, PNG or WEBP (Up to {WORK_ORDER_ATTACHMENTS_MAX_SIZE_MB}MB)
              </p>
            }
          />

          {/* Footer Actions */}
          <div className="flex items-center justify-end gap-3 pt-3 border-t border-white/5">
            <button
              type="button"
              onClick={() => handleOpenChange(false)}
              className="text-xs sm:text-sm text-[#9fb3cf] hover:text-white px-4 py-2 rounded-xl transition-colors cursor-pointer"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={isLoading || communityId == null}
              className="bg-[#a855f7] hover:bg-[#9333ea] text-white px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer shadow-md shadow-purple-950/30 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isLoading ? "Submitting..." : "Submit Work Order"}
            </button>
          </div>
        </ReuseableForm>
      </div>
    </ReuseableModal>
  );
};

export default CreateWorkOrderModal;

