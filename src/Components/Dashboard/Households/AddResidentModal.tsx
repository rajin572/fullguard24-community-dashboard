import React from "react";
import { CloudUpload } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import ReusableModal from "@/Components/ui/CustomUi/ReuseableModal";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import { FormInput, FormSelect, FormUpload } from "@/Components/ui/CustomUi/ReuseForm/Form";
import { SelectItem } from "@/Components/ui/select";
import { Button } from "@/Components/ui/button";
import {
  addResidentSchema,
  AddResidentFormValues,
  PROOF_OF_IDENTITY_ACCEPT,
  PROOF_OF_IDENTITY_MAX_FILES,
  PROOF_OF_IDENTITY_MAX_SIZE_MB,
  RESIDENT_PHASES,
} from "@/schemas/addResident";
import HouseholdFieldLabel from "./HouseholdFieldLabel";
import {
  RESIDENT_CANCEL_BUTTON_CLASS,
  RESIDENT_DROPZONE_CLASS,
  RESIDENT_DROPZONE_STYLE,
  RESIDENT_FIELD_CLASS,
  RESIDENT_FORM_CLASS,
  RESIDENT_SELECT_CLASS,
  RESIDENT_SUBMIT_BUTTON_CLASS,
  RESIDENT_UPLOAD_ITEM_CLASS,
} from "./householdStyles";
// import { useCreateHouseholdMutation } from "@/redux/features/household/householdApi";
// import tryCatchWrapper from "@/utils/tryCatchWrapper";

const FORM_ID = "add-resident-form";

const DEFAULT_VALUES: AddResidentFormValues = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  phase: "Phase 1",
  lotNumber: "",
  streetAddress: "",
  temporaryPassword: "",
  proofOfIdentity: [],
};

interface AddResidentModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess?: () => void;
}

