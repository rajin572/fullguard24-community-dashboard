import React, { useEffect } from "react";
import { Building2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import ReusableModal from "@/Components/ui/CustomUi/ReuseableModal";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import { FormInput, FormSelect } from "@/Components/ui/CustomUi/ReuseForm/Form";
import { SelectItem } from "@/Components/ui/select";
import { Button } from "@/Components/ui/button";
import { ILotItem } from "@/types";
// import { useCreateLotMutation, useUpdateLotMutation } from "@/redux/features/lot/lotApi";
// import tryCatchWrapper from "@/utils/tryCatchWrapper";

const lotFormSchema = z.object({
  lotNumber: z.string().min(1, "Lot number is required"),
  phase: z.string().min(1, "Phase is required"),
  streetAddress: z.string().min(1, "Street address is required"),
  primaryResident: z.string().min(1, "Primary resident is required"),
  email: z.string().email("Valid email is required"),
  phone: z.string().min(1, "Phone number is required"),
  occupancyRole: z.string().min(1, "Occupancy role is required"),
});

export type LotFormValues = z.infer<typeof lotFormSchema>;

interface LotFormModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  lot?: ILotItem | null;
}

const defaultValues: LotFormValues = {
  lotNumber: "",
  phase: "Phase 2",
  streetAddress: "",
  primaryResident: "",
  email: "",
  phone: "",
  occupancyRole: "Homeowner (Owner-Occupied)",
};

