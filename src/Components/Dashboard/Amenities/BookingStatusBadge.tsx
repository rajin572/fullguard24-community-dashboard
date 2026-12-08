import { AmenityBookingStatus } from "@/types";
import { cn } from "@/lib/utils";
import { BOOKING_STATUS_CONFIG } from "./amenityConstants";

interface BookingStatusBadgeProps {
  status: AmenityBookingStatus | null;
  className?: string;
}

const BookingStatusBadge: React.FC<BookingStatusBadgeProps> = ({ status, className }) => {
  const config = status ? BOOKING_STATUS_CONFIG[status] : undefined;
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
