import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { UserCog } from "lucide-react";
import ReuseableModal from "@/Components/ui/CustomUi/ReuseableModal";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import { assignVendorSchema, AssignVendorFormValues } from "@/schemas/createWorkOrder";
import { useAssignWorkOrderVendorMutation } from "@/redux/features/maintenance/maintenanceApi";
import tryCatchWrapper from "@/utils/tryCatchWrapper";
import VendorSelectField from "./VendorSelectField";

const DEFAULT_VALUES: AssignVendorFormValues = { vendorId: "" };

interface AssignVendorModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  workOrderId: number;
  ticketNumber: string;
  issueTitle: string;
}

const AssignVendorModal: React.FC<AssignVendorModalProps> = ({
  open,
  onOpenChange,
  workOrderId,
  ticketNumber,
  issueTitle,
}) => {
  const form = useForm<AssignVendorFormValues>({
    resolver: zodResolver(assignVendorSchema),
    defaultValues: DEFAULT_VALUES,
  });
  const [assignVendor, { isLoading }] = useAssignWorkOrderVendorMutation();

  const handleOpenChange = (next: boolean) => {
    if (!next) form.reset(DEFAULT_VALUES);
    onOpenChange(next);
  };

  // POST /v1/work-orders/:id/assign-vendor (form-data)
  const onSubmit = async (values: AssignVendorFormValues) => {
    const formData = new FormData();
    formData.append("vendor_id", values.vendorId);

    const res = await tryCatchWrapper(
      assignVendor,
      { params: { id: workOrderId }, body: formData },
      { toastLoadingMessage: "Assigning vendor..." }
    );
    if (res?.success) handleOpenChange(false);
  };

  return (
    <ReuseableModal
      open={open}
      onOpenChange={handleOpenChange}
      title=""
      className="bg-[#0c1322] border-white/10 text-white max-w-md p-6 rounded-2xl"
      showCloseButton={false}
      headerClassName="hidden"
      bodyClassName="py-0 px-0"
    >
      <div className="flex flex-col gap-5">
        <div>
          <div className="flex items-center gap-2">
            <UserCog className="size-5 text-[#a855f7]" />
            <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight">
              Assign Contractor Vendor
            </h2>
          </div>
          <p className="text-xs text-[#9fb3cf] mt-1.5 leading-relaxed">
            <span className="font-mono text-slate-300">{ticketNumber}</span> · {issueTitle}
          </p>
        </div>

        <ReuseableForm form={form} onSubmit={onSubmit} className="space-y-4">
          <VendorSelectField
            control={form.control}
            name="vendorId"
            label={<span className="text-xs font-semibold text-[#9fb3cf]">Active Vendor</span>}
            placeholder="Select vendor"
            triggerClassName="bg-[#080d19] border-white/10 text-white rounded-xl text-xs sm:text-sm h-10"
          />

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
              disabled={isLoading}
              className="bg-[#a855f7] hover:bg-[#9333ea] text-white px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer shadow-md shadow-purple-950/30 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isLoading ? "Assigning..." : "Assign Vendor"}
            </button>
          </div>
        </ReuseableForm>
      </div>
    </ReuseableModal>
  );
};

export default AssignVendorModal;
