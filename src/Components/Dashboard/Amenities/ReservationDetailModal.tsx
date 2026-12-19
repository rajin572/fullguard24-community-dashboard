import React, { useState } from "react";
import ReuseableModal from "@/Components/ui/CustomUi/ReuseableModal";
import ConfirmModal from "@/Components/ui/CustomUi/Modal/ConfirmModal";
import { IAmenityBooking } from "@/types";
import {
  useCancelAmenityBookingMutation,
  useMarkBookingCompletedMutation,
} from "@/redux/features/amenity/amenityApi";
import tryCatchWrapper from "@/utils/tryCatchWrapper";
import { cn } from "@/lib/utils";
import { useCanManage } from "@/hooks/usePermissions";
import BookingStatusBadge from "./BookingStatusBadge";
import {
  bookingAmenityName,
  bookingResidentName,
  bookingSlotLabel,
  formatBookingMoney,
  formatDisplayDate,
  formatDueDateTime,
  OFFLINE_PAYMENT_TYPE_LABELS,
} from "./amenityConstants";

type BookingAction = "complete" | "cancel";

interface ReservationDetailModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  booking: IAmenityBooking | null;
}

const SECTION_LABEL = "text-[10px] font-bold tracking-wider uppercase text-[#64748b] block mb-1.5";
const BOX = "rounded-xl border border-white/5 bg-[#090f1d] p-4 grid grid-cols-2 gap-y-4 gap-x-4";

const InfoItem: React.FC<{ label: string; children: React.ReactNode }> = ({ label, children }) => (
  <div className="min-w-0">
    <span className="text-[11px] text-[#64748b] block">{label}</span>
    <span className="text-sm font-semibold text-white mt-0.5 block break-words">{children}</span>
  </div>
);

