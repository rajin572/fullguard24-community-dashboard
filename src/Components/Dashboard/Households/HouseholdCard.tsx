import React from "react";
import { ArrowRight } from "lucide-react";
import { IResidentListItem } from "@/types";
import { cn } from "@/lib/utils";
import { isHomeowner, lotBadge, plateTagsLabel, residentAddress } from "./residentDisplay";

interface HouseholdCardProps {
  household: IResidentListItem;
  onViewProfile: (household: IResidentListItem) => void;
}

const HouseholdCard: React.FC<HouseholdCardProps> = ({
  household,
  onViewProfile,
}) => {
  return (
    <div className="bg-[#0c1322] border border-white/10 rounded-2xl p-5 flex flex-col justify-between shadow-xl transition-all duration-150 hover:border-white/20">
      {/* Top: Lot Badge, Name, Address & Tenure Pill */}
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3 min-w-0">
            {/* Lot display badge (e.g. #142) */}
            <div className="bg-[#11c186]/15 border border-[#11c186]/30 text-[#11c186] font-bold text-sm px-2.5 py-1 rounded-lg shrink-0 select-none">
              {lotBadge(household.lot_number)}
            </div>

            <div className="min-w-0">
              <h3 className="text-white font-bold text-base truncate leading-tight">
                {household.name}
              </h3>
              <p className="text-xs text-[#9fb3cf] truncate mt-1">
                {residentAddress(household)}
              </p>
            </div>
          </div>

          {/* Tenure Badge */}
          <div className="shrink-0">
            {isHomeowner(household.resident_type) ? (
              <span className="border border-blue-500/40 bg-blue-500/10 text-blue-400 text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider inline-block">
                HOMEOWNER
              </span>
            ) : (
              <span className="border border-purple-500/40 bg-purple-500/10 text-purple-400 text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider inline-block">
                TENANT
              </span>
            )}
          </div>
        </div>

        {/* Middle Box: Vehicles, Digital ePass, Dues Status */}
        <div className="bg-[#080d19] border border-white/5 rounded-xl p-3.5 my-4 space-y-2.5">
          <div className="grid grid-cols-2 gap-2">
            <div>
              <span className="text-[11px] text-gray-400 block">
                Registered Vehicles
              </span>
              <span className="text-white font-semibold text-xs sm:text-sm mt-0.5 block">
                {plateTagsLabel(household.registered_vehicles_count)}
              </span>
            </div>

            <div>
              <span className="text-[11px] text-gray-400 block">
                Digital ePass
              </span>
              <span className="text-[#11c186] font-semibold text-xs sm:text-sm mt-0.5 block">
                {/* Always "E-Pass" by design. */}
                E-Pass
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between pt-1 border-t border-white/5">
            <span className="text-xs text-gray-400">Dues Status:</span>
            <span
              className={cn(
                "font-semibold text-xs sm:text-sm",
                household.dues_status.is_up_to_date
                  ? "text-[#11c186]"
                  : "text-red-400"
              )}
            >
              {household.dues_status.label}
            </span>
          </div>
        </div>
      </div>

      {/* Bottom: Moved in date & Full Profile button */}
      <div className="flex items-center justify-between pt-1">
        <span className="text-xs text-gray-400 font-mono">
          Moved in: {household.moved_in_at}
        </span>

        <button
          type="button"
          onClick={() => onViewProfile(household)}
          className="bg-[#17233c] hover:bg-[#1f2f50] text-white border border-white/10 text-xs font-semibold px-3.5 py-1.5 rounded-lg flex items-center gap-1.5 cursor-pointer shadow-sm transition-colors"
        >
          <span>Full Profile</span>
          <ArrowRight className="size-3.5 stroke-[2.2]" />
        </button>
      </div>
    </div>
  );
};

export default HouseholdCard;

