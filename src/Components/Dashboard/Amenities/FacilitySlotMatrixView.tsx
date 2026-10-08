import React from "react";
import { Ban } from "lucide-react";
import ReuseFilterSelect from "@/Components/ui/CustomUi/ReuseForm/ReuseFilterSelect";
import { Input } from "@/Components/ui/input";
import { IFacilitySlotMatrixSlot, IFacilityMaintenanceBlock } from "@/types";

interface FacilitySlotMatrixViewProps {
  selectedFacility: string;
  setSelectedFacility: (val: string) => void;
  selectedDate: string;
  setSelectedDate: (val: string) => void;
  onOpenBlockSlotModal: () => void;
  slots?: IFacilitySlotMatrixSlot[];
  maintenanceBlocks?: IFacilityMaintenanceBlock[];
  onReleaseBlock?: (blockId: string) => void;
}

const FACILITY_OPTIONS = [
  { label: "Clubhouse Grand Hall & Event Deck", value: "Clubhouse Grand Hall & Event Deck" },
  { label: "Community Swimming Pool & Cabanas", value: "Community Swimming Pool & Cabanas" },
  { label: "Fitness Gym & Movement Studio", value: "Fitness Gym & Movement Studio" },
  { label: "Tennis & Pickleball Courts", value: "Tennis & Pickleball Courts" },
  { label: "Multi-Purpose Community Hall", value: "Multi-Purpose Community Hall" },
  { label: "BBQ & Picnic Pavilion North", value: "BBQ & Picnic Pavilion North" },
];

const FacilitySlotMatrixView: React.FC<FacilitySlotMatrixViewProps> = ({
  selectedFacility,
  setSelectedFacility,
  selectedDate,
  setSelectedDate,
  onOpenBlockSlotModal,
  slots = [],
  maintenanceBlocks = [],
  onReleaseBlock = () => {},
}) => {
  return (
    <div className="space-y-6">
      {/* Top Controls Bar */}
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
        <div>
          <h3 className="text-sm sm:text-base font-semibold text-white">
            Facility Availability &amp; Reservation Schedule
          </h3>
          <p className="text-xs text-[#94a3b8] mt-0.5">
            Inspect slot availability, booked sessions, and block periods for maintenance or deep sanitization.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="w-64">
            <ReuseFilterSelect
              value={selectedFacility}
              onChange={setSelectedFacility}
              options={FACILITY_OPTIONS}
              placeholder="Select Facility"
              className="bg-[#0b1324] border-white/10"
            />
          </div>

          <div className="w-36">
            <Input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="bg-[#0b1324] border-white/10 text-white text-xs h-10 px-3 rounded-xl"
            />
          </div>

          <button
            type="button"
            onClick={onOpenBlockSlotModal}
            className="px-3.5 py-2.5 rounded-xl border border-[#ef4444]/40 bg-[#7f1d1d]/20 hover:bg-[#7f1d1d]/35 text-[#f87171] text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer"
          >
            <Ban className="size-3.5" />
            Block Time Slot
          </button>
        </div>
      </div>

      {/* Selected Facility Schedule Card */}
      <div className="rounded-2xl border border-white/5 bg-[#0b1324]/80 p-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-white/5">
          <div>
            <span className="text-xs font-bold tracking-wider uppercase text-[#38bdf8]">
              SCHEDULE FOR {selectedFacility.toUpperCase()}
            </span>
            <div className="text-base sm:text-lg font-bold text-white mt-1">
              Date: {selectedDate || "2026-10-04"} • Monday – Sunday
            </div>
            <div className="text-xs text-[#94a3b8] mt-0.5">
              Operating Hours: 9:00 AM – 10:00 PM • Max Capacity: 80 Persons
            </div>
          </div>

          <span className="self-start sm:self-auto px-3 py-1 rounded-full text-[11px] font-bold tracking-wide uppercase bg-[#064e3b]/60 text-[#34d399] border border-[#10b981]/30">
            FACILITY ACTIVE
          </span>
        </div>

        {/* STANDARD BOOKING SLOTS MATRIX */}
        <div className="mt-5">
          <div className="text-[11px] font-bold tracking-wider uppercase text-[#94a3b8] mb-3">
            STANDARD BOOKING SLOTS MATRIX FOR {selectedDate || "2026-10-04"}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {slots.map((slot) => (
              <div
                key={slot.id}
                className="rounded-xl border border-white/5 bg-[#0f172a]/70 p-4 flex flex-col justify-between"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-white">
                    {slot.name} ({slot.timeRange})
                  </span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-[#064e3b]/60 text-[#34d399] border border-[#10b981]/30">
                    {slot.status}
                  </span>
                </div>

                <div className="mt-4 flex items-center justify-between text-xs">
                  <span className="text-[#94a3b8] text-[11px]">
                    {slot.subtext}
                  </span>
                  <span className="text-[#10b981] font-semibold text-xs">
                    Ready
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Scheduled Maintenance / Closed Blocks */}
        <div className="mt-6 pt-4 border-t border-white/5">
          <div className="text-[11px] font-bold tracking-wider uppercase text-[#94a3b8] mb-3">
            Scheduled Maintenance / Closed Blocks
          </div>

          {maintenanceBlocks.length === 0 ? (
            <div className="text-xs text-[#64748b] italic py-2">
              No active maintenance closures configured for this facility.
            </div>
          ) : (
            <div className="space-y-3">
              {maintenanceBlocks.map((block) => (
                <div
                  key={block._id}
                  className="rounded-xl border border-[#ef4444]/20 bg-[#1c1917]/60 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div>
                    <div className="text-xs sm:text-sm font-semibold text-white">
                      {block.date} • <span className="text-[#60a5fa]">{block.timeSlot}</span>
                    </div>
                    <div className="text-xs text-[#ef4444]/90 mt-1">
                      Reason: {block.reason}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onReleaseBlock(block._id)}
                    className="self-start sm:self-auto px-3.5 py-1.5 rounded-lg border border-[#ef4444]/40 bg-[#7f1d1d]/20 hover:bg-[#7f1d1d]/40 text-[#f87171] text-xs font-medium transition-colors cursor-pointer"
                  >
                    Release Block
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FacilitySlotMatrixView;