const ReservationDetailModal: React.FC<ReservationDetailModalProps> = ({ open, onOpenChange, booking }) => {
  const [action, setAction] = useState<BookingAction | null>(null);
  const canManage = useCanManage();
  const [markCompleted, { isLoading: isCompleting }] = useMarkBookingCompletedMutation();
  const [cancelBooking, { isLoading: isCancelling }] = useCancelAmenityBookingMutation();

  if (!booking) return null;

  const status = booking.booking_status;
  const canComplete = canManage && status === "confirmed";
  // Only a pending booking can be cancelled; once confirmed it stays.
  const canCancel = canManage && status === "pending";
  const residentName = bookingResidentName(booking);
  const who = residentName ?? booking.lot_number ?? "this resident";
  // Calendar items have no payment fields; the section shows only when the list row supplied them.
  const hasPayment = booking.pricing_type != null || booking.payment_status != null;
  const isPaid = booking.payment_status === "paid";

  // PUT /v1/booking-mark-completed/:id  or  POST /v1/amenity-bookings/:id (cancel)
  const handleConfirm = async (record: IAmenityBooking) => {
    const res =
      action === "complete"
        ? await tryCatchWrapper(markCompleted, { params: { id: record.id } }, { toastLoadingMessage: "Completing booking..." })
        : await tryCatchWrapper(cancelBooking, { params: { id: record.id } }, { toastLoadingMessage: "Cancelling booking..." });
    if (res?.success) {
      setAction(null);
      onOpenChange(false);
    }
  };

  return (
    <>
      <ReuseableModal
        open={open}
        onOpenChange={onOpenChange}
        title={booking.booking_reference ?? `Reservation #${booking.id}`}
        headerClassName="hidden"
        className="max-w-lg bg-[#0d1527] border-white/10 text-white p-6"
      >
        <div className="pb-4 border-b border-white/5">
          <span className="text-xs font-bold tracking-wider uppercase text-[#38bdf8] block">
            {booking.booking_reference ?? `RESERVATION #${booking.id}`}
          </span>
          <h2 className="text-lg font-bold text-white tracking-tight mt-1 line-clamp-2">{bookingAmenityName(booking)}</h2>
        </div>

        <div className="space-y-4 pt-4">
          <div className={BOX}>
            {residentName && <InfoItem label="Resident Name">{residentName}</InfoItem>}
            <InfoItem label="Lot Number">
              <span className="text-[#60a5fa]">{booking.lot_number ?? "—"}</span>
            </InfoItem>
            <InfoItem label="Scheduled Date">{formatDisplayDate(booking.booking_date)}</InfoItem>
            <InfoItem label="Time Slot">{bookingSlotLabel(booking)}</InfoItem>
            {booking.attendees != null && <InfoItem label="Attendees">{booking.attendees} Persons</InfoItem>}
            <InfoItem label="Status">
              <BookingStatusBadge status={status} />
            </InfoItem>
          </div>

          {booking.event_title && (
            <div>
              <span className={SECTION_LABEL}>EVENT / PURPOSE</span>
              <div className="rounded-xl border border-white/5 bg-[#090f1d] p-3 text-xs text-[#cbd5e1] leading-relaxed">
                {booking.event_title}
              </div>
            </div>
          )}

          {hasPayment && (
            <div>
              <span className={SECTION_LABEL}>PAYMENT</span>
              <div className={BOX}>
                <InfoItem label="Pricing Type">{booking.pricing_type ?? "—"}</InfoItem>
                <InfoItem label="Payment Status">
                  <span
                    className={cn(
                      "px-2.5 py-0.5 rounded-full text-xs font-semibold inline-block border capitalize",
                      isPaid
                        ? "bg-[#064e3b]/60 text-[#34d399] border-[#10b981]/30"
                        : "bg-[#713f12]/50 text-[#facc15] border-[#eab308]/30"
                    )}
                  >
                    {booking.payment_status ?? "unpaid"}
                  </span>
                </InfoItem>
                {booking.pricing_type !== "Free" && (
                  <InfoItem label="Rental Fee">{formatBookingMoney(booking.rental_fee, booking.currency)}</InfoItem>
                )}
                {booking.pricing_type === "Refundable Security Deposit" && (
                  <InfoItem label="Security Deposit">
                    {formatBookingMoney(booking.security_money, booking.currency)}
                  </InfoItem>
                )}
                {booking.payment_method && booking.pricing_type !== "Free" && (
                  <InfoItem label="Payment Method">
                    {booking.payment_method === "offline"
                      ? OFFLINE_PAYMENT_TYPE_LABELS[booking.offline_payment_type ?? ""] ?? "Pay Later at Office"
                      : "Online (Card)"}
                  </InfoItem>
                )}
                {!isPaid && booking.payment_due_at && (
                  <InfoItem label="Pay By">{formatDueDateTime(booking.payment_due_at)}</InfoItem>
                )}
                {booking.amount_received != null && (
                  <InfoItem label="Amount Received">
                    {formatBookingMoney(booking.amount_received, booking.currency)}
                  </InfoItem>
                )}
                {booking.receipt_no && <InfoItem label="Receipt No.">{booking.receipt_no}</InfoItem>}
                {booking.paid_at && <InfoItem label="Paid On">{formatDueDateTime(booking.paid_at)}</InfoItem>}
                {booking.payment_note && <InfoItem label="Payment Note">{booking.payment_note}</InfoItem>}
              </div>
            </div>
          )}

          {(booking.user?.email || booking.user?.phone) && (
            <div>
              <span className={SECTION_LABEL}>CONTACT</span>
              <div className={BOX}>
                <InfoItem label="Email">{booking.user?.email ?? "—"}</InfoItem>
                <InfoItem label="Phone">{booking.user?.phone ?? "—"}</InfoItem>
              </div>
            </div>
          )}

          <div className="flex items-center justify-between gap-3 pt-4 border-t border-white/5">
            <div className="flex items-center gap-2">
              {canComplete && (
                <button
                  type="button"
                  onClick={() => setAction("complete")}
                  className="px-4 py-2 rounded-xl bg-[#1e293b] hover:bg-[#334155] text-xs font-medium text-white transition-colors cursor-pointer"
                >
                  Mark as Completed
                </button>
              )}
              {canCancel && (
                <button
                  type="button"
                  onClick={() => setAction("cancel")}
                  className="px-4 py-2 rounded-xl bg-[#ef4444]/20 hover:bg-[#ef4444]/30 border border-[#ef4444]/40 text-[#f87171] text-xs font-semibold transition-colors cursor-pointer"
                >
                  Cancel Booking
                </button>
              )}
            </div>
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              className="px-4 py-2 rounded-xl bg-[#1e293b] hover:bg-[#334155] text-xs font-medium text-white transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </ReuseableModal>

      <ConfirmModal<IAmenityBooking>
        open={action != null}
        onCancel={() => setAction(null)}
        currentRecord={booking}
        onConfirm={handleConfirm}
        title={action === "complete" ? "Mark Booking as Completed" : "Cancel Booking"}
        description={
          action === "complete"
            ? `Mark the booking for ${who} on ${formatDisplayDate(booking.booking_date)} as completed?`
            : `Cancel the booking for ${who} on ${formatDisplayDate(booking.booking_date)}? The slot opens up for others.`
        }
        confirmText={action === "complete" ? "Mark Completed" : "Cancel Booking"}
        cancelText="Back"
        variant={action === "complete" ? "success" : "danger"}
        iconPreset={action === "complete" ? "approve" : "cancel"}
        loading={isCompleting || isCancelling}
      />
    </>
  );
};

export default ReservationDetailModal;
