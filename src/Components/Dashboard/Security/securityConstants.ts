import dayjs from "dayjs";
import { IIncidentCounts, IncidentStatus, ISosAlert, SosAlertStatus } from "@/types";

export const INCIDENT_STATUS_CONFIG: Record<IncidentStatus, { label: string; className: string }> = {
  pending: { label: "Pending", className: "bg-[#eab308]/15 text-[#facc15] border-[#eab308]/30" },
  in_progress: { label: "In Progress", className: "bg-[#2061ef]/15 text-[#60a5fa] border-[#2061ef]/30" },
  completed: { label: "Completed", className: "bg-[#11c186]/15 text-[#11c186] border-[#11c186]/30" },
};

export const incidentStatusOptions = (counts?: IIncidentCounts) => [
  { label: `All Statuses${counts ? ` (${counts.all})` : ""}`, value: "all" },
  ...(Object.keys(INCIDENT_STATUS_CONFIG) as IncidentStatus[]).map((status) => ({
    label: `${INCIDENT_STATUS_CONFIG[status].label}${counts ? ` (${counts[status]})` : ""}`,
    value: status,
  })),
];

export const SOS_STATUS_CONFIG: Record<SosAlertStatus, { label: string; className: string; card: string }> = {
  active: {
    label: "Active",
    className: "bg-rose-500/15 text-rose-400 border-rose-500/40",
    card: "bg-[#180a13] border-rose-500/50 shadow-rose-950/20",
  },
  dispatched: {
    label: "Dispatched",
    className: "bg-[#eab308]/15 text-[#facc15] border-[#eab308]/30",
    card: "bg-[#0c1322] border-[#eab308]/30",
  },
  resolved: {
    label: "Resolved",
    className: "bg-[#11c186]/15 text-[#11c186] border-[#11c186]/30",
    card: "bg-[#0c1322] border-white/10",
  },
  cancelled: {
    label: "Cancelled",
    className: "bg-white/5 text-[#9fb3cf] border-white/10",
    card: "bg-[#0c1322] border-white/10",
  },
};

export const SOS_STATUS_FILTER_OPTIONS = [
  { label: "All Statuses", value: "ALL" },
  ...(Object.keys(SOS_STATUS_CONFIG) as SosAlertStatus[]).map((status) => ({
    label: SOS_STATUS_CONFIG[status].label,
    value: status,
  })),
];

export const SEVERITY_CLASS: Record<string, string> = {
  low: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
  medium: "bg-amber-500/15 text-amber-400 border-amber-500/30",
  high: "bg-rose-500/15 text-rose-400 border-rose-500/30",
};

export const incidentCode = (id: number) => `INC-${String(id).padStart(3, "0")}`;

export const personName = (person: { first_name: string | null; last_name: string | null } | null | undefined) =>
  [person?.first_name, person?.last_name].filter(Boolean).join(" ") || null;

/** "143" → "Lot 143" */
export const lotLabel = (lot: string | null | undefined) => (lot ? (/^lot/i.test(lot) ? lot : `Lot ${lot}`) : null);

/** "Today • 10:20 AM", "Yesterday • 5:40 PM" or "Aug 15, 2026 • 11:45 PM" */
export const formatReportedTime = (value: string | null | undefined) => {
  if (!value) return "—";
  const date = dayjs(value);
  const time = date.format("h:mm A");
  if (date.isSame(dayjs(), "day")) return `Today • ${time}`;
  if (date.isSame(dayjs().subtract(1, "day"), "day")) return `Yesterday • ${time}`;
  return `${date.format("MMM D, YYYY")} • ${time}`;
};

export const sosMapUrl = (alert: Pick<ISosAlert, "latitude" | "longitude">) =>
  alert.latitude != null && alert.longitude != null
    ? `https://www.google.com/maps?q=${alert.latitude},${alert.longitude}`
    : null;
