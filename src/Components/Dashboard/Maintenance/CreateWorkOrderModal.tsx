import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Wrench } from "lucide-react";
import ReuseableModal from "@/Components/ui/CustomUi/ReuseableModal";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import {
  FormInput,
  FormSelect,
  FormTextarea,
} from "@/Components/ui/CustomUi/ReuseForm/Form";
import { SelectItem } from "@/Components/ui/select";
import { createWorkOrderSchema, CreateWorkOrderFormValues } from "@/schemas/createWorkOrder";
import ResidentSelectField from "./ResidentSelectField";
// import { useCreateWorkOrderMutation } from "@/redux/features/maintenance/maintenanceApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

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
    defaultValues: {
      issueTitle: "",
      category: "Lighting",
      priority: "Medium Priority",
      location: "",
      residentId: "",
      description: "",
    },
  });

  // TODO: wire to useCreateWorkOrderMutation once the endpoint exists.
  /*
  const [createWorkOrder, { isLoading }] = useCreateWorkOrderMutation();

  const onSubmit = async (values: CreateWorkOrderFormValues) => {
    const res = await tryCatchWrapper(
      createWorkOrder,
      {
        body: {
          issueTitle: values.issueTitle,
          category: values.category,
          priority: values.priority,
          location: values.location,
          residentId: Number(values.residentId),
          description: values.description,
        },
      },
      {
        toastLoadingMessage: "Creating work order...",
        toastSuccessMessage: "Work order created successfully",
      }
    );
    if (res?.success) {
      form.reset();
      onOpenChange(false);
      onSuccess?.();
    }
  };
  */

  const onSubmit = (_values: CreateWorkOrderFormValues) => {
    // Design phase fallback
    form.reset();
    onOpenChange(false);
    onSuccess?.();
  };

  return (
    <ReuseableModal
      open={open}
      onOpenChange={onOpenChange}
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
              <SelectItem value="Lighting">Lighting</SelectItem>
              <SelectItem value="Gate & Access Barrier">Gate &amp; Access Barrier</SelectItem>
              <SelectItem value="Water & Plumbing">Water &amp; Plumbing</SelectItem>
              <SelectItem value="Electrical">Electrical</SelectItem>
              <SelectItem value="Grounds & Landscaping">Grounds &amp; Landscaping</SelectItem>
            </FormSelect>

            <FormSelect
              control={form.control}
              name="priority"
              label={<span className="text-xs font-semibold text-[#9fb3cf]">Priority</span>}
              placeholder="Select Priority"
              triggerClassName="bg-[#080d19]! border-white/10! text-white! rounded-xl! text-xs! sm:text-sm! h-10!"
            >
              <SelectItem value="Low Priority">Low Priority</SelectItem>
              <SelectItem value="Medium Priority">Medium Priority</SelectItem>
              <SelectItem value="High Priority">High Priority</SelectItem>
              <SelectItem value="Critical Emergency">Critical Emergency</SelectItem>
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

          {/* Resident (from GET /v1/resident, searchable) */}
          <ResidentSelectField
            control={form.control}
            name="residentId"
            label={<span className="text-xs font-semibold text-[#9fb3cf]">Resident</span>}
            placeholder="Select resident"
            triggerClassName="bg-[#080d19] border-white/10 text-white rounded-xl text-xs sm:text-sm h-10"
          />

          {/* Description & Access Instructions */}
          <FormTextarea
            control={form.control}
            name="description"
            label={<span className="text-xs font-semibold text-[#9fb3cf]">Description &amp; Access Instructions</span>}
            placeholder="Describe the failure, required trade, and preferred contractor access time..."
            inputClassName="bg-[#080d19]! border-white/10! text-white! rounded-xl! text-xs! sm:text-sm! min-h-24!"
          />

          {/* Footer Actions */}
          <div className="flex items-center justify-end gap-3 pt-3 border-t border-white/5">
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              className="text-xs sm:text-sm text-[#9fb3cf] hover:text-white px-4 py-2 rounded-xl transition-colors cursor-pointer"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="bg-[#a855f7] hover:bg-[#9333ea] text-white px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer shadow-md shadow-purple-950/30"
            >
              Submit Work Order
            </button>
          </div>
        </ReuseableForm>
      </div>
    </ReuseableModal>
  );
};

export default CreateWorkOrderModal;

