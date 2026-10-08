import React, { useState } from "react";
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon } from "lucide-react";
import FacilitySlotMatrixView from "./FacilitySlotMatrixView";
import ReuseFilterSelect from "@/Components/ui/CustomUi/ReuseForm/ReuseFilterSelect";
import {
  DUMMY_CALENDAR_EVENTS,
  DUMMY_FACILITY_SLOTS,
  DUMMY_MAINTENANCE_BLOCKS,
} from "./amenityDummyData";
import { cn } from "@/lib/utils";

interface ScheduleCalendarViewProps {
  onOpenBlockSlotModal: () => void;
  onSelectEvent?: (event: typeof DUMMY_CALENDAR_EVENTS[0]) => void;
}

type SubTab = "calendar" | "matrix";
type CalendarViewMode = "Month" | "Week" | "Day";

const FACILITY_FILTER_OPTIONS = [
  { label: "All Facilities (7)", value: "ALL" },
  { label: "Clubhouse Grand Hall & Event Deck", value: "Clubhouse Grand Hall & Event Deck" },
  { label: "Community Swimming Pool & Cabanas", value: "Community Swimming Pool & Cabanas" },
  { label: "Fitness Gym & Movement Studio", value: "Fitness Gym & Movement Studio" },
  { label: "Tennis & Pickleball Courts", value: "Tennis & Pickleball Courts" },
  { label: "Multi-Purpose Community Hall", value: "Multi-Purpose Community Hall" },
];

const STATUS_FILTER_OPTIONS = [
  { label: "All Statuses", value: "ALL" },
  { label: "Confirmed", value: "CONFIRMED" },
  { label: "Upcoming", value: "UPCOMING" },
  { label: "Pending", value: "PENDING" },
];

