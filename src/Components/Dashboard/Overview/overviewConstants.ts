import {
  AlertTriangle,
  CalendarDays,
  Car,
  DollarSign,
  LucideIcon,
  Users,
  Vote,
} from "lucide-react";
import { AttentionKind, OverviewTone } from "@/types";

export const ATTENTION_ROUTES: Record<AttentionKind, string> = {
  VERIFICATIONS: "/admin/residents-lots/verifications",
  BANK_RECONCILIATION: "/admin/finance/reconciliation",
  VISITOR_EXCEPTIONS: "/admin/visitors/exceptions",
  AMENITY_BOOKINGS: "/admin/amenities/bookings",
  ELECTION: "/admin/governance/elections",
  SOS: "/admin/security-incidents/sos",
};

export const ATTENTION_ICONS: Record<AttentionKind, LucideIcon> = {
  VERIFICATIONS: Users,
  BANK_RECONCILIATION: DollarSign,
  VISITOR_EXCEPTIONS: Car,
  AMENITY_BOOKINGS: CalendarDays,
  ELECTION: Vote,
  SOS: AlertTriangle,
};

interface ToneStyle {
  card: string;
  iconBox: string;
  title: string;
}

export const TONE_STYLES: Record<OverviewTone, ToneStyle> = {
  amber: {
    card: "border-amber-700/70 bg-[#2b1707] hover:bg-[#341c08]",
    iconBox: "bg-amber-500/20 text-amber-400",
    title: "text-amber-300",
  },
  green: {
    card: "border-emerald-700/60 bg-[#0a2a21] hover:bg-[#0d3328]",
    iconBox: "bg-emerald-500/20 text-emerald-400",
    title: "text-emerald-400",
  },
  blue: {
    card: "border-blue-700/60 bg-[#0b1d3f] hover:bg-[#0e2549]",
    iconBox: "bg-blue-500/25 text-blue-300",
    title: "text-blue-300",
  },
  purple: {
    card: "border-purple-700/60 bg-[#1e0c37] hover:bg-[#26104a]",
    iconBox: "bg-purple-500/25 text-purple-300",
    title: "text-purple-300",
  },
  red: {
    card: "border-red-600/70 bg-[#3a1017] hover:bg-[#45131b]",
    iconBox: "bg-red-500 text-white",
    title: "text-red-400",
  },
};
