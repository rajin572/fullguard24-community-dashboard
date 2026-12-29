import { Bell, CalendarDays, Car, LucideIcon, Megaphone, ShieldAlert, UserCheck, Wallet } from "lucide-react";
import { INotification, INotificationCounts, NotificationTypeFilter } from "@/types";

export type NotificationTab = "all" | NotificationTypeFilter;

export const NOTIFICATION_TABS: { key: NotificationTab; label: string; countKey: keyof INotificationCounts }[] = [
  { key: "all", label: "All", countKey: "all" },
  { key: "unread", label: "Unread", countKey: "unread" },
  { key: "notice", label: "Notices", countKey: "notices" },
  { key: "visitor", label: "Visitors", countKey: "visitors" },
  { key: "amenity", label: "Amenities", countKey: "amenities" },
  { key: "dues", label: "Dues", countKey: "dues" },
  { key: "security", label: "Security", countKey: "security" },
];

/** Keyword in data.data / data.type → icon and the page that handles it. */
const KINDS: { match: string[]; icon: LucideIcon; route: string }[] = [
  { match: ["verification", "user_registered", "resident"], icon: UserCheck, route: "/admin/residents/verifications" },
  { match: ["notice"], icon: Megaphone, route: "/admin/governance/notices" },
  { match: ["visitor"], icon: Car, route: "/admin/visitors" },
  { match: ["amenity", "booking"], icon: CalendarDays, route: "/admin/amenities/bookings" },
  { match: ["dues", "payment", "invoice"], icon: Wallet, route: "/admin/finance/invoices" },
  { match: ["sos", "panic"], icon: ShieldAlert, route: "/admin/security-incidents/sos" },
  { match: ["security", "incident"], icon: ShieldAlert, route: "/admin/security-incidents/incidents" },
];

const kindOf = (notification: INotification) => {
  const text = `${notification.data?.data ?? ""} ${notification.data?.type ?? ""}`.toLowerCase();
  return KINDS.find((kind) => kind.match.some((word) => text.includes(word)));
};

export const notificationIcon = (notification: INotification): LucideIcon => kindOf(notification)?.icon ?? Bell;

/** The page to open on click, or null when the notification isn't about a known page. */
export const notificationRoute = (notification: INotification): string | null => kindOf(notification)?.route ?? null;

/** "9+" from the API, or a number; null when nothing is unread. */
export const unreadBadge = (count: number | string | undefined): string | null => {
  if (count === undefined || count === null) return null;
  const text = String(count).trim();
  return text === "" || text === "0" ? null : text;
};