const LotFormModal: React.FC<LotFormModalProps> = ({
  open,
  onOpenChange,
  lot,
}) => {
  const isEdit = Boolean(lot);

  // const [createLot] = useCreateLotMutation();
  // const [updateLot] = useUpdateLotMutation();

  const form = useForm<LotFormValues>({
    resolver: zodResolver(lotFormSchema),
    defaultValues,
  });

  useEffect(() => {
    if (lot) {
      form.reset({
        lotNumber: lot.lotNumber || "",
        phase: lot.phase || "Phase 2",
        streetAddress: lot.streetAddress || "",
        primaryResident: lot.primaryResident || "",
        email: lot.email || "",
        phone: lot.phone || "",
        occupancyRole:
          lot.occupancy === "OWNER OCCUPIED"
            ? "Homeowner (Owner-Occupied)"
            : lot.occupancy === "TENANT OCCUPIED"
            ? "Tenant (Tenant-Occupied)"
            : "Vacant",
      });
    } else {
      form.reset(defaultValues);
    }
  }, [lot, open, form]);

  const handleSubmit = async (_values: LotFormValues) => {
    // TODO: wire to useCreateLotMutation / useUpdateLotMutation once the endpoint exists.
    // const res = await tryCatchWrapper(
    //   isEdit ? updateLot : createLot,
    //   {
    //     params: isEdit ? { id: lot?._id } : undefined,
    //     body: _values,
    //   },
    //   { toastLoadingMessage: isEdit ? "Updating lot record..." : "Registering lot record..." }
    // );
    // if (res?.success) {
    //   onOpenChange(false);
    // }
    onOpenChange(false);
  };

  return (
    <ReusableModal
      open={open}
      onOpenChange={onOpenChange}
      maxWidth="sm:max-w-[620px]"
      className="bg-[#0c1322] border border-white/10 text-white rounded-2xl shadow-2xl p-6"
      headerClassName="pb-3 border-b border-white/10"
      bodyClassName="py-4 px-0"
      title={
        <div className="flex items-center gap-2.5 text-white">
          <div className="p-1 text-[#11c186]">
            <Building2 className="size-5" />
          </div>
          <span className="text-lg font-bold tracking-tight">
            {isEdit ? "Edit Estate Unit / Lot" : "Register New Estate Unit / Lot"}
          </span>
        </div>
      }
    >
      <ReuseableForm
        form={form}
        onSubmit={handleSubmit}
        className="space-y-4"
        id="lot-form"
      >
        {/* Row 1: Lot Number + Phase */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormInput
            control={form.control}
            name="lotNumber"
            label={<span className="text-xs font-medium text-gray-300">Lot Number</span>}
            placeholder="e.g. Lot 341"
            inputClassName="bg-[#070c18]! border-white/10! text-white! placeholder:text-gray-500! rounded-xl! h-11! py-2! text-sm focus:border-[#2061ef]!"
          />

          <FormSelect
            control={form.control}
            name="phase"
            label={<span className="text-xs font-medium text-gray-300">Phase</span>}
            placeholder="Select Phase"
            triggerClassName="bg-[#070c18]! border-white/10! text-white! rounded-xl! h-11! text-sm focus:border-[#2061ef]!"
          >
            <SelectItem value="Phase 1">Phase 1</SelectItem>
            <SelectItem value="Phase 2">Phase 2</SelectItem>
            <SelectItem value="Phase 3">Phase 3</SelectItem>
          </FormSelect>
        </div>

        {/* Row 2: Street Address */}
        <FormInput
          control={form.control}
          name="streetAddress"
          label={<span className="text-xs font-medium text-gray-300">Street Address</span>}
          placeholder="Palm Crescent"
          inputClassName="bg-[#070c18]! border-white/10! text-white! placeholder:text-gray-500! rounded-xl! h-11! py-2! text-sm focus:border-[#2061ef]!"
        />

        {/* Row 3: Primary Resident / Owner Full Name */}
        <FormInput
          control={form.control}
          name="primaryResident"
          label={<span className="text-xs font-medium text-gray-300">Primary Resident / Owner Full Name</span>}
          placeholder="e.g. Andre Williams"
          inputClassName="bg-[#070c18]! border-white/10! text-white! placeholder:text-gray-500! rounded-xl! h-11! py-2! text-sm focus:border-[#2061ef]!"
        />

        {/* Row 4: Email + Phone */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormInput
            control={form.control}
            name="email"
            type="email"
            label={<span className="text-xs font-medium text-gray-300">Email</span>}
            placeholder="email@example.com"
            inputClassName="bg-[#070c18]! border-white/10! text-white! placeholder:text-gray-500! rounded-xl! h-11! py-2! text-sm focus:border-[#2061ef]!"
          />

          <FormInput
            control={form.control}
            name="phone"
            label={<span className="text-xs font-medium text-gray-300">Phone</span>}
            placeholder="+1 (876) 555-0000"
            inputClassName="bg-[#070c18]! border-white/10! text-white! placeholder:text-gray-500! rounded-xl! h-11! py-2! text-sm focus:border-[#2061ef]!"
          />
        </div>

        {/* Row 5: Occupancy Role */}
        <FormSelect
          control={form.control}
          name="occupancyRole"
          label={<span className="text-xs font-medium text-gray-300">Occupancy Role</span>}
          placeholder="Select role"
          triggerClassName="bg-[#070c18]! border-white/10! text-white! rounded-xl! h-11! text-sm focus:border-[#2061ef]!"
        >
          <SelectItem value="Homeowner (Owner-Occupied)">
            Homeowner (Owner-Occupied)
          </SelectItem>
          <SelectItem value="Tenant (Tenant-Occupied)">
            Tenant (Tenant-Occupied)
          </SelectItem>
          <SelectItem value="Vacant">
            Vacant
          </SelectItem>
        </FormSelect>

        {/* Modal Footer Buttons */}
        <div className="flex items-center justify-end gap-3 pt-3 border-t border-white/10">
          <Button
            type="button"
            variant="ghost"
            onClick={() => onOpenChange(false)}
            className="text-gray-300 hover:text-white hover:bg-white/5 px-4 py-2 text-sm rounded-xl cursor-pointer"
          >
            Cancel
          </Button>

          <Button
            type="submit"
            className="bg-[#11c186] hover:bg-[#0ea873] text-white font-semibold text-sm px-5 py-2.5 h-auto rounded-xl shadow-md cursor-pointer border-0"
          >
            Save Lot Record
          </Button>
        </div>
      </ReuseableForm>
    </ReusableModal>
  );
};

export default LotFormModal;
