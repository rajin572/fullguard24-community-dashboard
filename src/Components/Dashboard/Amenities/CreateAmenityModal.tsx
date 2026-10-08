import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Landmark } from "lucide-react";
import ReuseableModal from "@/Components/ui/CustomUi/ReuseableModal";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import {
  FormInput,
  FormSelect,
  FormTextarea,
  FormCheckbox,
} from "@/Components/ui/CustomUi/ReuseForm/Form";
import { SelectItem } from "@/Components/ui/select";
// import { useCreateAmenityMutation } from "@/redux/features/amenity/amenityApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

const createAmenitySchema = z.object({
  name: z.string().min(1, "Amenity name is required"),
  tagline: z.string().optional(),
  category: z.string().min(1, "Category is required"),
  location: z.string().min(1, "Location is required"),
  capacity: z.string().min(1, "Capacity must be at least 1"),
  operatingHours: z.string().min(1, "Operating hours are required"),
  operatingDays: z.string().min(1, "Operating days are required"),
  bookingDuration: z.string().min(1, "Duration is required"),
  advanceBookingLimitDays: z.string(),
  pricingDeposit: z.string(),
  rentalFee: z.string(),
  status: z.string(),
  requireApproval: z.boolean(),
  description: z.string().min(1, "Description is required"),
  cancellationRules: z.string().optional(),
  rulesAndBylaws: z.string().optional(),
  includedItems: z.string().optional(),
  availableBookingSlots: z.string().optional(),
});

type FormValues = z.infer<typeof createAmenitySchema>;

interface CreateAmenityModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess?: () => void;
}

