import dayjs from "dayjs";
import { IVisitorActivity } from "@/types";

/** Filter values sent as `category`. guest and delivery are confirmed on the API. */
export const VISITOR_CATEGORIES = [
  { value: "guest", label: "Guest" },
  { value: "delivery", label: "Delivery" },
  { value: "contractor", label: "Contractor" },
  { value: "taxi", label: "Taxi / Ride" },
  { value: "family", label: "Family" },
  { value: "service", label: "Service" },
];

/** Filter values sent as `status`. upcoming and expired are confirmed on the API. */
export const VISITOR_STATUSES = [
  { value: "upcoming", label: "Upcoming" },
  { value: "active", label: "Active" },
  { value: "expired", label: "Expired" },
  { value: "cancelled", label: "Cancelled" },
];

/** "taxi" -> "Taxi / Ride", unknown values -> "Title Case". */
export const categoryLabel = (category: string | null | undefined) => {
  if (!category) return "—";
  const known = VISITOR_CATEGORIES.find((item) => item.value === category.toLowerCase());
  return known?.label ?? titleCase(category);
};

const titleCase = (value: string) =>
  value
    .replace(/[_-]+/g, " ")
    .toLowerCase()
    .replace(/\b\w/g, (letter) => letter.toUpperCase());

export const statusLabel = (status: string | null | undefined) =>
  (status ?? "unknown").replace(/[_-]+/g, " ").toUpperCase();

/** Badge colours per status. */
export const statusBadgeClass = (status: string | null | undefined) => {
  switch (status?.toLowerCase()) {
    case "active":
    case "checked_in":
    case "on_site":
      return "bg-[#11c186]/15 text-[#11c186] border-[#11c186]/30";
    case "upcoming":
      return "bg-[#2061ef]/15 text-[#60a5fa] border-[#2061ef]/30";
    case "cancelled":
    case "denied":
      return "bg-red-500/10 text-red-400 border-red-500/30";
    default:
      return "bg-white/5 text-[#9fb3cf] border-white/10";
  }
};

export const visitorLot = (row: IVisitorActivity) =>
  row.resident?.lot_number ? `Lot ${row.resident.lot_number}` : "—";

// visit_date / visit_time are the resident's wall-clock values, so they are
// formatted as-is (starts_at carries a "Z" that would shift them by time zone).
const wallClock = (date: string, time: string) => dayjs(`${date}T${time}`);

/** "6 Dec 2026" */
export const visitDateLabel = (row: IVisitorActivity) => {
  const start = wallClock(row.visit_date, row.visit_time);
  return start.isValid() ? start.format("D MMM YYYY") : row.visit_date;
};

/** "9:59 PM - 11:59 PM", or "9:59 PM - 17 Dec, 11:59 PM" when it ends on another day. */
export const visitTimeRange = (row: IVisitorActivity) => {
  const start = wallClock(row.visit_date, row.visit_time);
  const end = wallClock(row.end_date, row.end_time);
  if (!start.isValid()) return "";
  if (!end.isValid()) return start.format("h:mm A");
  const endLabel = start.isSame(end, "day") ? end.format("h:mm A") : end.format("D MMM, h:mm A");
  return `${start.format("h:mm A")} - ${endLabel}`;
};

/** Gate scan times are real timestamps, so they're shown in local time. */
export const gateTime = (iso: string | null) => {
  if (!iso) return null;
  const time = dayjs(iso);
  return time.isValid() ? time.format("D MMM, h:mm A") : iso;
};
