import React from "react";
import ReuseableModal from "@/Components/ui/CustomUi/ReuseableModal";
import { IAmenityReservationItem } from "@/types";

interface ReservationDetailModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  reservation: IAmenityReservationItem | null;
  onMarkCompleted?: (reservation: IAmenityReservationItem) => void;
  onCancelBooking?: (reservation: IAmenityReservationItem) => void;
}

const ReservationDetailModal: React.FC<ReservationDetailModalProps> = ({
  open,
  onOpenChange,
  reservation,
  onMarkCompleted,
  onCancelBooking,
}) => {
  if (!reservation) return null;

  return (
    <ReuseableModal
      open={open}
      onOpenChange={onOpenChange}
      title={`RESERVATION #${reservation.reservationCode}`}
      headerClassName="hidden"
      className="max-w-lg bg-[#0d1527] border-white/10 text-white max-h-[90vh] overflow-y-auto p-6"
    >
      {/* Header */}
      <div className="pb-4 border-b border-white/5">
        <span className="text-xs font-bold tracking-wider uppercase text-[#38bdf8] block">
          RESERVATION #{reservation.reservationCode}
        </span>
        <h2 className="text-lg font-bold text-white tracking-tight mt-1">
          {reservation.amenityName}
        </h2>
      </div>

      <div className="space-y-4 pt-4">
        {/* Info Grid Box */}
        <div className="rounded-xl border border-white/5 bg-[#090f1d] p-4 grid grid-cols-2 gap-y-4 gap-x-4">
          <div>
            <span className="text-[11px] text-[#64748b] block">Resident Name</span>
            <span className="text-sm font-semibold text-white mt-0.5 block">
              {reservation.residentName}
            </span>
          </div>

          <div>
            <span className="text-[11px] text-[#64748b] block">Lot Number</span>
            <span className="text-sm font-semibold text-[#60a5fa] mt-0.5 block">
              {reservation.lotNumber}
            </span>
          </div>

          <div>
            <span className="text-[11px] text-[#64748b] block">Scheduled Date</span>
            <span className="text-sm font-semibold text-white mt-0.5 block">
              {reservation.scheduledDate}
            </span>
          </div>

          <div>
            <span className="text-[11px] text-[#64748b] block">Time Slot</span>
            <span className="text-sm font-semibold text-white mt-0.5 block">
              {reservation.timeSlot}
            </span>
          </div>

          <div>
            <span className="text-[11px] text-[#64748b] block">Guest Count</span>
            <span className="text-sm font-semibold text-white mt-0.5 block">
              {reservation.guestCountLabel || `${reservation.guestCount} Persons`}
            </span>
          </div>

          <div>
            <span className="text-[11px] text-[#64748b] block">Status</span>
            <span className="text-sm font-semibold text-[#10b981] mt-0.5 block">
              {reservation.status}
            </span>
          </div>
        </div>

        {/* Purpose / Event Details */}
        <div>
          <span className="text-[10px] font-bold tracking-wider uppercase text-[#64748b] block mb-1.5">
            PURPOSE / EVENT DETAILS
          </span>
          <div className="rounded-xl border border-white/5 bg-[#090f1d] p-3 text-xs text-[#cbd5e1] leading-relaxed">
            {reservation.purpose}
          </div>
        </div>

        {/* Notes & Deposit Info */}
        <div>
          <span className="text-[10px] font-bold tracking-wider uppercase text-[#64748b] block mb-1.5">
            NOTES &amp; DEPOSIT INFO
          </span>
          <div className="rounded-xl border border-white/5 bg-[#090f1d] p-3 text-xs text-[#cbd5e1] leading-relaxed">
            {reservation.notesAndDeposit || "Lot verified. Standard reservation security protocol applies."}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-between gap-3 pt-4 border-t border-white/5">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                onOpenChange(false);
                onMarkCompleted?.(reservation);
              }}
              className="px-4 py-2 rounded-xl bg-[#1e293b] hover:bg-[#334155] text-xs font-medium text-white transition-colors cursor-pointer"
            >
              Mark as Completed
            </button>

            <button
              type="button"
              onClick={() => {
                onOpenChange(false);
                onCancelBooking?.(reservation);
              }}
              className="px-4 py-2 rounded-xl bg-[#ef4444]/20 hover:bg-[#ef4444]/30 border border-[#ef4444]/40 text-[#f87171] text-xs font-semibold transition-colors cursor-pointer"
            >
              Cancel Booking
            </button>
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
  );
};

export default ReservationDetailModal;
