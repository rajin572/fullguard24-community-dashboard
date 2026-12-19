import React from "react";
import { Check, Ban, CalendarDays, CalendarX2, Clock, MapPin } from "lucide-react";
import ReuseableModal from "@/Components/ui/CustomUi/ReuseableModal";
import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";
import { IAmenity } from "@/types";
import { useGetAmenityDetailsQuery } from "@/redux/features/amenity/amenityApi";
import AmenityStatusBadge from "./AmenityStatusBadge";
import { amenityPriceLabel, apiFlag, formatSlotTimes } from "./amenityConstants";
import { UNPAID_DEADLINE_ACTIONS } from "@/schemas/createAmenity";
import { useCanManage } from "@/hooks/usePermissions";

interface AmenityDetailModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  amenityId: number | null;
  onEdit: (amenity: IAmenity) => void;
  onToggleStatus: (amenity: IAmenity) => void;
  onViewSchedule: (amenity: IAmenity) => void;
  onViewBlockedDates: (amenity: IAmenity) => void;
  onBlockSlot: (amenity: IAmenity) => void;
}

const SECTION_LABEL = "text-[10px] font-bold tracking-wider uppercase text-[#64748b] block mb-1.5";
const SECONDARY_BUTTON =
  "px-3.5 py-2 rounded-xl bg-[#1e293b] hover:bg-[#334155] text-xs font-medium text-white transition-colors cursor-pointer flex items-center gap-1.5";

