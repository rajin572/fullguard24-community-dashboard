import React, { useEffect, useState } from "react";
import { useFieldArray, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Landmark, Plus, Trash2, Upload } from "lucide-react";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import {
  FormInput,
  FormSelect,
  FormTextarea,
  FormTimePicker,
  FormUpload,
} from "@/Components/ui/CustomUi/ReuseForm/Form";
import { SelectItem } from "@/Components/ui/select";
import { Skeleton } from "@/Components/ui/skeleton";
import { Switch } from "@/Components/ui/switch";
import GovernanceModal from "@/Components/Dashboard/Governance/shared/GovernanceModal";
import GovernanceFieldLabel from "@/Components/Dashboard/Governance/shared/GovernanceFieldLabel";
import { ModalCancelButton, ModalSubmitButton } from "@/Components/Dashboard/Governance/shared/ModalButtons";
import {
  MODAL_FIELD_CLASS,
  MODAL_FORM_CLASS,
  MODAL_PICKER_CLASS,
  MODAL_TEXTAREA_CLASS,
} from "@/Components/Dashboard/Governance/shared/governanceStyles";
import {
  AMENITY_PRICING_TYPES,
  createAmenitySchema,
  CreateAmenityFormValues,
  WEEK_DAYS,
} from "@/schemas/createAmenity";
import {
  useCreateAmenityMutation,
  useGetAmenityDetailsQuery,
  useUpdateAmenityMutation,
} from "@/redux/features/amenity/amenityApi";
import useUserData from "@/hooks/useUserData";
import tryCatchWrapper from "@/utils/tryCatchWrapper";
import {
  AMENITY_FORM_DEFAULT_VALUES,
  AMENITY_SELECT_CLASS,
  allDayTimes,
  amenityToFormValues,
  buildAmenityFormData,
  emptySlot,
} from "./amenityConstants";
import AmenityPaymentOptions from "./AmenityPaymentOptions";

const FORM_ID = "amenity-form";
const ADD_BUTTON_CLASS =
  "inline-flex cursor-pointer items-center gap-1 text-[11px] font-semibold text-[#60a5fa] hover:text-[#93c5fd]";
const ALL_DAY_SWITCH_CLASS =
  "h-5 w-9 cursor-pointer px-0.5 data-[state=checked]:bg-[#10b981] data-[state=unchecked]:bg-white/15";

/** "24 Hours" toggle: on fills 12:00 AM – 11:59 PM and locks the pickers. */
const AllDaySwitch: React.FC<{ label: string; checked: boolean; onChange: (checked: boolean) => void }> = ({
  label,
  checked,
  onChange,
}) => (
  <label className="inline-flex cursor-pointer items-center gap-2 text-[11px] font-semibold text-slate-300">
    <Switch checked={checked} onCheckedChange={onChange} aria-label={label} className={ALL_DAY_SWITCH_CLASS} />
    {label}
  </label>
);

const REMOVE_BUTTON_CLASS =
  "grid size-[38px] shrink-0 cursor-pointer place-items-center rounded-lg text-slate-400 hover:bg-white/5 hover:text-red-400";

interface AmenityFormModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Set to edit that amenity; leave out to create one. */
  amenityId?: number | null;
}

