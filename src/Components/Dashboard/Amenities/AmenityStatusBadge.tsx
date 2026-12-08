import { AmenityStatus } from "@/types";
import { cn } from "@/lib/utils";

interface AmenityStatusBadgeProps {
  status: AmenityStatus;
  className?: string;
}

const AmenityStatusBadge: React.FC<AmenityStatusBadgeProps> = ({ status, className }) => (
  <span
    className={cn(
      "px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase border",
      status === "active"
        ? "bg-[#064e3b]/80 text-[#34d399] border-[#10b981]/30"
        : "bg-[#7f1d1d]/70 text-[#f87171] border-[#ef4444]/30",
      className
    )}
  >
    {status === "active" ? "Active" : "Inactive"}
  </span>
);

export default AmenityStatusBadge;
