import React from "react";
import { Eye, Edit3, Ban } from "lucide-react";
import { IAmenityItem } from "@/types";
import { cn } from "@/lib/utils";

interface AmenityCardProps {
  amenity: IAmenityItem;
  onViewDetails: (amenity: IAmenityItem) => void;
  onEdit: (amenity: IAmenityItem) => void;
  onDeactivate: (amenity: IAmenityItem) => void;
}

const AmenityCard: React.FC<AmenityCardProps> = ({
  amenity,
  onViewDetails,
  onEdit,
  onDeactivate,
}) => {
  const isAvailable = amenity.availabilityStatus === "Available for Booking";
  const isPartial = amenity.availabilityStatus === "Partial (Maintenance)";

  return (
    <div className="rounded-2xl border border-white/5 bg-[#0f172a]/70 backdrop-blur-md p-5 flex flex-col justify-between hover:border-white/10 transition-all duration-200">
      {/* Top Header */}
      <div>
        <h3 className="text-base font-bold text-[#60a5fa] leading-snug">
          {amenity.tagline || amenity.name}
        </h3>
        <p className="text-xs text-[#94a3b8] mt-1.5 line-clamp-2 leading-relaxed">
          {amenity.description}
        </p>

        {/* INCLUDED FACILITIES & EQUIPMENT */}
        <div className="mt-4">
          <div className="text-[10px] font-bold tracking-wider uppercase text-[#64748b] mb-2">
            INCLUDED FACILITIES &amp; EQUIPMENT
          </div>
          <div className="space-y-1.5">
            {amenity.includedEquipment.slice(0, 3).map((item, idx) => (
              <div
                key={idx}
                className="rounded-lg bg-[#0b1324] border border-white/5 px-2.5 py-1.5 flex items-center gap-2 text-xs text-[#cbd5e1]"
              >
                <span className="size-2 rounded-full bg-[#10b981] shrink-0" />
                <span className="truncate">{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Specs 2x2 Grid */}
        <div className="grid grid-cols-2 gap-x-4 gap-y-2 mt-4 pt-3 pb-3 border-t border-b border-white/5 text-xs">
          <div>
            <span className="text-[#64748b] block text-[11px]">Capacity</span>
            <span className="text-white font-medium flex items-center gap-1 mt-0.5">
              <span className="text-[#94a3b8]">👤</span> {amenity.capacity} Persons
            </span>
          </div>

          <div>
            <span className="text-[#64748b] block text-[11px]">Operating Hours</span>
            <span className="text-white font-medium mt-0.5 block truncate">
              {amenity.operatingHours}
            </span>
          </div>

          <div>
            <span className="text-[#64748b] block text-[11px]">Booking Duration</span>
            <span className="text-white font-medium mt-0.5 block">
              {amenity.bookingDuration}
            </span>
          </div>

          <div>
            <span className="text-[#64748b] block text-[11px]">Fee / Deposit</span>
            <span className="text-[#10b981] font-medium mt-0.5 block truncate">
              {amenity.feeDeposit}
            </span>
          </div>
        </div>

        {/* Booking Availability & Policy */}
        <div className="mt-3 flex items-center justify-between gap-2 text-xs">
          <span className="text-[#64748b] text-[11px]">Booking Availability</span>
          <span
            className={cn(
              "px-2.5 py-0.5 rounded-full text-[11px] font-semibold border",
              isAvailable &&
              "bg-[#064e3b]/60 text-[#34d399] border-[#10b981]/30",
              isPartial &&
              "bg-[#713f12]/50 text-[#facc15] border-[#eab308]/30",
              !isAvailable &&
              !isPartial &&
              "bg-[#7f1d1d]/50 text-[#f87171] border-[#ef4444]/30"
            )}
          >
            {amenity.availabilityStatus}
          </span>
        </div>

        <div className="mt-1 flex items-center justify-between text-[11px] text-[#94a3b8]">
          <span>Advance Window: <strong className="text-white font-medium">{amenity.advanceWindow}</strong></span>
          <span>Approval: <strong className="text-white font-medium">{amenity.approvalType}</strong></span>
        </div>
      </div>

      {/* Bottom Footer Row */}
      <div className="mt-5 pt-3 border-t border-white/5 flex items-center justify-between gap-2">
        <div>
          {amenity.upcomingBookingsCount > 0 ? (
            <span className="text-xs font-semibold text-[#34d399]">
              {amenity.upcomingBookingsCount} upcoming booking{amenity.upcomingBookingsCount > 1 ? "s" : ""}
            </span>
          ) : (
            <span className="text-xs text-[#64748b]">
              No upcoming bookings
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => onViewDetails(amenity)}
            className="rounded-lg bg-[#1e293b] hover:bg-[#334155] text-xs font-medium text-white px-3 py-1.5 flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Eye className="size-3.5 text-[#94a3b8]" />
            Details
          </button>

          <button
            type="button"
            onClick={() => onEdit(amenity)}
            title="Edit Configuration"
            className="rounded-lg bg-[#1e293b] hover:bg-[#334155] p-1.5 text-[#94a3b8] hover:text-white transition-colors cursor-pointer"
          >
            <Edit3 className="size-3.5" />
          </button>

          <button
            type="button"
            onClick={() => onDeactivate(amenity)}
            title="Deactivate Amenity"
            className="rounded-lg bg-[#1e293b] hover:bg-[#451a1a] p-1.5 text-[#ef4444]/80 hover:text-[#ef4444] transition-colors cursor-pointer"
          >
            <Ban className="size-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default AmenityCard;

