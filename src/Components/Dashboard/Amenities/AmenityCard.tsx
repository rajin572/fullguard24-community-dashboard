import React from "react";
import { Eye, Edit3, Power, MapPin, ImageOff } from "lucide-react";
import { IAmenity } from "@/types";
import { cn } from "@/lib/utils";
import AmenityStatusBadge from "./AmenityStatusBadge";
import { amenityPriceLabel } from "./amenityConstants";
import { useCanManage } from "@/hooks/usePermissions";

interface AmenityCardProps {
  amenity: IAmenity;
  onViewDetails: (amenity: IAmenity) => void;
  onEdit: (amenity: IAmenity) => void;
  onToggleStatus: (amenity: IAmenity) => void;
}

const AmenityCard: React.FC<AmenityCardProps> = ({ amenity, onViewDetails, onEdit, onToggleStatus }) => {
  const canManage = useCanManage();
  const isActive = amenity.status === "active";
  const includedItems = amenity.included_items_and_gear ?? [];

  return (
    <div className="rounded-2xl border border-white/5 bg-[#0f172a]/70 backdrop-blur-md overflow-hidden flex flex-col justify-between hover:border-white/10 transition-all duration-200">
      <div>
        <div className="relative h-36 bg-[#0b1324]">
          {amenity.amenity_image ? (
            <img src={amenity.amenity_image} alt={amenity.amenity_name} className="size-full object-cover" />
          ) : (
            <div className="size-full grid place-items-center text-[#475569]">
              <ImageOff className="size-6" />
            </div>
          )}
          <AmenityStatusBadge status={amenity.status} className="absolute top-3 right-3" />
        </div>

        <div className="p-5 pb-0">
          <div className="flex items-center gap-1.5 flex-wrap text-[10px] font-bold tracking-wider uppercase">
            <span className="px-2 py-0.5 rounded bg-[#1e293b] text-[#93c5fd]">{amenity.category}</span>
            {amenity.amenity_type && (
              <span className="px-2 py-0.5 rounded bg-[#1e293b] text-[#cbd5e1]">{amenity.amenity_type}</span>
            )}
          </div>
          <h3 className="mt-2 text-base font-bold text-[#60a5fa] leading-snug line-clamp-2">{amenity.amenity_name}</h3>
          <p className="mt-1 flex items-center gap-1 text-[11px] text-[#94a3b8]">
            <MapPin className="size-3 shrink-0" />
            <span className="truncate">{amenity.location}</span>
          </p>
          <p className="text-xs text-[#94a3b8] mt-2 line-clamp-2 leading-relaxed">{amenity.description}</p>

          {includedItems.length > 0 && (
            <div className="mt-4">
              <div className="text-[10px] font-bold tracking-wider uppercase text-[#64748b] mb-2">
                INCLUDED FACILITIES &amp; EQUIPMENT
              </div>
              <div className="space-y-1.5">
                {includedItems.slice(0, 3).map((item, index) => (
                  <div
                    key={index}
                    className="rounded-lg bg-[#0b1324] border border-white/5 px-2.5 py-1.5 flex items-center gap-2 text-xs text-[#cbd5e1]"
                  >
                    <span className="size-2 rounded-full bg-[#10b981] shrink-0" />
                    <span className="truncate">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="grid grid-cols-2 gap-x-4 gap-y-2 mt-4 pt-3 pb-3 border-t border-b border-white/5 text-xs">
            <div>
              <span className="text-[#64748b] block text-[11px]">Capacity</span>
              <span className="text-white font-medium mt-0.5 block">{amenity.capacity} Persons</span>
            </div>
            <div>
              <span className="text-[#64748b] block text-[11px]">Operating Hours</span>
              <span className="text-white font-medium mt-0.5 block truncate">{amenity.operating_hours}</span>
            </div>
            <div>
              <span className="text-[#64748b] block text-[11px]">Booking Duration</span>
              <span className="text-white font-medium mt-0.5 block">{amenity.booking_duration} Hours</span>
            </div>
            <div>
              <span className="text-[#64748b] block text-[11px]">{amenity.pricing_type}</span>
              <span className="text-[#10b981] font-medium mt-0.5 block truncate" title={amenityPriceLabel(amenity)}>
                {amenityPriceLabel(amenity)}
              </span>
            </div>
          </div>

          <div className="mt-3 flex items-center justify-between text-[11px] text-[#94a3b8]">
            <span>
              Days: <strong className="text-white font-medium">{amenity.operating_days}</strong>
            </span>
            <span>
              Advance: <strong className="text-white font-medium">{amenity.advance_booking_limit} Days</strong>
            </span>
          </div>
        </div>
      </div>

      <div className="mx-5 mt-5 mb-5 pt-3 border-t border-white/5 flex items-center justify-between gap-2">
        <span className="text-xs text-[#64748b]">
          {(amenity.available_booking_slots ?? []).length} booking slot
          {(amenity.available_booking_slots ?? []).length === 1 ? "" : "s"}
        </span>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => onViewDetails(amenity)}
            className="rounded-lg bg-[#1e293b] hover:bg-[#334155] text-xs font-medium text-white px-3 py-1.5 flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Eye className="size-3.5 text-[#94a3b8]" />
            Details
          </button>
          {canManage && (
            <button
              type="button"
              onClick={() => onEdit(amenity)}
              title="Edit amenity"
              aria-label="Edit amenity"
              className="rounded-lg bg-[#1e293b] hover:bg-[#334155] p-1.5 text-[#94a3b8] hover:text-white transition-colors cursor-pointer"
            >
              <Edit3 className="size-3.5" />
            </button>
          )}
          {canManage && (
            <button
              type="button"
              onClick={() => onToggleStatus(amenity)}
              title={isActive ? "Deactivate amenity" : "Activate amenity"}
              aria-label={isActive ? "Deactivate amenity" : "Activate amenity"}
              className={cn(
                "rounded-lg bg-[#1e293b] p-1.5 transition-colors cursor-pointer",
                isActive
                  ? "hover:bg-[#451a1a] text-[#ef4444]/80 hover:text-[#ef4444]"
                  : "hover:bg-[#064e3b] text-[#34d399]/80 hover:text-[#34d399]"
              )}
            >
              <Power className="size-3.5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default AmenityCard;
