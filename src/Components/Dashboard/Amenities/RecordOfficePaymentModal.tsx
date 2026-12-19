import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Check, Info } from "lucide-react";
import ReuseableModal from "@/Components/ui/CustomUi/ReuseableModal";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import ConfirmModal from "@/Components/ui/CustomUi/Modal/ConfirmModal";
import { FormDatePicker, FormInput, FormSelect } from "@/Components/ui/CustomUi/ReuseForm/Form";
import { SelectItem } from "@/Components/ui/select";
import {
  MODAL_FIELD_CLASS,
  MODAL_FORM_CLASS,
  MODAL_PICKER_CLASS,
} from "@/Components/Dashboard/Governance/shared/governanceStyles";
import { recordOfficePaymentSchema, RecordOfficePaymentFormValues } from "@/schemas/recordOfficePayment";
import {
  useCancelAmenityBookingMutation,
  useRecordOfficePaymentMutation,
} from "@/redux/features/amenity/amenityApi";
import { IAmenityBooking } from "@/types";
import tryCatchWrapper from "@/utils/tryCatchWrapper";
import {
  AMENITY_SELECT_CLASS,
  OFFICE_PAYMENT_METHODS,
  bookingAmenityName,
  bookingAmountDue,
  bookingResidentName,
  bookingSlotLabel,
  buildOfficePaymentFormData,
  formatBookingMoney,
  formatDisplayDate,
  formatDueDateTime,
} from "./amenityConstants";

interface RecordOfficePaymentModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  booking: IAmenityBooking | null;
}

const FORM_ID = "record-office-payment-form";

const FieldLabel: React.FC<{ children: string; required?: boolean }> = ({ children, required }) => (
  <span className="text-[10px] font-bold uppercase tracking-wider text-[#94a3b8]">
    {children}
    {required && " *"}
  </span>
);

const InfoItem: React.FC<{ label: string; valueClassName?: string; children: React.ReactNode }> = ({
  label,
  valueClassName = "text-white",
  children,
}) => (
  <div className="min-w-0">
    <span className="block text-[11px] text-[#94a3b8]">{label}</span>
    <span className={`mt-0.5 block break-words text-sm font-semibold ${valueClassName}`}>{children}</span>
  </div>
);

const emptyValues = (amountDue: number): RecordOfficePaymentFormValues => ({
  amountReceived: amountDue > 0 ? amountDue.toLocaleString("en-US") : "",
  paymentMethod: "cash",
  referenceNumber: "",
  paymentDate: new Date(),
  note: "",
});

