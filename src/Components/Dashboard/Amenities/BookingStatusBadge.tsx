import { AmenityBookingStatus } from "@/types";
import { cn } from "@/lib/utils";
import { AWAITING_PAYMENT_BADGE, BOOKING_STATUS_CONFIG } from "./amenityConstants";

interface BookingStatusBadgeProps {
  status: AmenityBookingStatus | null;
  /** Confirmed, but the resident still has to pay at the office. */
  awaitingPayment?: boolean;
  className?: string;
}

const BookingStatusBadge: React.FC<BookingStatusBadgeProps> = ({ status, awaitingPayment, className }) => {
  const config = awaitingPayment ? AWAITING_PAYMENT_BADGE : status ? BOOKING_STATUS_CONFIG[status] : undefined;
  return (
    <span
      className={cn(
        "px-2.5 py-1 rounded-full text-xs font-semibold inline-block border",
        config?.className ?? "bg-white/10 text-slate-300 border-white/10",
        className
      )}
    >
      {config?.label ?? status ?? "Unknown"}
    </span>
  );
};

export default BookingStatusBadge;
