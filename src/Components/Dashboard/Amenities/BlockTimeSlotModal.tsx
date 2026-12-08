import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import dayjs from "dayjs";
import { Ban } from "lucide-react";
import ReuseableModal from "@/Components/ui/CustomUi/ReuseableModal";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import { FormDatePicker, FormInput, FormSelect } from "@/Components/ui/CustomUi/ReuseForm/Form";
import { SelectItem } from "@/Components/ui/select";
import {
  MODAL_FIELD_CLASS,
  MODAL_FORM_CLASS,
  MODAL_PICKER_CLASS,
} from "@/Components/Dashboard/Governance/shared/governanceStyles";
import GovernanceFieldLabel from "@/Components/Dashboard/Governance/shared/GovernanceFieldLabel";
import { blockTimeSlotSchema, BlockTimeSlotFormValues } from "@/schemas/blockTimeSlot";
import {
  useBlockAmenitySlotMutation,
  useGetAmenityDetailsQuery,
} from "@/redux/features/amenity/amenityApi";
import tryCatchWrapper from "@/utils/tryCatchWrapper";
import { buildBlockFormData } from "./amenityConstants";

export interface IBlockSlotTarget {
  amenityId: number;
  amenityName: string;
  /** YYYY-MM-DD to start from. */
  date?: string;
  /** Slot label to start from. */
  slotLabel?: string;
}

interface BlockTimeSlotModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  target: IBlockSlotTarget | null;
}

const DEFAULT_VALUES = {
  blockedDate: undefined as unknown as Date,
  slotLabel: "",
  reason: "",
};

const BlockTimeSlotModal: React.FC<BlockTimeSlotModalProps> = ({ open, onOpenChange, target }) => {
  const form = useForm<BlockTimeSlotFormValues>({
    resolver: zodResolver(blockTimeSlotSchema),
    defaultValues: DEFAULT_VALUES,
  });

  // GET /v1/amenities/:id → the amenity's own slots, so slot_name matches the backend's format.
  const { data, isFetching } = useGetAmenityDetailsQuery(
    { id: target?.amenityId ?? 0 },
    { skip: !open || !target }
  );
  const slots = data?.data?.available_booking_slots ?? [];

  useEffect(() => {
    if (open && target) {
      const date = target.date && !dayjs(target.date).isBefore(dayjs(), "day") ? dayjs(target.date).toDate() : undefined;
      form.reset({ ...DEFAULT_VALUES, blockedDate: date as Date, slotLabel: target.slotLabel ?? "" });
    }
  }, [open, target, form]);

  const [blockAmenitySlot, { isLoading }] = useBlockAmenitySlotMutation();

  const handleOpenChange = (next: boolean) => {
    if (!next) form.reset(DEFAULT_VALUES);
    onOpenChange(next);
  };

  // POST /v1/amenities/:id/block (form-data: blocked_date, slot_name, reason)
  const onSubmit = async (values: BlockTimeSlotFormValues) => {
    if (!target) return;
    const res = await tryCatchWrapper(
      blockAmenitySlot,
      { params: { id: target.amenityId }, body: buildBlockFormData(values) },
      { toastLoadingMessage: "Blocking time slot..." }
    );
    if (res?.success) handleOpenChange(false);
  };

  return (
    <ReuseableModal
      open={open}
      onOpenChange={handleOpenChange}
      title="Block Facility Time Slot"
      headerClassName="hidden"
      className="max-w-md bg-[#0d1527] border-white/10 text-white p-6"
    >
      <div className="flex items-start gap-3 pb-4 border-b border-white/5">
        <div className="p-2 rounded-xl bg-[#e11d48]/15 text-[#f43f5e] shrink-0 mt-0.5">
          <Ban className="size-5" />
        </div>
        <div className="min-w-0">
          <h2 className="text-base sm:text-lg font-bold text-white tracking-tight">Block Facility Time Slot</h2>
          <p className="text-xs text-[#94a3b8] mt-1">
            Prevent resident bookings of <span className="text-white">{target?.amenityName}</span> for scheduled
            maintenance, sanitization, or estate inspections.
          </p>
        </div>
      </div>

      <ReuseableForm form={form} onSubmit={onSubmit} className={`${MODAL_FORM_CLASS} pt-4`}>
        <FormDatePicker
          control={form.control}
          name="blockedDate"
          label={<GovernanceFieldLabel required>Date to Block</GovernanceFieldLabel>}
          placeholder="Pick a date"
          formatString="MM/dd/yyyy"
          disablePast
          showIcon={false}
          triggerClassName={MODAL_PICKER_CLASS}
        />

        <FormSelect
          control={form.control}
          name="slotLabel"
          label={<GovernanceFieldLabel required>Time Slot or Session</GovernanceFieldLabel>}
          placeholder={isFetching ? "Loading slots..." : slots.length === 0 ? "No slots set for this amenity" : "Select a slot"}
          triggerClassName="bg-[#0b1324]! border-white/15! text-white! text-[11px]! h-[38px]! rounded-lg!"
        >
          {slots.map((slot) => (
            <SelectItem key={slot.label} value={slot.label}>
              {slot.label}
            </SelectItem>
          ))}
        </FormSelect>

        <FormInput
          control={form.control}
          name="reason"
          label={<GovernanceFieldLabel required>Reason / Work Order Reference</GovernanceFieldLabel>}
          placeholder="e.g. HVAC Maintenance & Deep Chemical Sanitation"
          inputClassName={MODAL_FIELD_CLASS}
        />

        <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/5">
          <button
            type="button"
            onClick={() => handleOpenChange(false)}
            className="px-4 py-2 rounded-xl bg-[#1e293b] hover:bg-[#334155] text-xs font-medium text-white transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isLoading || !target}
            className="px-4 py-2 rounded-xl bg-[#e11d48] hover:bg-[#be123c] disabled:opacity-50 disabled:cursor-not-allowed text-xs font-semibold text-white shadow-md transition-colors cursor-pointer"
          >
            {isLoading ? "Blocking..." : "Apply Block"}
          </button>
        </div>
      </ReuseableForm>
    </ReuseableModal>
  );
};

export default BlockTimeSlotModal;