const ScheduleCalendarView: React.FC<ScheduleCalendarViewProps> = ({
  onOpenBlockSlotModal,
  onSelectEvent,
}) => {
  const [subTab, setSubTab] = useState<SubTab>("calendar");
  const [viewMode, setViewMode] = useState<CalendarViewMode>("Month");
  const [selectedFacilityFilter, setSelectedFacilityFilter] = useState("ALL");
  const [selectedStatusFilter, setSelectedStatusFilter] = useState("ALL");

  // Facility slot matrix states
  const [matrixFacility, setMatrixFacility] = useState(
    "Clubhouse Grand Hall & Event Deck"
  );
  const [matrixDate, setMatrixDate] = useState("2026-10-04");

  // Calendar cells definition (October 2026 starting Sun Sep 27)
  const calendarCells = [
    // Week 1
    { day: 27, isCurrentMonth: false, events: [] },
    { day: 28, isCurrentMonth: false, events: [] },
    { day: 29, isCurrentMonth: false, events: [] },
    { day: 30, isCurrentMonth: false, events: [] },
    { day: 1, isCurrentMonth: true, events: [] },
    {
      day: 2,
      isCurrentMonth: true,
      events: [
        {
          time: "06:00",
          name: "Marcus Sterling (Lot 42)",
          colorClass: "bg-[#1e3a8a]/70 text-[#93c5fd] border-[#3b82f6]/40",
          dotColor: "bg-[#38bdf8]",
          eventData: DUMMY_CALENDAR_EVENTS[0],
        },
      ],
    },
    {
      day: 3,
      isCurrentMonth: true,
      events: [
        {
          time: "02:30",
          name: "Andre Williams (Lot 210)",
          colorClass: "bg-[#78350f]/70 text-[#fde047] border-[#eab308]/40",
          dotColor: "bg-[#facc15]",
          eventData: DUMMY_CALENDAR_EVENTS[1],
        },
      ],
    },
    // Week 2
    {
      day: 4,
      isCurrentMonth: true,
      events: [
        {
          time: "01:00",
          name: "Marcus Sterling (Lot 42)",
          colorClass: "bg-[#064e3b]/70 text-[#6ee7b7] border-[#10b981]/40",
          dotColor: "bg-[#34d399]",
          eventData: DUMMY_CALENDAR_EVENTS[2],
        },
      ],
    },
    {
      day: 5,
      isCurrentMonth: true,
      events: [
        {
          time: "02:00",
          name: "Travis Sterling (Lot 45)",
          colorClass: "bg-[#7f1d1d]/70 text-[#fca5a5] border-[#ef4444]/40",
          dotColor: "bg-[#f87171]",
          eventData: DUMMY_CALENDAR_EVENTS[3],
        },
      ],
    },
    {
      day: 6,
      isCurrentMonth: true,
      events: [
        {
          time: "07:30",
          name: "Elena Ramos (Lot 118)",
          colorClass: "bg-[#581c87]/70 text-[#d8b4fe] border-[#a855f7]/40",
          dotColor: "bg-[#c084fc]",
          eventData: DUMMY_CALENDAR_EVENTS[4],
        },
      ],
    },
    { day: 7, isCurrentMonth: true, events: [] },
    { day: 8, isCurrentMonth: true, events: [] },
    { day: 9, isCurrentMonth: true, events: [] },
    {
      day: 10,
      isCurrentMonth: true,
      events: [
        {
          time: "06:00",
          name: "Sarah Chen (Lot 88)",
          colorClass: "bg-[#064e3b]/70 text-[#6ee7b7] border-[#10b981]/40",
          dotColor: "bg-[#34d399]",
          eventData: DUMMY_CALENDAR_EVENTS[5],
        },
      ],
    },
    // Week 3
    { day: 11, isCurrentMonth: true, events: [] },
    { day: 12, isCurrentMonth: true, events: [] },
    { day: 13, isCurrentMonth: true, events: [] },
    {
      day: 14,
      isCurrentMonth: true,
      events: [
        {
          time: "05:00",
          name: "Derrick Powell (Lot 77)",
          colorClass: "bg-[#1e3a8a]/70 text-[#93c5fd] border-[#3b82f6]/40",
          dotColor: "bg-[#38bdf8]",
          eventData: DUMMY_CALENDAR_EVENTS[6],
        },
      ],
    },
    { day: 15, isCurrentMonth: true, events: [] },
    {
      day: 16,
      isCurrentMonth: true,
      events: [
        {
          time: "06:00",
          name: "David Campbell (Lot 24)",
          colorClass: "bg-[#064e3b]/70 text-[#6ee7b7] border-[#10b981]/40",
          dotColor: "bg-[#34d399]",
          eventData: DUMMY_CALENDAR_EVENTS[7],
        },
      ],
    },
    { day: 17, isCurrentMonth: true, events: [] },
    // Week 4
    {
      day: 18,
      isCurrentMonth: true,
      events: [
        {
          time: "08:00",
          name: "Maintenance: Quarterly",
          colorClass: "bg-[#581c87]/70 text-[#d8b4fe] border-[#a855f7]/40",
          dotColor: "bg-[#c084fc]",
          eventData: DUMMY_CALENDAR_EVENTS[8],
        },
      ],
    },
    { day: 19, isCurrentMonth: true, events: [] },
    {
      day: 20,
      isCurrentMonth: true,
      events: [
        {
          time: "06:00",
          name: "Simone Douglas (Lot 9)",
          colorClass: "bg-[#1e3a8a]/70 text-[#93c5fd] border-[#3b82f6]/40",
          dotColor: "bg-[#38bdf8]",
          eventData: DUMMY_CALENDAR_EVENTS[9],
        },
      ],
    },
    { day: 21, isCurrentMonth: true, events: [] },
    { day: 22, isCurrentMonth: true, events: [] },
    { day: 23, isCurrentMonth: true, events: [] },
    {
      day: 24,
      isCurrentMonth: true,
      events: [
        {
          time: "11:00",
          name: "Rohan Bryan (Lot 62)",
          colorClass: "bg-[#581c87]/70 text-[#d8b4fe] border-[#a855f7]/40",
          dotColor: "bg-[#c084fc]",
          eventData: DUMMY_CALENDAR_EVENTS[10],
        },
      ],
    },
    // Week 5
    { day: 25, isCurrentMonth: true, events: [] },
    { day: 26, isCurrentMonth: true, events: [] },
    { day: 27, isCurrentMonth: true, events: [] },
    { day: 28, isCurrentMonth: true, events: [] },
    { day: 29, isCurrentMonth: true, events: [] },
    { day: 30, isCurrentMonth: true, events: [] },
    {
      day: 31,
      isCurrentMonth: true,
      events: [
        {
          time: "06:00",
          name: "Social Committee (Hall)",
          colorClass: "bg-[#064e3b]/70 text-[#6ee7b7] border-[#10b981]/40",
          dotColor: "bg-[#34d399]",
          eventData: DUMMY_CALENDAR_EVENTS[11],
        },
      ],
    },
  ];

  return (
    <div className="space-y-6">
      {/* Top Banner with Toggle */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-base sm:text-lg font-bold text-white">
            Amenity Schedule &amp; Reservation Calendar
          </h2>
          <p className="text-xs text-[#94a3b8] mt-0.5">
            Full-featured interactive Google Calendar view tracking bookings and events across all community facilities.
          </p>
        </div>

        {/* View Switcher: Calendar vs Facility Slot Matrix */}
        <div className="flex items-center gap-1 bg-[#0b1324] p-1 rounded-xl border border-white/5 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setSubTab("calendar")}
            className={cn(
              "px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer",
              subTab === "calendar"
                ? "bg-[#2563eb] text-white shadow-sm"
                : "text-[#94a3b8] hover:text-white"
            )}
          >
            Calendar
          </button>
          <button
            type="button"
            onClick={() => setSubTab("matrix")}
            className={cn(
              "px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer",
              subTab === "matrix"
                ? "bg-[#2563eb] text-white shadow-sm"
                : "text-[#94a3b8] hover:text-white"
            )}
          >
            Facility Slot Matrix
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      {subTab === "matrix" ? (
        <FacilitySlotMatrixView
          selectedFacility={matrixFacility}
          setSelectedFacility={setMatrixFacility}
          selectedDate={matrixDate}
          setSelectedDate={setMatrixDate}
          onOpenBlockSlotModal={onOpenBlockSlotModal}
          slots={DUMMY_FACILITY_SLOTS}
          maintenanceBlocks={DUMMY_MAINTENANCE_BLOCKS}
        />
      ) : (
        <div className="rounded-2xl border border-white/5 bg-[#0b1324]/80 p-5 space-y-4">
          {/* Calendar Toolbar */}
          <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 pb-3 border-b border-white/5">
            <div className="flex items-center gap-3">
              <div className="size-9 rounded-xl bg-[#1e293b] border border-white/5 flex items-center justify-center text-[#38bdf8]">
                <CalendarIcon className="size-4.5" />
              </div>

              <div>
                <span className="text-[10px] font-bold tracking-wider uppercase text-[#64748b] block">
                  CALENDAR VIEW
                </span>
                <span className="text-base sm:text-lg font-bold text-white">
                  October 2026
                </span>
              </div>

              <div className="flex items-center gap-1.5 ml-2">
                <button
                  type="button"
                  className="px-3 py-1 rounded-lg bg-[#1e293b] hover:bg-[#334155] text-xs font-medium text-white transition-colors"
                >
                  Today
                </button>
                <button
                  type="button"
                  className="p-1 rounded-lg bg-[#1e293b] hover:bg-[#334155] text-[#94a3b8] hover:text-white transition-colors"
                >
                  <ChevronLeft className="size-4" />
                </button>
                <button
                  type="button"
                  className="p-1 rounded-lg bg-[#1e293b] hover:bg-[#334155] text-[#94a3b8] hover:text-white transition-colors"
                >
                  <ChevronRight className="size-4" />
                </button>
              </div>
            </div>

            {/* Filter and View Mode */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="w-52">
                <ReuseFilterSelect
                  value={selectedFacilityFilter}
                  onChange={setSelectedFacilityFilter}
                  options={FACILITY_FILTER_OPTIONS}
                  placeholder="All Facilities (7)"
                  className="bg-[#0f172a] border-white/10"
                />
              </div>

              <div className="w-40">
                <ReuseFilterSelect
                  value={selectedStatusFilter}
                  onChange={setSelectedStatusFilter}
                  options={STATUS_FILTER_OPTIONS}
                  placeholder="All Statuses"
                  className="bg-[#0f172a] border-white/10"
                />
              </div>

              <div className="flex items-center bg-[#0f172a] p-1 rounded-xl border border-white/5">
                {(["Month", "Week", "Day"] as CalendarViewMode[]).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setViewMode(mode)}
                    className={cn(
                      "px-3 py-1 rounded-lg text-xs font-medium transition-all cursor-pointer",
                      viewMode === mode
                        ? "bg-[#2563eb] text-white font-semibold"
                        : "text-[#94a3b8] hover:text-white"
                    )}
                  >
                    {mode}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Month Calendar Grid */}
          <div className="overflow-x-auto">
            <div className="min-w-[700px]">
              {/* Day headers */}
              <div className="grid grid-cols-7 text-center py-2 text-xs font-semibold text-[#64748b] border-b border-white/5">
                <div>SUN</div>
                <div>MON</div>
                <div>TUE</div>
                <div>WED</div>
                <div>THU</div>
                <div>FRI</div>
                <div>SAT</div>
              </div>

              {/* Day cells grid */}
              <div className="grid grid-cols-7 border-l border-t border-white/5">
                {calendarCells.map((cell, idx) => (
                  <div
                    key={idx}
                    className={cn(
                      "min-h-[96px] p-2 border-r border-b border-white/5 flex flex-col justify-between transition-colors",
                      cell.isCurrentMonth
                        ? "bg-[#0b1324]/50"
                        : "bg-[#090d1a]/30 text-[#475569]"
                    )}
                  >
                    <div className="text-right text-xs font-medium">
                      <span
                        className={cn(
                          cell.isCurrentMonth ? "text-[#94a3b8]" : "text-[#475569]"
                        )}
                      >
                        {cell.day}
                      </span>
                    </div>

                    <div className="space-y-1.5 mt-1">
                      {cell.events.map((evt, eIdx) => (
                        <div
                          key={eIdx}
                          onClick={() => onSelectEvent?.(evt.eventData)}
                          className={cn(
                            "px-1.5 py-1 rounded-md text-[11px] font-medium border flex items-center gap-1.5 truncate cursor-pointer transition-transform hover:scale-[1.02]",
                            evt.colorClass
                          )}
                          title={`${evt.time} ${evt.name}`}
                        >
                          <span
                            className={cn(
                              "size-1.5 rounded-full shrink-0",
                              evt.dotColor
                            )}
                          />
                          <span className="truncate">
                            {evt.time} {evt.name}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* FACILITY CALENDARS LEGEND */}
          <div className="pt-4 border-t border-white/5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
            <span className="text-[11px] font-bold tracking-wider uppercase text-[#64748b]">
              FACILITY CALENDARS:
            </span>

            <div className="flex items-center gap-1.5 text-xs text-[#cbd5e1] rounded-full bg-[#1e293b]/70 px-2.5 py-1">
              <span className="size-2 rounded-full bg-[#38bdf8]" />
              Clubhouse Grand Hall &amp; E...
            </div>

            <div className="flex items-center gap-1.5 text-xs text-[#cbd5e1] rounded-full bg-[#1e293b]/70 px-2.5 py-1">
              <span className="size-2 rounded-full bg-[#facc15]" />
              Community Swimming Po...
            </div>

            <div className="flex items-center gap-1.5 text-xs text-[#cbd5e1] rounded-full bg-[#1e293b]/70 px-2.5 py-1">
              <span className="size-2 rounded-full bg-[#34d399]" />
              Fitness Gym &amp; Movement ...
            </div>

            <div className="flex items-center gap-1.5 text-xs text-[#cbd5e1] rounded-full bg-[#1e293b]/70 px-2.5 py-1">
              <span className="size-2 rounded-full bg-[#f87171]" />
              Tennis &amp; Pickleball Courts
            </div>

            <div className="flex items-center gap-1.5 text-xs text-[#cbd5e1] rounded-full bg-[#1e293b]/70 px-2.5 py-1">
              <span className="size-2 rounded-full bg-[#c084fc]" />
              Multi-Purpose Communit...
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ScheduleCalendarView;

