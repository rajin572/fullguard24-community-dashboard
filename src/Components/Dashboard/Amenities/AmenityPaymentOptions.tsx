import React from "react";
import { Controller, UseFormReturn, useWatch } from "react-hook-form";
import { FormInput, FormSelect } from "@/Components/ui/CustomUi/ReuseForm/Form";
import { SelectItem } from "@/Components/ui/select";
import { Switch } from "@/Components/ui/switch";
import GovernanceFieldLabel from "@/Components/Dashboard/Governance/shared/GovernanceFieldLabel";
import { MODAL_FIELD_CLASS } from "@/Components/Dashboard/Governance/shared/governanceStyles";
import { CreateAmenityFormValues, UNPAID_DEADLINE_ACTIONS } from "@/schemas/createAmenity";
import { AMENITY_SELECT_CLASS } from "./amenityConstants";

type PaymentToggleName = "allowOnlinePayment" | "allowPayLater";

interface AmenityPaymentOptionsProps {
  form: UseFormReturn<CreateAmenityFormValues>;
}

/** Which ways residents can pay for a booking, and the rules for paying later at the office. */
const AmenityPaymentOptions: React.FC<AmenityPaymentOptionsProps> = ({ form }) => {
  const allowPayLater = useWatch({ control: form.control, name: "allowPayLater" });
  const optionsError = form.formState.errors.allowPayLater?.message;

  const toggle = (name: PaymentToggleName, title: string, description: string) => (
    <Controller
      control={form.control}
      name={name}
      render={({ field }) => (
        <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-white/10 bg-[#0b1324] px-3.5 py-3">
          <Switch
            checked={field.value}
            onCheckedChange={(checked) => {
              field.onChange(checked);
              // Clears "turn on at least one" as soon as either option is back on.
              if (form.formState.isSubmitted) form.trigger(["allowOnlinePayment", "allowPayLater"]);
            }}
            aria-label={title}
            className="mt-0.5 h-5 w-9 px-0.5 data-[state=checked]:bg-[#10b981] data-[state=unchecked]:bg-white/15"
          />
          <span className="min-w-0">
            <span className="block text-[13px] font-semibold text-white">{title}</span>
            <span className="mt-0.5 block text-[11px] leading-relaxed text-[#60a5fa]">{description}</span>
          </span>
        </label>
      )}
    />
  );

  return (
    <section className="space-y-3 pt-1">
      <div className="flex items-center gap-3">
        <span className="text-[10px] font-bold uppercase tracking-wider text-[#94a3b8]">Payment Options</span>
        <span className="h-px flex-1 bg-white/10" />
      </div>

      {toggle(
        "allowOnlinePayment",
        "Online Payment",
        "Residents pay by card while booking. Access QR Pass is issued instantly."
      )}
      {toggle(
        "allowPayLater",
        "Allow Pay Later at Office",
        "Residents can reserve now and pay cash, bank transfer or cheque at the management office before the deadline."
      )}
      {optionsError && <p className="text-xs text-red-400">{optionsError}</p>}

      {allowPayLater && (
        <>
          <div className="grid grid-cols-1 items-start gap-4 sm:grid-cols-2">
            <FormInput
              control={form.control}
              name="payByDeadlineHours"
              label={<GovernanceFieldLabel required>Pay-By Deadline (Hours Before Booking)</GovernanceFieldLabel>}
              placeholder="e.g. 48"
              inputClassName={MODAL_FIELD_CLASS}
            />
            <FormSelect
              control={form.control}
              name="unpaidAction"
              label={<GovernanceFieldLabel>If Unpaid By Deadline</GovernanceFieldLabel>}
              triggerClassName={AMENITY_SELECT_CLASS}
            >
              {UNPAID_DEADLINE_ACTIONS.map((action) => (
                <SelectItem key={action.value} value={action.value}>
                  {action.label}
                </SelectItem>
              ))}
            </FormSelect>
          </div>
          <div className="grid grid-cols-1 items-start gap-4 sm:grid-cols-2">
            <FormInput
              control={form.control}
              name="officePaymentLocation"
              label={<GovernanceFieldLabel>Office Payment Location</GovernanceFieldLabel>}
              placeholder="e.g. Management Office - Front Desk"
              inputClassName={MODAL_FIELD_CLASS}
            />
            <FormInput
              control={form.control}
              name="officePaymentHours"
              label={<GovernanceFieldLabel>Office Payment Hours</GovernanceFieldLabel>}
              placeholder="e.g. Mon - Sat, 8:00 AM - 5:00 PM"
              inputClassName={MODAL_FIELD_CLASS}
            />
          </div>
        </>
      )}
    </section>
  );
};

export default AmenityPaymentOptions;
