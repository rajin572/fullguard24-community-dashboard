import React from "react";
import { Calendar } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";

export type AmenitiesHeaderTab = "directory" | "bookings" | "schedule";

interface AmenitiesHeaderProps {
  activeTab?: AmenitiesHeaderTab;
  onTabChange?: (tab: AmenitiesHeaderTab) => void;
  amenitiesCount?: number;
  pendingRequestsCount?: number;
}

const AmenitiesHeader: React.FC<AmenitiesHeaderProps> = ({
  activeTab = "directory",
  onTabChange,
  amenitiesCount = 7,
  pendingRequestsCount = 2,
}) => {
  const navigate = useNavigate();

  const handleTabClick = (tab: AmenitiesHeaderTab) => {
    onTabChange?.(tab);
    if (tab === "directory") {
      navigate("/admin/amenities/directory");
    } else if (tab === "bookings") {
      navigate("/admin/amenities/bookings");
    } else if (tab === "schedule") {
      navigate("/admin/amenities/schedule");
    }
  };

  return (
    <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 pb-2">
      {/* Title & Subtitle with Calendar icon & PROPERTY MANAGER SUITE badge */}
      <div className="flex items-start gap-3">
        <div className="p-1 text-[#3b82f6] shrink-0 mt-0.5">
          <Calendar className="size-6 sm:size-7 stroke-[2.2]" />
        </div>
        <div>
          <div className="flex items-center gap-2.5 flex-wrap">
            <h1 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              Amenities Management
            </h1>
            <span className="text-[10px] font-bold tracking-wider uppercase px-2 py-0.5 rounded bg-[#1e293b] text-[#93c5fd] border border-[#3b82f6]/20">
              PROPERTY MANAGER SUITE
            </span>
          </div>
          <p className="text-xs sm:text-sm text-[#94a3b8] mt-1">
            Oversee community facilities, configure booking duration &amp; operating hours, approve resident reservations, and monitor schedules.
          </p>
        </div>
      </div>

      {/* Top Module Tabs */}
      <div className="flex items-center gap-1.5 self-start xl:self-auto bg-[#0a101f]/80 p-1 rounded-xl border border-white/5">
        <button
          type="button"
          onClick={() => handleTabClick("directory")}
          className={cn(
            "px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer",
            activeTab === "directory"
              ? "bg-[#2563eb] text-white shadow-md"
              : "text-[#94a3b8] hover:text-white hover:bg-white/5"
          )}
        >
          Amenities Directory ({amenitiesCount})
        </button>

        <button
          type="button"
          onClick={() => handleTabClick("bookings")}
          className={cn(
            "px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 cursor-pointer",
            activeTab === "bookings"
              ? "bg-[#2563eb] text-white shadow-md"
              : "text-[#94a3b8] hover:text-white hover:bg-white/5"
          )}
        >
          <span>Bookings &amp; Reservations</span>
          {pendingRequestsCount > 0 && (
            <span className="size-4.5 rounded-full bg-[#f59e0b] text-black font-bold text-[11px] flex items-center justify-center">
              {pendingRequestsCount}
            </span>
          )}
        </button>

        <button
          type="button"
          onClick={() => handleTabClick("schedule")}
          className={cn(
            "px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer",
            activeTab === "schedule"
              ? "bg-[#2563eb] text-white shadow-md"
              : "text-[#94a3b8] hover:text-white hover:bg-white/5"
          )}
        >
          Schedule / Calendar
        </button>
      </div>
    </div>
  );
};

export default AmenitiesHeader;

