import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Wrench } from "lucide-react";
import ReuseableModal from "@/Components/ui/CustomUi/ReuseableModal";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import { FormInput } from "@/Components/ui/CustomUi/ReuseForm/Form";
// import { useCreateContractorVendorMutation } from "@/redux/features/maintenance/maintenanceApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

const addVendorSchema = z.object({
  companyName: z.string().min(1, "Company name is required"),
  serviceCategory: z.string().min(1, "Service category is required"),
  contactPerson: z.string().min(1, "Contact person is required"),
  phone: z.string().min(1, "Phone is required"),
});

type FormValues = z.infer<typeof addVendorSchema>;

interface AddContractorModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess?: () => void;
}

const AddContractorModal: React.FC<AddContractorModalProps> = ({
  open,
  onOpenChange,
  onSuccess,
}) => {
  const form = useForm<FormValues>({
    resolver: zodResolver(addVendorSchema),
    defaultValues: {
      companyName: "",
      serviceCategory: "General Maintenance & Masonry",
      contactPerson: "",
      phone: "",
    },
  });

  // TODO: wire to useCreateContractorVendorMutation once the endpoint exists.
  /*
  const [createVendor, { isLoading }] = useCreateContractorVendorMutation();

  const onSubmit = async (values: FormValues) => {
    const res = await tryCatchWrapper(
      createVendor,
      {
        body: {
          companyName: values.companyName,
          serviceCategory: values.serviceCategory,
          contactPerson: values.contactPerson,
          phone: values.phone,
        },
      },
      {
        toastLoadingMessage: "Saving vendor...",
        toastSuccessMessage: "Vendor added successfully",
      }
    );
    if (res?.success) {
      form.reset();
      onOpenChange(false);
      onSuccess?.();
    }
  };
  */

  const onSubmit = (_values: FormValues) => {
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
            Add Contracted Trade Vendor
          </h2>
        </div>

        {/* Form using ReuseableForm */}
        <ReuseableForm form={form} onSubmit={onSubmit} className="space-y-4">
          {/* Company / Vendor Name */}
          <FormInput
            control={form.control}
            name="companyName"
            label={<span className="text-xs font-semibold text-[#9fb3cf]">Company / Vendor Name</span>}
            placeholder="e.g. Apex Security Barriers Ltd."
            inputClassName="bg-[#080d19]! border-white/10! text-white! rounded-xl! text-xs! sm:text-sm! py-2.5!"
          />

          {/* Service Category */}
          <FormInput
            control={form.control}
            name="serviceCategory"
            label={<span className="text-xs font-semibold text-[#9fb3cf]">Service Category</span>}
            placeholder="General Maintenance & Masonry"
            inputClassName="bg-[#080d19]! border-white/10! text-white! rounded-xl! text-xs! sm:text-sm! py-2.5!"
          />

          {/* Contact Person & Phone */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormInput
              control={form.control}
              name="contactPerson"
              label={<span className="text-xs font-semibold text-[#9fb3cf]">Contact Person</span>}
              placeholder="e.g. Mark Johnson"
              inputClassName="bg-[#080d19]! border-white/10! text-white! rounded-xl! text-xs! sm:text-sm! py-2.5!"
            />

            <FormInput
              control={form.control}
              name="phone"
              label={<span className="text-xs font-semibold text-[#9fb3cf]">Phone</span>}
              placeholder="+1 (876) 555-0000"
              inputClassName="bg-[#080d19]! border-white/10! text-white! rounded-xl! text-xs! sm:text-sm! py-2.5!"
            />
          </div>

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
              Save Vendor
            </button>
          </div>
        </ReuseableForm>
      </div>
    </ReuseableModal>
  );
};

export default AddContractorModal;