const AmenityDetailModal: React.FC<AmenityDetailModalProps> = ({
  open,
  onOpenChange,
  amenityId,
  onEdit,
  onToggleStatus,
  onViewSchedule,
  onViewBlockedDates,
  onBlockSlot,
}) => {
  const canManage = useCanManage();
  // GET /v1/amenities/:id
  const { data, isFetching, isError } = useGetAmenityDetailsQuery(
    { id: amenityId ?? 0 },
    { skip: !open || amenityId == null, refetchOnMountOrArgChange: true }
  );
  const amenity = data?.data;

  const runAndClose = (action: (item: IAmenity) => void) => () => {
    if (!amenity) return;
    onOpenChange(false);
    action(amenity);
  };

  const renderBody = () => {
    if (isFetching && !amenity) {
      return (
        <div className="py-16 flex justify-center">
          <SpinLoader />
        </div>
      );
    }
    if (isError || !amenity) {
      return <div className="py-12 text-center text-sm text-red-300">Couldn't load this amenity.</div>;
    }

    const slots = amenity.available_booking_slots ?? [];
    const rules = amenity.rules_and_bylaws ?? [];
    const items = amenity.included_items_and_gear ?? [];
    const isActive = amenity.status === "active";
    const allowPayLater = apiFlag(amenity.allow_pay_later);
    const paymentOptions = [apiFlag(amenity.allow_online_payment) && "Online (Card)", allowPayLater && "Pay Later at Office"]
      .filter(Boolean)
      .join(" · ");
    const unpaidAction = UNPAID_DEADLINE_ACTIONS.find((action) => action.value === amenity.unpaid_deadline_action);
    const officeDetails = [amenity.office_payment_location, amenity.office_payment_hours].filter(Boolean).join(" · ");

    return (
      <>
        {amenity.amenity_image && (
          <img
            src={amenity.amenity_image}
            alt={amenity.amenity_name}
            className="w-full h-44 object-cover rounded-xl border border-white/5 mb-4"
          />
        )}

        <div className="pb-4 border-b border-white/5">
          <div className="flex items-start justify-between gap-3">
            <h2 className="text-base sm:text-lg font-bold text-white tracking-tight">{amenity.amenity_name}</h2>
            <AmenityStatusBadge status={amenity.status} className="shrink-0 mt-1" />
          </div>
          <p className="text-xs text-[#94a3b8] mt-1 flex items-center gap-1">
            <MapPin className="size-3.5 shrink-0" />
            {amenity.location}
          </p>
          <div className="flex items-center gap-1.5 flex-wrap mt-2 text-[10px] font-bold tracking-wider uppercase">
            <span className="px-2 py-0.5 rounded bg-[#1e293b] text-[#93c5fd]">{amenity.category}</span>
            {amenity.amenity_type && (
              <span className="px-2 py-0.5 rounded bg-[#1e293b] text-[#cbd5e1]">{amenity.amenity_type}</span>
            )}
          </div>
        </div>

        <div className="space-y-5 pt-4">
          <div>
            <span className={SECTION_LABEL}>DESCRIPTION</span>
            <p className="text-xs text-[#cbd5e1] leading-relaxed whitespace-pre-line">{amenity.description}</p>
          </div>

          <div className="rounded-xl border border-white/5 bg-[#090f1d] p-3.5 grid grid-cols-2 sm:grid-cols-3 gap-3">
            {[
              ["Capacity", `${amenity.capacity} Persons`],
              ["Booking Duration", `${amenity.booking_duration} Hours`],
              ["Advance Window", `${amenity.advance_booking_limit} Days`],
              ["Operating Hours", amenity.operating_hours],
              ["Operating Days", amenity.operating_days],
              [amenity.pricing_type, amenityPriceLabel(amenity)],
            ].map(([label, value]) => (
              <div key={label}>
                <span className="text-[10px] text-[#64748b] block">{label}</span>
                <span className="text-xs sm:text-sm font-semibold text-white mt-0.5 block">{value}</span>
              </div>
            ))}
          </div>

          {amenity.pricing_type !== "Free" && paymentOptions && (
            <div>
              <span className={SECTION_LABEL}>PAYMENT OPTIONS</span>
              <div className="rounded-xl border border-white/5 bg-[#090f1d] p-3.5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  ["Residents Can Pay", paymentOptions],
                  ...(allowPayLater
                    ? [
                        ["Pay-By Deadline", amenity.pay_by_deadline_hours != null ? `${amenity.pay_by_deadline_hours} Hours Before` : "—"],
                        ["If Unpaid By Deadline", unpaidAction?.label ?? amenity.unpaid_deadline_action ?? "—"],
                        ["Pay At", officeDetails || "—"],
                      ]
                    : []),
                ].map(([label, value]) => (
                  <div key={label}>
                    <span className="text-[10px] text-[#64748b] block">{label}</span>
                    <span className="text-xs sm:text-sm font-semibold text-white mt-0.5 block">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {slots.length > 0 && (
            <div>
              <span className={SECTION_LABEL}>AVAILABLE BOOKING SLOTS</span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {slots.map((slot) => (
                  <div
                    key={slot.label}
                    className="rounded-xl border border-white/5 bg-[#090f1d] px-3 py-2 flex items-center gap-2"
                  >
                    <Clock className="size-3.5 text-[#38bdf8] shrink-0" />
                    <div className="min-w-0">
                      <span className="text-xs font-semibold text-white block truncate">{slot.slot_name}</span>
                      <span className="text-[11px] text-[#94a3b8]">{formatSlotTimes(slot)}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {amenity.cancellation_rules && (
            <div>
              <span className={SECTION_LABEL}>CANCELLATION POLICY</span>
              <p className="text-xs text-[#cbd5e1] leading-relaxed whitespace-pre-line">{amenity.cancellation_rules}</p>
            </div>
          )}

          {[
            { title: "COMMUNITY BYLAWS & SPACE RULES", list: rules },
            { title: "INCLUDED ITEMS & GEAR", list: items },
          ]
            .filter((section) => section.list.length > 0)
            .map((section) => (
              <div key={section.title}>
                <span className={SECTION_LABEL}>{section.title}</span>
                <div className="space-y-2">
                  {section.list.map((entry, index) => (
                    <div key={index} className="flex items-start gap-2.5 text-xs text-[#cbd5e1]">
                      <Check className="size-3.5 text-[#10b981] shrink-0 mt-0.5" />
                      <span>{entry}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}

          <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-white/5">
            <button type="button" onClick={runAndClose(onViewSchedule)} className={SECONDARY_BUTTON}>
              <CalendarDays className="size-3.5 text-[#38bdf8]" />
              View Schedule
            </button>
            <button type="button" onClick={runAndClose(onViewBlockedDates)} className={SECONDARY_BUTTON}>
              <CalendarX2 className="size-3.5 text-[#f87171]" />
              Blocked Dates
            </button>
            {canManage && (
              <button
                type="button"
                onClick={runAndClose(onBlockSlot)}
                className="px-3.5 py-2 rounded-xl border border-[#ef4444]/40 bg-[#7f1d1d]/20 hover:bg-[#7f1d1d]/35 text-[#f87171] text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Ban className="size-3.5" />
                Block Time Slot
              </button>
            )}
          </div>

          <div className="flex items-center justify-between gap-3 pt-4 border-t border-white/5">
            <div className="flex items-center gap-2">
              {canManage && (
                <button
                  type="button"
                  onClick={runAndClose(onEdit)}
                  className="px-4 py-2 rounded-xl bg-[#2563eb] hover:bg-[#1d4ed8] text-xs font-semibold text-white shadow-sm transition-colors cursor-pointer"
                >
                  Edit Configuration
                </button>
              )}
              {canManage && (
                <button type="button" onClick={runAndClose(onToggleStatus)} className={SECONDARY_BUTTON}>
                  {isActive ? "Deactivate Amenity" : "Activate Amenity"}
                </button>
              )}
            </div>
            <button type="button" onClick={() => onOpenChange(false)} className={SECONDARY_BUTTON}>
              Close
            </button>
          </div>
        </div>
      </>
    );
  };

  return (
    <ReuseableModal
      open={open}
      onOpenChange={onOpenChange}
      title={amenity?.amenity_name ?? "Amenity Details"}
      headerClassName="hidden"
      className="max-w-xl bg-[#0d1527] border-white/10 text-white p-6"
    >
      {renderBody()}
    </ReuseableModal>
  );
};

export default AmenityDetailModal;