const CreateAmenityModal: React.FC<CreateAmenityModalProps> = ({
  open,
  onOpenChange,
  onSuccess,
}) => {
  const form = useForm<FormValues>({
    resolver: zodResolver(createAmenitySchema),
    defaultValues: {
      name: "",
      tagline: "",
      category: "Events & Halls",
      location: "",
      capacity: "80",
      operatingHours: "9:00 AM - 10:00 PM",
      operatingDays: "Monday - Sunday",
      bookingDuration: "4",
      advanceBookingLimitDays: "30",
      pricingDeposit: "Direct Rental Charge",
      rentalFee: "10000",
      status: "Active (Available for Residents)",
      requireApproval: true,
      description: "",
      cancellationRules: "48 hours advance notice required for 100% security deposit refund.",
      rulesAndBylaws:
        "Music and amplified sound must conclude strictly by 10:00 PM (Quiet Hours bylaw)\nNo open flames or indoor pyrotechnics allowed\nDecorations must use non-damaging adhesive strips (no nails/staples)\nFull JMD $10,000 fee/deposit processed upon post-event Community inspection",
      includedItems:
        "80 Banquet Chairs & 10 Round Tables\nFood Prep Kitchenette & Large Refrigerator\nHigh-Definition PA & Bluetooth Speakers",
      availableBookingSlots:
        "Morning (9:00 AM – 1:00 PM)\nAfternoon (1:30 PM – 5:30 PM)\nEvening (6:00 PM – 10:00 PM)",
    },
  });

  // TODO: wire to useCreateAmenityMutation once the endpoint exists.
  /*
  const [createAmenity, { isLoading }] = useCreateAmenityMutation();

  const onSubmit = async (values: FormValues) => {
    const res = await tryCatchWrapper(
      createAmenity,
      {
        body: {
          name: values.name,
          tagline: values.tagline || "",
          category: values.category,
          location: values.location,
          capacity: values.capacity,
          operatingHours: values.operatingHours,
          operatingDays: values.operatingDays,
          bookingDuration: values.bookingDuration,
          advanceBookingLimitDays: values.advanceBookingLimitDays,
          pricingDeposit: values.pricingDeposit,
          rentalFee: values.rentalFee,
          status: values.status,
          requireApproval: values.requireApproval,
          description: values.description,
          cancellationRules: values.cancellationRules || "",
          rulesAndBylaws: values.rulesAndBylaws || "",
          includedItems: values.includedItems || "",
          availableBookingSlots: values.availableBookingSlots || "",
        },
      },
      {
        toastLoadingMessage: "Creating amenity...",
        toastSuccessMessage: "Amenity provisioned successfully",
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

  const handleAddQuickItem = (itemText: string) => {
    const current = form.getValues("includedItems") || "";
    if (current.includes(itemText)) return;
    const updated = current ? `${current}\n${itemText}` : itemText;
    form.setValue("includedItems", updated);
  };

  return (
    <ReuseableModal
      open={open}
      onOpenChange={onOpenChange}
      title="Create New Amenity"
      headerClassName="hidden"
      className="max-w-2xl bg-[#0d1527] border-white/10 text-white max-h-[90vh] overflow-y-auto p-6"
    >
      {/* Header */}
      <div className="flex items-start gap-3 pb-4 border-b border-white/5">
        <div className="p-2 rounded-xl bg-[#1e293b] text-[#38bdf8] shrink-0">
          <Landmark className="size-5" />
        </div>
        <div>
          <h2 className="text-lg font-bold text-white tracking-tight">
            Create New Amenity
          </h2>
          <p className="text-xs text-[#94a3b8] mt-0.5">
            Property Manager amenity provisioning and rule governance.
          </p>
        </div>
      </div>

      <ReuseableForm form={form} onSubmit={onSubmit} className="space-y-4 pt-4">
        {/* Amenity Name */}
        <FormInput
          control={form.control}
          name="name"
          label="Amenity Name *"
          placeholder="e.g. Clubhouse Grand Hall & Event Deck"
          inputClassName="bg-[#0b1324]! border-white/10! text-white! text-xs! h-10! placeholder:text-slate-500!"
        />

        {/* Tagline / Brief Subtitle */}
        <FormInput
          control={form.control}
          name="tagline"
          label="Tagline / Brief Subtitle"
          placeholder="e.g. Banquet Hall With Covered Terrace For Celebrations"
          inputClassName="bg-[#0b1324]! border-white/10! text-white! text-xs! h-10! placeholder:text-slate-500!"
        />

        {/* Category & Location */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormSelect
            control={form.control}
            name="category"
            label="Category *"
            triggerClassName="bg-[#0b1324]! border-white/10! text-white! text-xs! h-10!"
          >
            <SelectItem value="Events & Halls">Events &amp; Halls</SelectItem>
            <SelectItem value="Pool & Aquatics">Pool &amp; Aquatics</SelectItem>
            <SelectItem value="Fitness & Wellness">Fitness &amp; Wellness</SelectItem>
            <SelectItem value="Sports & Courts">Sports &amp; Courts</SelectItem>
            <SelectItem value="Recreation & BBQ">Recreation &amp; BBQ</SelectItem>
            <SelectItem value="Recreation & Parks">Recreation &amp; Parks</SelectItem>
          </FormSelect>

          <FormInput
            control={form.control}
            name="location"
            label="Location in Community *"
            placeholder="e.g. Central Commons Pavilion"
            inputClassName="bg-[#0b1324]! border-white/10! text-white! text-xs! h-10! placeholder:text-slate-500!"
          />
        </div>

        {/* Capacity & Operating Hours */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormInput
            control={form.control}
            name="capacity"
            label="Capacity (Max Persons) *"
            type="number"
            placeholder="80"
            inputClassName="bg-[#0b1324]! border-white/10! text-white! text-xs! h-10! placeholder:text-slate-500!"
          />

          <FormInput
            control={form.control}
            name="operatingHours"
            label="Operating Hours *"
            placeholder="9:00 AM - 10:00 PM"
            inputClassName="bg-[#0b1324]! border-white/10! text-white! text-xs! h-10! placeholder:text-slate-500!"
          />
        </div>

        {/* Operating Days & Booking Duration */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormInput
            control={form.control}
            name="operatingDays"
            label="Operating Days"
            placeholder="Monday - Sunday"
            inputClassName="bg-[#0b1324]! border-white/10! text-white! text-xs! h-10! placeholder:text-slate-500!"
          />

          <FormInput
            control={form.control}
            name="bookingDuration"
            label="Booking Duration (Hours)*"
            type="number"
            placeholder="4"
            inputClassName="bg-[#0b1324]! border-white/10! text-white! text-xs! h-10! placeholder:text-slate-500!"
          />
        </div>

        {/* Advance Booking Limit & Pricing Deposit */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormInput
            control={form.control}
            name="advanceBookingLimitDays"
            label="Advance Booking Limit (Days)"
            type="number"
            placeholder="30"
            inputClassName="bg-[#0b1324]! border-white/10! text-white! text-xs! h-10! placeholder:text-slate-500!"
          />

          <FormSelect
            control={form.control}
            name="pricingDeposit"
            label="Pricing & Deposit"
            triggerClassName="bg-[#0b1324]! border-white/10! text-white! text-xs! h-10!"
          >
            <SelectItem value="Direct Rental Charge">Direct Rental Charge</SelectItem>
            <SelectItem value="Complimentary">Complimentary</SelectItem>
          </FormSelect>
        </div>

        {/* Rental Fee & Status */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormInput
            control={form.control}
            name="rentalFee"
            label="Rental Fee (JMD)"
            type="number"
            placeholder="10000"
            inputClassName="bg-[#0b1324]! border-white/10! text-white! text-xs! h-10! placeholder:text-slate-500!"
          />

          <FormSelect
            control={form.control}
            name="status"
            label="Status"
            triggerClassName="bg-[#0b1324]! border-white/10! text-white! text-xs! h-10!"
          >
            <SelectItem value="Active (Available for Residents)">
              Active (Available for Residents)
            </SelectItem>
            <SelectItem value="Partial (Maintenance)">
              Partial (Maintenance)
            </SelectItem>
            <SelectItem value="Inactive">Inactive</SelectItem>
          </FormSelect>
        </div>

        {/* Require Property Manager Approval Checkbox */}
        <div className="pt-1">
          <FormCheckbox
            control={form.control}
            name="requireApproval"
            label="Require Property Manager Approval"
            description="If enabled, bookings enter approval queue before confirmation"
          />
        </div>

        {/* Description */}
        <FormTextarea
          control={form.control}
          name="description"
          label="Description *"
          placeholder="Air-conditioned main banquet venue with catering prep counter, banquet tables..."
          inputClassName="bg-[#0b1324]! border-white/10! text-white! text-xs! min-h-[75px]! placeholder:text-slate-500!"
        />

        {/* Cancellation Rules */}
        <FormInput
          control={form.control}
          name="cancellationRules"
          label="Cancellation Rules"
          placeholder="48 hours advance notice required for 100% security deposit refund."
          inputClassName="bg-[#0b1324]! border-white/10! text-white! text-xs! h-10! placeholder:text-slate-500!"
        />

        {/* Rules & Bylaws */}
        <FormTextarea
          control={form.control}
          name="rulesAndBylaws"
          label="Rules & Bylaws (One per line)"
          inputClassName="bg-[#0b1324]! border-white/10! text-white! text-xs! min-h-[75px]! placeholder:text-slate-500!"
        />

        {/* Included Items with quick-add chips */}
        <div>
          <div className="flex items-center justify-between gap-2 mb-1.5 flex-wrap">
            <span className="text-xs font-medium text-slate-200">
              Included Items &amp; Gear (One per line)
            </span>
            <div className="flex items-center gap-1.5 flex-wrap">
              <button
                type="button"
                onClick={() => handleAddQuickItem("80 Banquet Chairs & 10 Round Tables")}
                className="text-[10px] bg-[#1e293b] hover:bg-[#334155] px-2 py-0.5 rounded text-[#94a3b8] transition-colors"
              >
                + 80 Banquet Chairs
              </button>
              <button
                type="button"
                onClick={() => handleAddQuickItem("Food Prep Kitchenette & Large Refrigerator")}
                className="text-[10px] bg-[#1e293b] hover:bg-[#334155] px-2 py-0.5 rounded text-[#94a3b8] transition-colors"
              >
                + Kitchenette
              </button>
              <button
                type="button"
                onClick={() => handleAddQuickItem("High-Definition PA & Bluetooth Speakers")}
                className="text-[10px] bg-[#1e293b] hover:bg-[#334155] px-2 py-0.5 rounded text-[#94a3b8] transition-colors"
              >
                + PA Speakers
              </button>
            </div>
          </div>
          <FormTextarea
            control={form.control}
            name="includedItems"
            inputClassName="bg-[#0b1324]! border-white/10! text-white! text-xs! min-h-[65px]! placeholder:text-slate-500!"
          />
        </div>

        {/* Available Booking Slots */}
        <FormTextarea
          control={form.control}
          name="availableBookingSlots"
          label="Available Booking Slots (One per line)"
          inputClassName="bg-[#0b1324]! border-white/10! text-white! text-xs! min-h-[65px]! placeholder:text-slate-500!"
        />

        {/* Footer Actions */}
        <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/5">
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            className="px-4 py-2.5 rounded-xl bg-[#1e293b] hover:bg-[#334155] text-xs font-medium text-white transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-5 py-2.5 rounded-xl bg-[#2563eb] hover:bg-[#1d4ed8] text-xs font-semibold text-white shadow-md transition-colors cursor-pointer"
          >
            Create Amenity
          </button>
        </div>
      </ReuseableForm>
    </ReuseableModal>
  );
};

export default CreateAmenityModal;