const AddResidentModal: React.FC<AddResidentModalProps> = ({
  open,
  onOpenChange,
  onSuccess,
}) => {
  const form = useForm<AddResidentFormValues>({
    resolver: zodResolver(addResidentSchema),
    defaultValues: DEFAULT_VALUES,
  });

  // TODO: wire to useCreateHouseholdMutation (or a dedicated resident endpoint) once it exists.
  // const [createHousehold] = useCreateHouseholdMutation();
  //
  // const handleSubmit = async ({ proofOfIdentity, ...values }: AddResidentFormValues) => {
  //   const formData = new FormData();
  //   formData.append("data", JSON.stringify(values));
  //   proofOfIdentity.forEach(({ file }) => formData.append("proofOfIdentity", file));
  //   const res = await tryCatchWrapper(
  //     createHousehold,
  //     { body: formData },
  //     {
  //       toastLoadingMessage: "Adding resident...",
  //       toastSuccessMessage: "Resident added to the system",
  //     }
  //   );
  //   if (res?.success) {
  //     handleOpenChange(false);
  //     onSuccess?.();
  //   }
  // };

  const handleOpenChange = (next: boolean) => {
    if (!next) {
      form.getValues("proofOfIdentity").forEach(({ preview }) => URL.revokeObjectURL(preview));
      form.reset(DEFAULT_VALUES);
    }
    onOpenChange(next);
  };

  const handleSubmit = () => {
    handleOpenChange(false);
    onSuccess?.();
  };

  return (
    <ReusableModal
      open={open}
      onOpenChange={handleOpenChange}
      onOpenAutoFocus={(event) => event.preventDefault()}
      title="Add New Resident to the system"
      maxWidth="sm:max-w-[896px]"
      className="gap-0 rounded-[20px] border-[#3a506d] bg-[#111a2d] p-0 text-white shadow-2xl"
      headerClassName="mx-[25px] border-b-2 border-[#242832] pt-[39px] pb-3"
      titleClassName="text-[17px]! font-medium! leading-6! tracking-normal text-[#f5f7fb]"
      closeButtonClassName="top-[26px] right-[27px] text-[#8490a3] opacity-100 hover:text-white data-[state=open]:bg-transparent data-[state=open]:text-[#8490a3] [&_svg:not([class*='size-'])]:size-5"
      bodyClassName="px-[25px] pt-[15px] pb-[15px]"
      footerClassName="mx-[25px] border-t border-[#29374e] pt-3 pb-[25px] sm:justify-between"
      footer={
        <>
          <Button
            type="button"
            variant="ghost"
            onClick={() => handleOpenChange(false)}
            className={RESIDENT_CANCEL_BUTTON_CLASS}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            form={FORM_ID}
            disabled={form.formState.isSubmitting}
            className={RESIDENT_SUBMIT_BUTTON_CLASS}
          >
            Add resident
          </Button>
        </>
      }
    >
      <ReuseableForm id={FORM_ID} form={form} onSubmit={handleSubmit} className={RESIDENT_FORM_CLASS}>
        {/* Rows 1-3: Name, Contact, Phase & Lot */}
        <div className="grid grid-cols-1 items-start gap-x-3.5 gap-y-2.75 sm:grid-cols-2">
          <FormInput
            control={form.control}
            name="firstName"
            label={<HouseholdFieldLabel required>First Name</HouseholdFieldLabel>}
            placeholder="e,g, Jhon"
            inputClassName={RESIDENT_FIELD_CLASS}
          />
          <FormInput
            control={form.control}
            name="lastName"
            label={<HouseholdFieldLabel required>Last Name</HouseholdFieldLabel>}
            placeholder="e,g, Doe"
            inputClassName={RESIDENT_FIELD_CLASS}
          />

          <FormInput
            control={form.control}
            name="email"
            type="email"
            label={<HouseholdFieldLabel required>Resident Email</HouseholdFieldLabel>}
            placeholder="e,g, example@gmail.com"
            inputClassName={RESIDENT_FIELD_CLASS}
          />
          <FormInput
            control={form.control}
            name="phone"
            type="tel"
            label={<HouseholdFieldLabel required>Resident's Jamaican Phone</HouseholdFieldLabel>}
            placeholder="+1 (876) 555-0199"
            inputClassName={RESIDENT_FIELD_CLASS}
          />

          <FormSelect
            control={form.control}
            name="phase"
            label={<HouseholdFieldLabel required>Phase</HouseholdFieldLabel>}
            placeholder="Select Phase"
            triggerClassName={RESIDENT_SELECT_CLASS}
          >
            {RESIDENT_PHASES.map((phase) => (
              <SelectItem key={phase} value={phase}>
                {phase}
              </SelectItem>
            ))}
          </FormSelect>
          <FormInput
            control={form.control}
            name="lotNumber"
            label={<HouseholdFieldLabel required>Lot Number</HouseholdFieldLabel>}
            placeholder="125"
            inputClassName={RESIDENT_FIELD_CLASS}
          />
        </div>

        {/* Row 4: Street Address + Temporary Password */}
        <div className="mt-3.5 grid grid-cols-1 items-start gap-x-3.5 gap-y-2.75 sm:grid-cols-2">
          <FormInput
            control={form.control}
            name="streetAddress"
            label={<HouseholdFieldLabel required>Street Address</HouseholdFieldLabel>}
            placeholder="e,g, Phoenix Park Village 1 Main Road"
            inputClassName={RESIDENT_FIELD_CLASS}
          />
          <FormInput
            control={form.control}
            name="temporaryPassword"
            label={<HouseholdFieldLabel required>Initial Temporary Password</HouseholdFieldLabel>}
            placeholder="dsfgh#5465"
            inputClassName={RESIDENT_FIELD_CLASS}
          />
        </div>

        {/* Row 5: Proof of Identity upload */}
        <FormUpload
          control={form.control}
          name="proofOfIdentity"
          className="mt-3.5"
          label={<HouseholdFieldLabel>{`Proof of Identity (Max ${PROOF_OF_IDENTITY_MAX_FILES})`}</HouseholdFieldLabel>}
          maxFiles={PROOF_OF_IDENTITY_MAX_FILES}
          maxSizeMB={PROOF_OF_IDENTITY_MAX_SIZE_MB}
          accept={PROOF_OF_IDENTITY_ACCEPT}
          triggerClassName={RESIDENT_DROPZONE_CLASS}
          triggerStyle={RESIDENT_DROPZONE_STYLE}
          itemClassName={RESIDENT_UPLOAD_ITEM_CLASS}
          icon={<CloudUpload className="mb-1 size-6 text-[#a3a3a8]" strokeWidth={1.5} />}
          title={
            <p className="text-[13px] leading-4.5 text-[#bfbfbf]">
              Tap or Drag to attach document
            </p>
          }
          description={
            <p className="mt-0.75 text-xs leading-4.5 text-[#909097]">
              PDF, JPG or PNG (Up to {PROOF_OF_IDENTITY_MAX_SIZE_MB}MB)
            </p>
          }
        />
      </ReuseableForm>
    </ReusableModal>
  );
};

export default AddResidentModal;
