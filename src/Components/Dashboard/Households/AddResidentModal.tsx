import React, { useEffect } from "react";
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
  RESIDENT_TYPES,
} from "@/schemas/addResident";
import { parseMoney } from "@/schemas/common";
import useCommunityPhases from "@/hooks/useCommunityPhases";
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
import { useAddResidentMutation } from "@/redux/features/resident/residentApi";
import tryCatchWrapper from "@/utils/tryCatchWrapper";

const FORM_ID = "add-resident-form";

const DEFAULT_VALUES: AddResidentFormValues = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  residentType: "HomeOwner",
  phase: "",
  lotNumber: "",
  monthlyDueAmount: "",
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

  const [addResident, { isLoading }] = useAddResidentMutation();
  const { phases, isLoading: isPhasesLoading } = useCommunityPhases();

  // Pre-selects the community's first phase once its phases are known.
  useEffect(() => {
    if (open && phases.length > 0 && !form.getValues("phase")) {
      form.setValue("phase", phases[0]);
    }
  }, [open, phases, form]);
  const handleOpenChange = (next: boolean) => {
    if (!next) {
      form.getValues("proofOfIdentity").forEach(({ preview }) => URL.revokeObjectURL(preview));
      form.reset(DEFAULT_VALUES);
    }
    onOpenChange(next);
  };

  // POST /v1/resident/add-new (form-data)
  const handleSubmit = async (values: AddResidentFormValues) => {
    const formData = new FormData();
    formData.append("first_name", values.firstName.trim());
    formData.append("last_name", values.lastName.trim());
    formData.append("email", values.email.trim());
    formData.append("phone", values.phone.trim());
    formData.append("resident_type", values.residentType);
    formData.append("phase", values.phase);
    // The form accepts "Lot 142"; the API wants the number only.
    formData.append("lot_number", values.lotNumber.trim().replace(/^lot\s*/i, ""));
    formData.append("street", values.streetAddress.trim());
    formData.append("password", values.temporaryPassword);
    formData.append("monthly_due_amount", String(parseMoney(values.monthlyDueAmount)));
    values.proofOfIdentity.forEach(({ file }) => formData.append("identities[]", file));

    const res = await tryCatchWrapper(
      addResident,
      { body: formData },
      { toastLoadingMessage: "Adding resident..." }
    );
    if (res?.success) {
      handleOpenChange(false);
      onSuccess?.();
    }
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
            disabled={isLoading}
            className={RESIDENT_SUBMIT_BUTTON_CLASS}
          >
            {isLoading ? "Adding..." : "Add resident"}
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
            placeholder={
              isPhasesLoading ? "Loading phases..." : phases.length ? "Select Phase" : "No phases set up"
            }
            disabled={phases.length === 0}
            triggerClassName={RESIDENT_SELECT_CLASS}
          >
            {phases.map((phase) => (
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

        {/* Row 4: Resident Type + Monthly Due Amount */}
        <div className="mt-3.5 grid grid-cols-1 items-start gap-x-3.5 gap-y-2.75 sm:grid-cols-2">
          <FormSelect
            control={form.control}
            name="residentType"
            label={<HouseholdFieldLabel required>Resident Type</HouseholdFieldLabel>}
            placeholder="Select Resident Type"
            triggerClassName={RESIDENT_SELECT_CLASS}
          >
            {RESIDENT_TYPES.map((type) => (
              <SelectItem key={type.value} value={type.value}>
                {type.label}
              </SelectItem>
            ))}
          </FormSelect>
          <FormInput
            control={form.control}
            name="monthlyDueAmount"
            label={<HouseholdFieldLabel required>Monthly Due Amount (JMD)</HouseholdFieldLabel>}
            placeholder="e,g, 15000"
            inputClassName={RESIDENT_FIELD_CLASS}
          />
        </div>

        {/* Row 5: Street Address + Temporary Password */}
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

        {/* Row 6: Proof of Identity upload */}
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
