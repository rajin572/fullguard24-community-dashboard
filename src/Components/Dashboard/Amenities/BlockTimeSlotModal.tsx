import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Ban } from "lucide-react";
import ReuseableModal from "@/Components/ui/CustomUi/ReuseableModal";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import {
  FormInput,
  FormSelect,
} from "@/Components/ui/CustomUi/ReuseForm/Form";
import { SelectItem } from "@/Components/ui/select";
// import { useBlockFacilitySlotMutation } from "@/redux/features/amenity/amenityApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

const blockTimeSlotSchema = z.object({
  dateToBlock: z.string().min(1, "Date to block is required"),
  timeSlot: z.string().min(1, "Time slot is required"),
  reason: z.string().min(1, "Reason is required"),
});

type FormValues = z.infer<typeof blockTimeSlotSchema>;

interface BlockTimeSlotModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  facilityName?: string;
  onSuccess?: () => void;
}

const BlockTimeSlotModal: React.FC<BlockTimeSlotModalProps> = ({
  open,
  onOpenChange,
  facilityName = "Clubhouse Grand Hall & Event Deck",
  onSuccess,
}) => {
  const form = useForm<FormValues>({
    resolver: zodResolver(blockTimeSlotSchema),
    defaultValues: {
      dateToBlock: "2026-10-18",
      timeSlot: "Morning (9:00 AM – 1:00 PM)",
      reason: "HVAC Maintenance & Deep Chemical Sanitation",
    },
  });

  // TODO: wire to useBlockFacilitySlotMutation once the endpoint exists.
  /*
  const [blockFacilitySlot, { isLoading }] = useBlockFacilitySlotMutation();

  const onSubmit = async (values: FormValues) => {
    const res = await tryCatchWrapper(
      blockFacilitySlot,
      {
        body: {
          facilityName,
          dateToBlock: values.dateToBlock,
          timeSlot: values.timeSlot,
          reason: values.reason,
        },
      },
      {
        toastLoadingMessage: "Applying time slot block...",
        toastSuccessMessage: "Facility slot blocked successfully",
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
      title="Block Facility Time Slot"
      headerClassName="hidden"
      className="max-w-md bg-[#0d1527] border-white/10 text-white p-6"
    >
      {/* Header */}
      <div className="flex items-start gap-3 pb-4 border-b border-white/5">
        <div className="p-2 rounded-xl bg-[#e11d48]/15 text-[#f43f5e] shrink-0 mt-0.5">
          <Ban className="size-5" />
        </div>
        <div>
          <h2 className="text-base sm:text-lg font-bold text-white tracking-tight">
            Block Facility Time Slot
          </h2>
          <p className="text-xs text-[#94a3b8] mt-1">
            Prevent resident bookings for {facilityName} during maintenance, sanitization, or estate inspections.
          </p>
        </div>
      </div>

      <ReuseableForm form={form} onSubmit={onSubmit} className="space-y-4 pt-4">
        <FormInput
          control={form.control}
          name="dateToBlock"
          label="Date to Block *"
          placeholder="YYYY-MM-DD"
          inputClassName="bg-[#0b1324]! border-white/10! text-white! text-xs! h-10! placeholder:text-slate-500!"
        />

        <FormSelect
          control={form.control}
          name="timeSlot"
          label="Time Slot or Session"
          triggerClassName="bg-[#0b1324]! border-white/10! text-white! text-xs! h-10!"
        >
          <SelectItem value="Morning (9:00 AM – 1:00 PM)">
            Morning (9:00 AM – 1:00 PM)
          </SelectItem>
          <SelectItem value="Afternoon (1:30 PM – 5:30 PM)">
            Afternoon (1:30 PM – 5:30 PM)
          </SelectItem>
          <SelectItem value="Evening (6:00 PM – 10:00 PM)">
            Evening (6:00 PM – 10:00 PM)
          </SelectItem>
          <SelectItem value="Full Day Closure">
            Full Day Closure
          </SelectItem>
        </FormSelect>

        <FormInput
          control={form.control}
          name="reason"
          label="Reason / Work Order Reference *"
          placeholder="HVAC Maintenance & Deep Chemical Sanitation"
          inputClassName="bg-[#0b1324]! border-white/10! text-white! text-xs! h-10! placeholder:text-slate-500!"
        />

        <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/5">
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            className="px-4 py-2 rounded-xl bg-[#1e293b] hover:bg-[#334155] text-xs font-medium text-white transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-4 py-2 rounded-xl bg-[#e11d48] hover:bg-[#be123c] text-xs font-semibold text-white shadow-md transition-colors cursor-pointer"
          >
            Apply Block
          </button>
        </div>
      </ReuseableForm>
    </ReuseableModal>
  );
};

export default BlockTimeSlotModal;
