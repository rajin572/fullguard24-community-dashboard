import React, { useMemo, useState } from "react";
import dayjs from "dayjs";
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon } from "lucide-react";
import ReuseFilterSelect from "@/Components/ui/CustomUi/ReuseForm/ReuseFilterSelect";
import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";
import { AmenityBookingStatus, IAmenityBooking, ICalendarBooking } from "@/types";
import { useGetCalendarBookingsQuery } from "@/redux/features/amenity/amenityApi";
import { cn } from "@/lib/utils";
import AmenityPicker, { IPickedAmenity } from "./AmenityPicker";
import {
  BOOKING_STATUS_CONFIG,
  BOOKING_STATUS_FILTER_OPTIONS,
  calendarItemToBooking,
} from "./amenityConstants";

interface ScheduleCalendarViewProps {
  amenity: IPickedAmenity | null;
  onAmenityChange: (amenity: IPickedAmenity | null) => void;
  onSelectBooking: (booking: IAmenityBooking) => void;
}

const WEEKDAY_HEADERS = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

const ScheduleCalendarView: React.FC<ScheduleCalendarViewProps> = ({
  amenity,
  onAmenityChange,
  onSelectBooking,
}) => {
  const [month, setMonth] = useState(() => dayjs().startOf("month"));
  const [status, setStatus] = useState("ALL");

  // GET /v1/bookings/calendar?start_date=&end_date=&amenity_id=&status=
  const { data, isFetching, isError } = useGetCalendarBookingsQuery(
    {
      start_date: month.format("YYYY-MM-DD"),
      end_date: month.endOf("month").format("YYYY-MM-DD"),
      amenity_id: amenity?.id,
      status: status in BOOKING_STATUS_CONFIG ? (status as AmenityBookingStatus) : undefined,
    },
    { refetchOnMountOrArgChange: true }
  );

  // `{ "YYYY-MM-DD": [...] }`, or `[]` for a month without bookings.
  const bookingsByDay = useMemo(() => {
    const grouped = data?.data;
    return new Map<string, ICalendarBooking[]>(grouped && !Array.isArray(grouped) ? Object.entries(grouped) : []);
  }, [data]);

  const cells = useMemo(() => {
    const first = month.startOf("week");
    const last = month.endOf("month").endOf("week");
    const days: dayjs.Dayjs[] = [];
    for (let day = first; !day.isAfter(last, "day"); day = day.add(1, "day")) days.push(day);
    return days;
  }, [month]);

  const today = dayjs();
  const monthBookingCount = [...bookingsByDay.values()].reduce((sum, list) => sum + list.length, 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h2 className="text-base sm:text-lg font-bold text-white">Amenity Schedule &amp; Reservation Calendar</h2>
          <p className="text-xs text-[#94a3b8] mt-0.5">
            Pick an amenity to see its bookings, or view all amenities at once.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="w-64">
            <AmenityPicker
              value={amenity}
              onChange={onAmenityChange}
              placeholder="All amenities"
            />
          </div>
          {amenity && (
            <button
              type="button"
              onClick={() => onAmenityChange(null)}
              className="text-xs text-[#94a3b8] hover:text-white underline underline-offset-2 cursor-pointer"
            >
              Show all
            </button>
          )}
        </div>
      </div>

      <div className="rounded-2xl border border-white/5 bg-[#0b1324]/80 p-5 space-y-4">
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 pb-3 border-b border-white/5">
          <div className="flex items-center gap-3 min-w-0">
            <div className="size-9 shrink-0 rounded-xl bg-[#1e293b] border border-white/5 flex items-center justify-center text-[#38bdf8]">
              <CalendarIcon className="size-4.5" />
            </div>
            <div className="min-w-0 w-48 sm:w-64">
              <span
                className="text-[10px] font-bold tracking-wider uppercase text-[#64748b] block truncate"
                title={amenity?.name}
              >
                {amenity ? amenity.name : "ALL AMENITIES"}
              </span>
              <span className="text-base sm:text-lg font-bold text-white">{month.format("MMMM YYYY")}</span>
            </div>
            <div className="flex items-center gap-1.5 ml-2 shrink-0">
              <button
                type="button"
                onClick={() => setMonth(dayjs().startOf("month"))}
                className="px-3 py-1 rounded-lg bg-[#1e293b] hover:bg-[#334155] text-xs font-medium text-white transition-colors cursor-pointer"
              >
                Today
              </button>
              <button
                type="button"
                aria-label="Previous month"
                onClick={() => setMonth((current) => current.subtract(1, "month"))}
                className="p-1 rounded-lg bg-[#1e293b] hover:bg-[#334155] text-[#94a3b8] hover:text-white transition-colors cursor-pointer"
              >
                <ChevronLeft className="size-4" />
              </button>
              <button
                type="button"
                aria-label="Next month"
                onClick={() => setMonth((current) => current.add(1, "month"))}
                className="p-1 rounded-lg bg-[#1e293b] hover:bg-[#334155] text-[#94a3b8] hover:text-white transition-colors cursor-pointer"
              >
                <ChevronRight className="size-4" />
              </button>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs text-[#94a3b8]">
              {monthBookingCount} booking{monthBookingCount === 1 ? "" : "s"} this month
            </span>
            <div className="w-44">
              <ReuseFilterSelect
                value={status}
                onChange={setStatus}
                options={BOOKING_STATUS_FILTER_OPTIONS}
                placeholder="All Booking Statuses"
                className="bg-[#0f172a] border-white/10"
              />
            </div>
          </div>
        </div>

        {isError && <p className="text-xs text-red-300">Couldn't load the calendar. Please try again.</p>}

        <div className="relative overflow-x-auto">
          {isFetching && (
            <div className="absolute inset-0 z-10 grid place-items-center bg-[#0b1324]/60">
              <SpinLoader />
            </div>
          )}
          <div className="min-w-[700px]">
            <div className="grid grid-cols-7 text-center py-2 text-xs font-semibold text-[#64748b] border-b border-white/5">
              {WEEKDAY_HEADERS.map((day) => (
                <div key={day}>{day}</div>
              ))}
            </div>

            <div className="grid grid-cols-7 border-l border-t border-white/5">
              {cells.map((day) => {
                const inMonth = day.month() === month.month();
                const isToday = day.isSame(today, "day");
                const dayBookings = bookingsByDay.get(day.format("YYYY-MM-DD")) ?? [];
                return (
                  <div
                    key={day.format("YYYY-MM-DD")}
                    className={cn(
                      "min-h-[96px] p-2 border-r border-b border-white/5 flex flex-col",
                      inMonth ? "bg-[#0b1324]/50" : "bg-[#090d1a]/30"
                    )}
                  >
                    <div className="text-right text-xs font-medium">
                      <span
                        className={cn(
                          "inline-grid size-6 place-items-center rounded-full",
                          isToday ? "bg-[#2563eb] text-white" : inMonth ? "text-[#94a3b8]" : "text-[#475569]"
                        )}
                      >
                        {day.date()}
                      </span>
                    </div>
                    <div className="space-y-1.5 mt-1">
                      {dayBookings.map((booking) => {
                        const config = BOOKING_STATUS_CONFIG[booking.booking_status];
                        const label = booking.lot_number ?? booking.event_title ?? booking.slot_name ?? "Booking";
                        const title = [
                          `${booking.start.slice(11, 16)}–${booking.end.slice(11, 16)}`,
                          booking.slot_name,
                          booking.lot_number,
                          booking.event_title,
                          booking.amenity_name,
                        ]
                          .filter(Boolean)
                          .join(" • ");
                        return (
                          <button
                            key={booking.id}
                            type="button"
                            onClick={() => onSelectBooking(calendarItemToBooking(booking))}
                            title={title}
                            className={cn(
                              "w-full px-1.5 py-1 rounded-md text-[11px] font-medium border flex items-center gap-1.5 text-left cursor-pointer transition-transform hover:scale-[1.02]",
                              config?.className
                            )}
                          >
                            <span className={cn("size-1.5 rounded-full shrink-0", config?.dot)} />
                            <span className="truncate">
                              {dayjs(booking.start).format("h:mm A")} {label}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-white/5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
          <span className="text-[11px] font-bold tracking-wider uppercase text-[#64748b]">BOOKING STATUS:</span>
          {Object.values(BOOKING_STATUS_CONFIG).map((config) => (
            <div
              key={config.label}
              className="flex items-center gap-1.5 text-xs text-[#cbd5e1] rounded-full bg-[#1e293b]/70 px-2.5 py-1"
            >
              <span className={cn("size-2 rounded-full", config.dot)} />
              {config.label}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ScheduleCalendarView;
