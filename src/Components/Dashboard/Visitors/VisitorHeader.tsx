import React from "react";
import { Car } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";

export type VisitorHeaderTab = "activity" | "exceptions" | "watchlist";

interface VisitorHeaderProps {
  activeTab?: VisitorHeaderTab;
  onTabChange?: (tab: VisitorHeaderTab) => void;
  activityCount?: number;
  exceptionCount?: number;
  watchlistCount?: number;
}

const VisitorHeader: React.FC<VisitorHeaderProps> = ({
  activeTab = "activity",
  onTabChange,
  activityCount = 5,
  exceptionCount = 1,
  watchlistCount = 3,
}) => {
  const navigate = useNavigate();

  const handleTabClick = (tab: VisitorHeaderTab) => {
    onTabChange?.(tab);
    if (tab === "activity") {
      navigate("/admin/visitors");
    } else if (tab === "exceptions") {
      navigate("/admin/visitors/exceptions");
    } else if (tab === "watchlist") {
      navigate("/admin/visitors/watchlist");
    }
  };

  return (
    <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 pb-2">
      {/* Title & Subtitle with blue car icon */}
      <div className="flex items-start gap-3">
        <div className="p-1 text-[#2061ef] shrink-0 mt-0.5">
          <Car className="size-6 sm:size-7 stroke-[2.2]" />
        </div>
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            Visitor Management &amp; Access Governance
          </h1>
          <p className="text-xs sm:text-sm text-[#9fb3cf] mt-0.5">
            Monitor gate traffic, resolve arrival exceptions, and manage restricted watchlists.
          </p>
        </div>
      </div>

      {/* Top Module Tabs */}
      <div className="flex items-center gap-1.5 self-start xl:self-auto bg-[#0a101f]/80 p-1 rounded-xl border border-white/5">
        <button
          type="button"
          onClick={() => handleTabClick("activity")}
          className={cn(
            "px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer",
            activeTab === "activity"
              ? "bg-[#2061ef] text-white shadow-md"
              : "text-[#9fb3cf] hover:text-white hover:bg-white/5"
          )}
        >
          Visitor Activity ({activityCount})
        </button>

        <button
          type="button"
          onClick={() => handleTabClick("exceptions")}
          className={cn(
            "px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all flex items-center gap-1.5 cursor-pointer",
            activeTab === "exceptions"
              ? "bg-[#2061ef] text-white shadow-md"
              : "text-[#9fb3cf] hover:text-white hover:bg-white/5"
          )}
        >
          <span>Visitor Exceptions</span>
          <span className="size-4.5 rounded-full bg-[#ffa500] text-black font-bold text-[10px] flex items-center justify-center shrink-0">
            {exceptionCount}
          </span>
        </button>

        <button
          type="button"
          onClick={() => handleTabClick("watchlist")}
          className={cn(
            "px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all cursor-pointer",
            activeTab === "watchlist"
              ? "bg-[#2061ef] text-white shadow-md"
              : "text-[#9fb3cf] hover:text-white hover:bg-white/5"
          )}
        >
          Watchlist ({watchlistCount})
        </button>
      </div>
    </div>
  );
};

export default VisitorHeader;

