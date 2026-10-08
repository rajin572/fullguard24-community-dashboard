import React from "react";
import { Landmark, Check, Clock } from "lucide-react";
import ReuseableModal from "@/Components/ui/CustomUi/ReuseableModal";
import { IAmenityItem } from "@/types";
import { cn } from "@/lib/utils";

interface AmenityDetailModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  amenity: IAmenityItem | null;
  onEdit?: (amenity: IAmenityItem) => void;
  onDeactivate?: (amenity: IAmenityItem) => void;
}

const AmenityDetailModal: React.FC<AmenityDetailModalProps> = ({
  open,
  onOpenChange,
  amenity,
  onEdit,
  onDeactivate,
}) => {
  if (!amenity) return null;

  return (
    <ReuseableModal
      open={open}
      onOpenChange={onOpenChange}
      title={amenity.name}
      headerClassName="hidden"
      className="max-w-xl bg-[#0d1527] border-white/10 text-white max-h-[90vh] overflow-y-auto p-6"
    >
      {/* Header */}
      <div className="flex items-start gap-3.5 pb-4 border-b border-white/5">
        <div className="p-2.5 rounded-xl bg-[#1e293b] text-[#38bdf8] shrink-0 mt-0.5">
          <Landmark className="size-5" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2.5 flex-wrap">
            <h2 className="text-base sm:text-lg font-bold text-white tracking-tight truncate">
              {amenity.name}
            </h2>
            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-[#064e3b]/70 text-[#34d399] border border-[#10b981]/30">
              ACTIVE
            </span>
          </div>
          <p className="text-xs text-[#94a3b8] mt-1">
            {amenity.location}
          </p>
        </div>
      </div>

      <div className="space-y-5 pt-4">
        {/* Description */}
        <div>
          <span className="text-[10px] font-bold tracking-wider uppercase text-[#64748b] block mb-1.5">
            DESCRIPTION
          </span>
          <p className="text-xs text-[#cbd5e1] leading-relaxed">
            {amenity.description}
          </p>
        </div>

        {/* 4 Stats Grid Box */}
        <div className="rounded-xl border border-white/5 bg-[#090f1d] p-3.5 grid grid-cols-2 sm:grid-cols-4 gap-3 text-center sm:text-left">
          <div>
            <span className="text-[10px] text-[#64748b] block">Capacity</span>
            <span className="text-xs sm:text-sm font-semibold text-white mt-0.5 block">
              {amenity.capacity} Persons
            </span>
          </div>

          <div>
            <span className="text-[10px] text-[#64748b] block">Slot Duration</span>
            <span className="text-xs sm:text-sm font-semibold text-white mt-0.5 block">
              {amenity.bookingDuration}
            </span>
          </div>

          <div>
            <span className="text-[10px] text-[#64748b] block">Advance Window</span>
            <span className="text-xs sm:text-sm font-semibold text-white mt-0.5 block">
              {amenity.advanceWindow}
            </span>
          </div>

          <div>
            <span className="text-[10px] text-[#64748b] block">Security Deposit</span>
            <span className="text-xs sm:text-sm font-semibold text-[#10b981] mt-0.5 block">
              {amenity.rentalFee ? `$${amenity.rentalFee.toLocaleString()} JMD` : "Complimentary"}
            </span>
          </div>
        </div>

        {/* Cancellation Policy */}
        <div>
          <span className="text-[10px] font-bold tracking-wider uppercase text-[#64748b] block mb-1.5">
            CANCELLATION POLICY
          </span>
          <p className="text-xs text-[#cbd5e1] leading-relaxed">
            {amenity.cancellationPolicy ||
              "48 hours advance notice required for 100% security deposit refund. Cancellations under 24 hours incur a $2,500 administrative fee."}
          </p>
        </div>

        {/* Community Bylaws & Space Rules */}
        <div>
          <span className="text-[10px] font-bold tracking-wider uppercase text-[#64748b] block mb-2">
            COMMUNITY BYLAWS &amp; SPACE RULES
          </span>
          <div className="space-y-2">
            {(
              amenity.bylawsAndRules || [
                "Music and amplified sound must conclude strictly by 10:00 PM (Quiet Hours bylaw)",
                "No open flames or indoor pyrotechnics allowed",
                "Decorations must use non-damaging adhesive strips (no nails/staples)",
                "Full JMD $10,000 fee/deposit processed upon post-event Community inspection",
              ]
            ).map((rule, idx) => (
              <div key={idx} className="flex items-start gap-2.5 text-xs text-[#cbd5e1]">
                <Check className="size-3.5 text-[#10b981] shrink-0 mt-0.5" />
                <span>{rule}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Booking Activity */}
        <div>
          <div className="flex items-center gap-1.5 mb-2.5">
            <Clock className="size-3.5 text-[#64748b]" />
            <span className="text-[10px] font-bold tracking-wider uppercase text-[#64748b]">
              RECENT BOOKING ACTIVITY
            </span>
          </div>

          <div className="space-y-2">
            {(
              amenity.recentBookings || [
                {
                  _id: "res-125",
                  residentName: "Jhon Doe",
                  lotNumber: "Lot 125",
                  dateSlot: "2026-09-26 • Morning (9:00 AM – 1:00 PM)",
                  status: "CONFIRMED" as const,
                },
                {
                  _id: "res-003",
                  residentName: "Sarah Chen",
                  lotNumber: "Lot 88",
                  dateSlot: "2026-10-10 • Evening (6:00 PM – 10:00 PM)",
                  status: "PENDING APPROVAL" as const,
                },
              ]
            ).map((booking) => {
              const isConfirmed = booking.status === "CONFIRMED";
              const isPending = booking.status === "PENDING APPROVAL";
              const isCompleted = booking.status === "COMPLETED";

              return (
                <div
                  key={booking._id}
                  className="rounded-xl border border-white/5 bg-[#090f1d] px-3.5 py-2.5 flex items-center justify-between gap-3"
                >
                  <div>
                    <span className="text-xs font-semibold text-white block">
                      {booking.residentName} ({booking.lotNumber})
                    </span>
                    <span className="text-[11px] text-[#94a3b8] mt-0.5 block">
                      {booking.dateSlot}
                    </span>
                  </div>

                  <span
                    className={cn(
                      "px-2.5 py-0.5 rounded text-[10px] font-bold uppercase shrink-0 border",
                      isConfirmed &&
                        "bg-[#064e3b]/60 text-[#34d399] border-[#10b981]/30",
                      isPending &&
                        "bg-[#713f12]/50 text-[#facc15] border-[#eab308]/30",
                      isCompleted &&
                        "bg-white/5 text-slate-300 border-white/10"
                    )}
                  >
                    {booking.status}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer Buttons */}
        <div className="flex items-center justify-between gap-3 pt-4 border-t border-white/5">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                onOpenChange(false);
                onEdit?.(amenity);
              }}
              className="px-4 py-2 rounded-xl bg-[#2563eb] hover:bg-[#1d4ed8] text-xs font-semibold text-white shadow-sm transition-colors cursor-pointer"
            >
              Edit Configuration
            </button>

            <button
              type="button"
              onClick={() => {
                onOpenChange(false);
                onDeactivate?.(amenity);
              }}
              className="px-4 py-2 rounded-xl bg-[#1e293b] hover:bg-[#334155] text-xs font-medium text-white transition-colors cursor-pointer"
            >
              Deactivate Amenity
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

export default AmenityDetailModal;