/** Records a Pay Later booking settled at the management office, or releases its slot. */
const RecordOfficePaymentModal: React.FC<RecordOfficePaymentModalProps> = ({ open, onOpenChange, booking }) => {
  const amountDue = booking ? bookingAmountDue(booking) : 0;
  const [isReleaseOpen, setIsReleaseOpen] = useState(false);

  const form = useForm<RecordOfficePaymentFormValues>({
    resolver: zodResolver(recordOfficePaymentSchema),
    defaultValues: emptyValues(amountDue),
  });
  const [recordOfficePayment] = useRecordOfficePaymentMutation();
  const [cancelBooking] = useCancelAmenityBookingMutation();

  useEffect(() => {
    if (open) form.reset(emptyValues(amountDue));
  }, [open, booking?.id, amountDue, form]);

  if (!booking) return null;

  const residentName = bookingResidentName(booking);
  const residentLine = [residentName, booking.lot_number && `(${booking.lot_number})`].filter(Boolean).join(" ");

  // POST /v1/amenity_booking/:id/record-office-payment. The API marks the booking paid,
  // sends the receipt, activates the Access QR Pass and posts the payment to Finance → Payments.
  const onSubmit = async (values: RecordOfficePaymentFormValues) => {
    const res = await tryCatchWrapper(
      recordOfficePayment,
      { params: { id: booking.id }, body: buildOfficePaymentFormData(values) },
      { toastLoadingMessage: "Recording payment..." }
    );
    if (res?.success) onOpenChange(false);
  };

  // Releasing the slot cancels the booking: POST /v1/amenity-bookings/:id.
  const handleRelease = async () => {
    const res = await tryCatchWrapper(
      cancelBooking,
      { params: { id: booking.id } },
      { toastLoadingMessage: "Releasing slot..." }
    );
    if (res?.success) {
      setIsReleaseOpen(false);
      onOpenChange(false);
    }
  };

  return (
    <>
      <ReuseableModal
        open={open}
        onOpenChange={onOpenChange}
        title="Record Office Payment"
        headerClassName="hidden"
        maxWidth="sm:max-w-[560px]"
        className="bg-[#0d1527] border-white/10 text-white p-6"
        bodyClassName="p-0"
      >
        <div className="pb-4 border-b border-white/5 pr-8">
          <span className="block text-xs font-bold uppercase tracking-wider text-[#f59e0b]">
            {booking.booking_reference ?? `Reservation #${booking.id}`} · Pay at Office
          </span>
          <h2 className="mt-1 text-lg font-bold tracking-tight text-white">Record Office Payment</h2>
          <p className="mt-0.5 text-xs text-[#94a3b8]">
            {bookingAmenityName(booking)}
            {residentLine && ` · ${residentLine}`}
          </p>
        </div>

        <div className="space-y-4 pt-4">
          <div className="grid grid-cols-2 gap-x-4 gap-y-4 rounded-xl border border-white/10 bg-[#090f1d] p-4">
            <InfoItem label="Scheduled Date">{formatDisplayDate(booking.booking_date)}</InfoItem>
            <InfoItem label="Time Slot">{bookingSlotLabel(booking)}</InfoItem>
            <InfoItem label="Amount Due" valueClassName="text-[#f59e0b]">
              {formatBookingMoney(String(amountDue), booking.currency)}
            </InfoItem>
            <InfoItem label="Pay By" valueClassName="text-[#f87171]">
              {formatDueDateTime(booking.payment_due_at)}
            </InfoItem>
            <InfoItem label="Payment Choice">Pay Later at Office</InfoItem>
            <InfoItem label="Booking Status" valueClassName="text-[#f59e0b] uppercase">
              Payment Pending
            </InfoItem>
          </div>

          <ReuseableForm id={FORM_ID} form={form} onSubmit={onSubmit} className={MODAL_FORM_CLASS}>
            <div className="grid grid-cols-1 items-start gap-4 sm:grid-cols-2">
              <FormInput
                control={form.control}
                name="amountReceived"
                label={<FieldLabel required>Amount Received (JMD)</FieldLabel>}
                placeholder="e.g. 8,000"
                inputClassName={MODAL_FIELD_CLASS}
              />
              <FormSelect
                control={form.control}
                name="paymentMethod"
                label={<FieldLabel required>Payment Method</FieldLabel>}
                triggerClassName={AMENITY_SELECT_CLASS}
              >
                {OFFICE_PAYMENT_METHODS.map((method) => (
                  <SelectItem key={method.value} value={method.value}>
                    {method.label}
                  </SelectItem>
                ))}
              </FormSelect>
            </div>

            <div className="grid grid-cols-1 items-start gap-4 sm:grid-cols-2">
              <FormInput
                control={form.control}
                name="referenceNumber"
                label={<FieldLabel required>Receipt / Reference No.</FieldLabel>}
                placeholder="e.g. RCPT-PPV2-2026-0412"
                inputClassName={MODAL_FIELD_CLASS}
              />
              <FormDatePicker
                control={form.control}
                name="paymentDate"
                label={<FieldLabel required>Payment Date</FieldLabel>}
                placeholder="Pick a date"
                formatString="yyyy-MM-dd"
                disableFuture
                showIcon={false}
                triggerClassName={MODAL_PICKER_CLASS}
              />
            </div>

            <FormInput
              control={form.control}
              name="note"
              label={<FieldLabel>Note (Optional)</FieldLabel>}
              placeholder="e.g. Paid in full at front desk"
              inputClassName={MODAL_FIELD_CLASS}
            />
          </ReuseableForm>

          <div className="flex items-start gap-2.5 rounded-xl border border-[#3b82f6]/30 bg-[#1e3a8a]/20 px-4 py-3">
            <Info className="mt-0.5 size-3.5 shrink-0 text-[#60a5fa]" />
            <p className="text-[11px] leading-relaxed text-[#cbd5e1]">
              On save, the booking is marked Paid, the receipt is sent to the resident, the Access QR Pass is
              activated, and the payment is posted to Finance → Payments.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/5 pt-4">
            <button
              type="button"
              onClick={() => setIsReleaseOpen(true)}
              className="cursor-pointer rounded-xl border border-[#ef4444]/40 bg-[#ef4444]/15 px-4 py-2 text-xs font-semibold text-[#f87171] transition-colors hover:bg-[#ef4444]/25"
            >
              Release Slot
            </button>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onOpenChange(false)}
                className="cursor-pointer rounded-xl bg-[#1e293b] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#334155]"
              >
                Cancel
              </button>
              <button
                type="submit"
                form={FORM_ID}
                disabled={form.formState.isSubmitting}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#10b981] disabled:cursor-not-allowed disabled:opacity-60 px-4 py-2 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[#059669]"
              >
                <Check className="size-3.5" strokeWidth={3} />
                Mark as Paid &amp; Issue QR
              </button>
            </div>
          </div>
        </div>
      </ReuseableModal>

      <ConfirmModal<IAmenityBooking>
        open={isReleaseOpen}
        onCancel={() => setIsReleaseOpen(false)}
        currentRecord={booking}
        onConfirm={handleRelease}
        title="Release Slot"
        description={`Release ${bookingSlotLabel(booking)} on ${formatDisplayDate(booking.booking_date)}? The booking is cancelled and the slot opens up for other residents.`}
        confirmText="Release Slot"
        cancelText="Back"
        variant="danger"
        iconPreset="cancel"
      />
    </>
  );
};

export default RecordOfficePaymentModal;
