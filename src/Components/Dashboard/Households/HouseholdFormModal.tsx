import React, { useEffect } from "react";
import { Users } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import ReusableModal from "@/Components/ui/CustomUi/ReuseableModal";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import { FormInput, FormSelect } from "@/Components/ui/CustomUi/ReuseForm/Form";
import { SelectItem } from "@/Components/ui/select";
import { Button } from "@/Components/ui/button";
import { IHouseholdItem } from "@/types";
// import { useCreateHouseholdMutation, useUpdateHouseholdMutation } from "@/redux/features/household/householdApi";
// import tryCatchWrapper from "@/utils/tryCatchWrapper";

const householdSchema = z.object({
  lotNumber: z.string().min(1, "Lot number is required"),
  phase: z.string().min(1, "Phase is required"),
  fullName: z.string().min(1, "Full name is required"),
  streetAddress: z.string().min(1, "Street address is required"),
  tenure: z.enum(["HOMEOWNER", "TENANT"]),
  phone: z.string().min(1, "Phone number is required"),
  email: z.string().email("Valid email is required"),
  emergencyContact: z.string().optional(),
  moveInDate: z.string().optional(),
});

export type HouseholdFormValues = z.infer<typeof householdSchema>;

interface HouseholdFormModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  household?: IHouseholdItem | null;
}

const defaultValues: HouseholdFormValues = {
  lotNumber: "",
  phase: "Phase 2",
  fullName: "",
  streetAddress: "",
  tenure: "HOMEOWNER",
  phone: "",
  email: "",
  emergencyContact: "",
  moveInDate: "",
};

const HouseholdFormModal: React.FC<HouseholdFormModalProps> = ({
  open,
  onOpenChange,
  household,
}) => {
  const isEdit = Boolean(household);

  // const [createHousehold] = useCreateHouseholdMutation();
  // const [updateHousehold] = useUpdateHouseholdMutation();

  const form = useForm<HouseholdFormValues>({
    resolver: zodResolver(householdSchema),
    defaultValues,
  });

  useEffect(() => {
    if (household) {
      form.reset({
        lotNumber: household.lotNumber || "",
        phase: household.phase || "Phase 2",
        fullName: household.fullName || "",
        streetAddress: household.streetAddress || "",
        tenure: household.tenure || "HOMEOWNER",
        phone: household.phone || "",
        email: household.email || "",
        emergencyContact: household.emergencyContact || "",
        moveInDate: household.moveInDate || "",
      });
    } else {
      form.reset(defaultValues);
    }
  }, [household, open, form]);

  const handleSubmit = async (_values: HouseholdFormValues) => {
    // TODO: wire to useCreateHouseholdMutation / useUpdateHouseholdMutation once the endpoint exists.
    // const res = await tryCatchWrapper(
    //   isEdit ? updateHousehold : createHousehold,
    //   {
    //     params: isEdit ? { id: household?._id } : undefined,
    //     body: _values,
    //   },
    //   { toastLoadingMessage: isEdit ? "Updating household..." : "Registering household..." }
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
            <Users className="size-5" />
          </div>
          <span className="text-lg font-bold tracking-tight">
            {isEdit ? "Edit Resident / Household Profile" : "Register Resident / Household"}
          </span>
        </div>
      }
    >
      <ReuseableForm
        form={form}
        onSubmit={handleSubmit}
        className="space-y-4"
        id="household-form"
      >
        {/* Row 1: Lot Number + Phase */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormInput
            control={form.control}
            name="lotNumber"
            label={<span className="text-xs font-medium text-gray-300">Lot Number</span>}
            placeholder="e.g. Lot 142"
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

        {/* Row 2: Full Name & Tenure */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormInput
            control={form.control}
            name="fullName"
            label={<span className="text-xs font-medium text-gray-300">Resident Full Name</span>}
            placeholder="e.g. Marcus Campbell"
            inputClassName="bg-[#070c18]! border-white/10! text-white! placeholder:text-gray-500! rounded-xl! h-11! py-2! text-sm focus:border-[#2061ef]!"
          />

          <FormSelect
            control={form.control}
            name="tenure"
            label={<span className="text-xs font-medium text-gray-300">Tenure Type</span>}
            placeholder="Select Tenure"
            triggerClassName="bg-[#070c18]! border-white/10! text-white! rounded-xl! h-11! text-sm focus:border-[#2061ef]!"
          >
            <SelectItem value="HOMEOWNER">Homeowner</SelectItem>
            <SelectItem value="TENANT">Tenant</SelectItem>
          </FormSelect>
        </div>

        {/* Row 3: Street Address */}
        <FormInput
          control={form.control}
          name="streetAddress"
          label={<span className="text-xs font-medium text-gray-300">Street Address</span>}
          placeholder="Palm Crescent, Phase 2"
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

        {/* Row 5: Emergency Contact */}
        <FormInput
          control={form.control}
          name="emergencyContact"
          label={<span className="text-xs font-medium text-gray-300">Emergency Local Contact</span>}
          placeholder="e.g. Mrs. Beverly Campbell (+1 876 555-0195)"
          inputClassName="bg-[#070c18]! border-white/10! text-white! placeholder:text-gray-500! rounded-xl! h-11! py-2! text-sm focus:border-[#2061ef]!"
        />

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
            Save Household Record
          </Button>
        </div>
      </ReuseableForm>
    </ReusableModal>
  );
};

export default HouseholdFormModal;
