import { Link } from "react-router-dom";
import {
  AlertTriangle,
  CalendarDays,
  Car,
  Landmark,
  LucideIcon,
  Vote,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { AttentionKind, IOperationalAlert } from "@/types";
import {
  ATTENTION_ROUTES,
  TONE_STYLES,
} from "@/Components/Dashboard/Overview/overviewConstants";

const ALERT_ICONS: Record<AttentionKind, LucideIcon> = {
  VERIFICATIONS: AlertTriangle,
  BANK_RECONCILIATION: Landmark,
  VISITOR_EXCEPTIONS: Car,
  AMENITY_BOOKINGS: CalendarDays,
  ELECTION: Vote,
  SOS: AlertTriangle,
};

interface OperationalAlertCardProps {
  alert: IOperationalAlert;
  onNavigate: () => void;
}

const OperationalAlertCard: React.FC<OperationalAlertCardProps> = ({
  alert,
  onNavigate,
}) => {
  const Icon = ALERT_ICONS[alert.kind];
  const tone = TONE_STYLES[alert.tone];

  return (
    <Link
      to={ATTENTION_ROUTES[alert.kind]}
      onClick={onNavigate}
      className={cn("block rounded-lg border px-3 py-2.5 transition-colors", tone.card)}
    >
      <span className={cn("flex items-center gap-1.5 text-xs font-semibold", tone.title)}>
        <Icon className="size-3 shrink-0" />
        {alert.title}
      </span>
      <span className="mt-0.5 block text-[8.5px] leading-snug text-slate-300">{alert.description}</span>
    </Link>
  );
};

export default OperationalAlertCard;