const AmenityFormModal: React.FC<AmenityFormModalProps> = ({ open, onOpenChange, amenityId }) => {
  const isEdit = amenityId != null;
  const communityId = useUserData()?.communityId ?? null;

  const form = useForm<CreateAmenityFormValues>({
    resolver: zodResolver(createAmenitySchema),
    defaultValues: AMENITY_FORM_DEFAULT_VALUES,
  });
  const rules = useFieldArray({ control: form.control, name: "rulesAndBylaws" });
  const items = useFieldArray({ control: form.control, name: "includedItems" });
  const slots = useFieldArray({ control: form.control, name: "bookingSlots" });
  const pricingType = useWatch({ control: form.control, name: "pricingType" });
  const open24Hours = useWatch({ control: form.control, name: "open24Hours" });
  const slotValues = useWatch({ control: form.control, name: "bookingSlots" });

  // On: 12:00 AM – 11:59 PM, locked. Off: cleared, so the times are picked again.
  const setTimes = (
    startName: "openTime" | `bookingSlots.${number}.startTime`,
    endName: "closeTime" | `bookingSlots.${number}.endTime`,
    on: boolean
  ) => {
    const { start, end } = allDayTimes();
    const blank = undefined as unknown as Date;
    form.setValue(startName, on ? start : blank, { shouldValidate: on });
    form.setValue(endName, on ? end : blank, { shouldValidate: on });
  };
  const toggleOpen24Hours = (on: boolean) => {
    form.setValue("open24Hours", on);
    setTimes("openTime", "closeTime", on);
  };
  const toggleSlotAllDay = (index: number, on: boolean) => {
    form.setValue(`bookingSlots.${index}.allDay`, on);
    setTimes(`bookingSlots.${index}.startTime`, `bookingSlots.${index}.endTime`, on);
  };

  // GET /v1/amenities/:id (edit only)
  const { data: detailsData } = useGetAmenityDetailsQuery(
    { id: amenityId ?? 0 },
    { skip: !open || !isEdit, refetchOnMountOrArgChange: true }
  );
  const current = isEdit ? detailsData?.data : undefined;

  // Selects mount only after the reset, or Radix clears their values.
  const [prefilledId, setPrefilledId] = useState<number | null>(null);
  useEffect(() => {
    if (open && current) {
      form.reset(amenityToFormValues(current));
      setPrefilledId(current.id);
    }
  }, [open, current, form]);
  const isReady = !isEdit || prefilledId === amenityId;

  const [createAmenity, { isLoading: isCreating }] = useCreateAmenityMutation();
  const [updateAmenity, { isLoading: isUpdating }] = useUpdateAmenityMutation();
  const isSaving = isCreating || isUpdating;

  const handleOpenChange = (next: boolean) => {
    if (!next) {
      (form.getValues("image") ?? []).forEach(({ preview }) => URL.revokeObjectURL(preview));
      form.reset(AMENITY_FORM_DEFAULT_VALUES);
      setPrefilledId(null);
    }
    onOpenChange(next);
  };

  // POST /v1/amenities, or POST /v1/amenities/:id with _method=PUT (form-data)
  const onSubmit = async (values: CreateAmenityFormValues) => {
    if (communityId == null) return;
    const formData = buildAmenityFormData(values, communityId);

    let res;
    if (isEdit) {
      formData.append("_method", "PUT");
      res = await tryCatchWrapper(
        updateAmenity,
        { params: { id: amenityId }, body: formData },
        { toastLoadingMessage: "Saving amenity..." }
      );
    } else {
      res = await tryCatchWrapper(createAmenity, { body: formData }, { toastLoadingMessage: "Creating amenity..." });
    }
    if (res?.success) handleOpenChange(false);
  };

  const input = (
    name: "amenityName" | "amenityType" | "category" | "location" | "capacity" | "bookingDuration" | "advanceBookingLimit" | "rentalFee" | "securityMoney",
    label: string,
    placeholder: string,
    required = true
  ) => (
    <FormInput
      control={form.control}
      name={name}
      label={<GovernanceFieldLabel required={required}>{label}</GovernanceFieldLabel>}
      placeholder={placeholder}
      inputClassName={MODAL_FIELD_CLASS}
    />
  );

  const listField = (
    title: string,
    array: { fields: { id: string }[]; append: (item: { value: string }) => void; remove: (index: number) => void },
    name: "rulesAndBylaws" | "includedItems",
    placeholder: string
  ) => (
    <section className="space-y-2">
      <div className="flex items-center justify-between">
        <GovernanceFieldLabel>{title}</GovernanceFieldLabel>
        <button type="button" onClick={() => array.append({ value: "" })} className={ADD_BUTTON_CLASS}>
          <Plus className="size-3.5" />
          Add
        </button>
      </div>
      {array.fields.map((field, index) => (
        <div key={field.id} className="flex items-start gap-2">
          <div className="flex-1">
            <FormInput
              control={form.control}
              name={`${name}.${index}.value`}
              placeholder={placeholder}
              inputClassName={MODAL_FIELD_CLASS}
            />
          </div>
          {array.fields.length > 1 && (
            <button
              type="button"
              aria-label={`Remove ${title} ${index + 1}`}
              onClick={() => array.remove(index)}
              className={REMOVE_BUTTON_CLASS}
            >
              <Trash2 className="size-3.5" />
            </button>
          )}
        </div>
      ))}
    </section>
  );

  const slotsError = form.formState.errors.bookingSlots?.root?.message ?? form.formState.errors.bookingSlots?.message;

  return (
    <GovernanceModal
      open={open}
      onOpenChange={handleOpenChange}
      title={
        <span className="flex items-center gap-2">
          <Landmark className="size-5 shrink-0 text-[#60a5fa]" />
          {isEdit ? "Edit Amenity" : "Create New Amenity"}
        </span>
      }
      titleClassName="text-lg! font-bold!"
      subtitle="Property Manager amenity provisioning and rule governance."
      subtitleClassName="text-xs! text-[#60a5fa]!"
      maxWidth="sm:max-w-[640px]"
      footer={
        <>
          <ModalCancelButton onClick={() => handleOpenChange(false)} />
          <ModalSubmitButton
            formId={FORM_ID}
            disabled={isSaving || communityId == null || !isReady}
            className="bg-[#2563eb] hover:bg-[#1d4ed8]"
          >
            {isSaving ? "Saving..." : isEdit ? "Save Changes" : "Create Amenity"}
          </ModalSubmitButton>
        </>
      }
    >
      {!isReady ? (
        <div className="space-y-4 py-1">
          {[0, 1, 2, 3, 4].map((row) => (
            <div key={row} className="space-y-2">
              <Skeleton className="h-4 w-28 bg-white/5" />
              <Skeleton className="h-10 w-full rounded-lg bg-white/5" />
            </div>
          ))}
        </div>
      ) : (
        <ReuseableForm id={FORM_ID} form={form} onSubmit={onSubmit} className={MODAL_FORM_CLASS}>
          {input("amenityName", "Amenity Name", "e.g. Clubhouse Grand Hall & Event Deck")}

          <div className="grid grid-cols-1 items-start gap-4 sm:grid-cols-2">
            {input("amenityType", "Amenity Type", "e.g. Hall, Pool, Court", false)}
            {input("category", "Category", "e.g. Events & Halls")}
          </div>

          <div className="grid grid-cols-1 items-start gap-4 sm:grid-cols-2">
            {input("location", "Location in Community", "e.g. Central Commons Pavilion")}
            {input("capacity", "Capacity (Max Persons)", "e.g. 80")}
          </div>

          <div className="-mb-2 flex justify-end">
            <AllDaySwitch label="Open 24 Hours" checked={open24Hours} onChange={toggleOpen24Hours} />
          </div>
          <div className="grid grid-cols-1 items-start gap-4 sm:grid-cols-2">
            <FormTimePicker
              control={form.control}
              name="openTime"
              disable={open24Hours}
              label={<GovernanceFieldLabel required>Opens At</GovernanceFieldLabel>}
              placeholder="Opening time"
              triggerClassName={MODAL_PICKER_CLASS}
            />
            <FormTimePicker
              control={form.control}
              name="closeTime"
              disable={open24Hours}
              label={<GovernanceFieldLabel required>Closes At</GovernanceFieldLabel>}
              placeholder="Closing time"
              triggerClassName={MODAL_PICKER_CLASS}
            />
          </div>

          <div className="grid grid-cols-1 items-start gap-4 sm:grid-cols-2">
            {(["openDay", "closeDay"] as const).map((name) => (
              <FormSelect
                key={name}
                control={form.control}
                name={name}
                label={
                  <GovernanceFieldLabel required>
                    {name === "openDay" ? "Operating From" : "Operating To"}
                  </GovernanceFieldLabel>
                }
                triggerClassName={AMENITY_SELECT_CLASS}
              >
                {WEEK_DAYS.map((day) => (
                  <SelectItem key={day} value={day}>
                    {day}
                  </SelectItem>
                ))}
              </FormSelect>
            ))}
          </div>

          <div className="grid grid-cols-1 items-start gap-4 sm:grid-cols-2">
            {input("bookingDuration", "Booking Duration (Hours)", "e.g. 4")}
            {input("advanceBookingLimit", "Advance Booking Limit (Days)", "e.g. 30")}
          </div>

          <div className="grid grid-cols-1 items-start gap-4 sm:grid-cols-2">
            <FormSelect
              control={form.control}
              name="pricingType"
              label={<GovernanceFieldLabel required>Pricing Type</GovernanceFieldLabel>}
              triggerClassName={AMENITY_SELECT_CLASS}
            >
              {AMENITY_PRICING_TYPES.map((type) => (
                <SelectItem key={type} value={type}>
                  {type}
                </SelectItem>
              ))}
            </FormSelect>
            <FormSelect
              control={form.control}
              name="status"
              label={<GovernanceFieldLabel required>Status</GovernanceFieldLabel>}
              triggerClassName={AMENITY_SELECT_CLASS}
            >
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="inactive">Inactive</SelectItem>
            </FormSelect>
          </div>

          {pricingType !== "Free" && (
            <div className="grid grid-cols-1 items-start gap-4 sm:grid-cols-2">
              {input("rentalFee", "Rental Fee (JMD)", "e.g. 10000")}
              {pricingType === "Refundable Security Deposit" &&
                input("securityMoney", "Security Deposit (JMD)", "e.g. 5000")}
            </div>
          )}

          <FormTextarea
            control={form.control}
            name="description"
            label={<GovernanceFieldLabel required>Description</GovernanceFieldLabel>}
            placeholder="What the facility offers and how residents can use it"
            inputClassName={`${MODAL_TEXTAREA_CLASS} min-h-[72px]!`}
          />

          <FormTextarea
            control={form.control}
            name="cancellationRules"
            label={<GovernanceFieldLabel>Cancellation Rules</GovernanceFieldLabel>}
            placeholder="e.g. 48 hours advance notice required for a full refund"
            inputClassName={`${MODAL_TEXTAREA_CLASS} min-h-[56px]!`}
          />

          {listField("Rules & Bylaws", rules, "rulesAndBylaws", "e.g. Music must end by 10:00 PM")}
          {listField("Included Items & Gear", items, "includedItems", "e.g. 80 banquet chairs & 10 tables")}

          <section className="space-y-2">
            <div className="flex items-center justify-between">
              <GovernanceFieldLabel required>Available Booking Slots</GovernanceFieldLabel>
              <button
                type="button"
                onClick={() => slots.append(emptySlot())}
                className={ADD_BUTTON_CLASS}
              >
                <Plus className="size-3.5" />
                Add Slot
              </button>
            </div>
            {slots.fields.map((field, index) => (
              <div key={field.id} className="rounded-lg border border-white/10 bg-[#0b1324]/60 p-3">
                <div className="mb-1 flex items-center justify-between gap-3">
                  <span className="text-[11px] font-semibold text-slate-300">Slot {index + 1}</span>
                  <div className="ml-auto flex items-center gap-2">
                    <AllDaySwitch
                      label="24 Hours"
                      checked={slotValues?.[index]?.allDay ?? false}
                      onChange={(on) => toggleSlotAllDay(index, on)}
                    />
                    {slots.fields.length > 1 && (
                      <button
                        type="button"
                        aria-label={`Remove slot ${index + 1}`}
                        onClick={() => slots.remove(index)}
                        className="grid size-6 cursor-pointer place-items-center rounded-md text-slate-400 hover:bg-white/5 hover:text-red-400"
                      >
                        <Trash2 className="size-3.5" />
                      </button>
                    )}
                  </div>
                </div>
                <div className="grid grid-cols-1 items-start gap-3 sm:grid-cols-3">
                  <FormInput
                    control={form.control}
                    name={`bookingSlots.${index}.slotName`}
                    placeholder="e.g. Morning Slot"
                    inputClassName={MODAL_FIELD_CLASS}
                  />
                  <FormTimePicker
                    control={form.control}
                    name={`bookingSlots.${index}.startTime`}
                    disable={slotValues?.[index]?.allDay ?? false}
                    placeholder="Starts"
                    triggerClassName={MODAL_PICKER_CLASS}
                  />
                  <FormTimePicker
                    control={form.control}
                    name={`bookingSlots.${index}.endTime`}
                    disable={slotValues?.[index]?.allDay ?? false}
                    placeholder="Ends"
                    triggerClassName={MODAL_PICKER_CLASS}
                  />
                </div>
              </div>
            ))}
            {slotsError && <p className="text-xs text-red-400">{slotsError}</p>}
          </section>

          {pricingType !== "Free" && <AmenityPaymentOptions form={form} />}

          <FormUpload
            control={form.control}
            name="image"
            label={
              <GovernanceFieldLabel>
                {current?.amenity_image ? "Replace Image (optional)" : "Amenity Image (optional)"}
              </GovernanceFieldLabel>
            }
            maxFiles={1}
            accept="image/*"
            maxSizeMB={5}
            triggerClassName="h-[96px] w-full gap-0 rounded-lg border-[1.5px] border-dashed border-white/15 bg-[#0b1324] p-0 hover:border-[#2563eb] hover:bg-[#0e1730] data-[dragging=true]:border-[#2563eb]"
            itemClassName="w-full justify-start rounded-lg border-white/15 bg-[#0b1324] text-white"
            icon={<Upload className="mb-2 size-5 text-[#60a5fa]" strokeWidth={2.2} />}
            title={<span className="text-xs font-semibold text-white">Drop an image here or click to browse</span>}
            description={<span className="mt-1 text-[11px] text-slate-400">JPG, PNG or WebP (up to 5MB)</span>}
          />
        </ReuseableForm>
      )}
    </GovernanceModal>
  );
};

export default AmenityFormModal;
