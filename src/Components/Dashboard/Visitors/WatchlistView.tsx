import React from "react";
import { Plus } from "lucide-react";
import { IWatchlistItem } from "@/types";

interface WatchlistViewProps {
  data: IWatchlistItem[];
  onAddFlag: () => void;
  onClearFlag?: (item: IWatchlistItem) => void;
}

const WatchlistView: React.FC<WatchlistViewProps> = ({
  data,
  onAddFlag,
  onClearFlag,
}) => {
  return (
    <div className="space-y-6">
      {/* Banner with + Flag Subject button */}
      <div className="bg-[#0c1322] border border-white/10 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
        <div>
          <h2 className="text-sm sm:text-base font-bold text-white tracking-tight">
            Community Security Watchlist
          </h2>
          <p className="text-xs sm:text-sm text-[#9fb3cf] mt-0.5">
            Authorized flags for trespass cautions, banned individuals, and vehicle notices.
          </p>
        </div>

        <button
          type="button"
          onClick={onAddFlag}
          className="bg-[#e53935] hover:bg-[#c62828] text-white px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold flex items-center justify-center gap-1.5 self-start sm:self-auto cursor-pointer transition-colors shadow-sm outline-none focus:outline-none"
        >
          <Plus className="size-4 stroke-[2.5]" />
          <span>Flag Subject</span>
        </button>
      </div>

      {/* Watchlist Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {data.map((item) => (
          <div
            key={item._id}
            className="bg-[#0c1322] border border-white/10 rounded-2xl p-5 flex flex-col justify-between shadow-sm space-y-4"
          >
            <div>
              {/* Header: Severity Badge + Date */}
              <div className="flex items-center justify-between gap-2">
                <div>
                  {item.severity === "CRITICAL_SEVERITY" ? (
                    <span className="bg-red-500/10 border border-red-500/30 text-red-400 text-[10px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wider inline-block">
                      CRITICAL SEVERITY
                    </span>
                  ) : item.severity === "HIGH_SEVERITY" ? (
                    <span className="bg-amber-500/10 border border-amber-500/30 text-amber-400 text-[10px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wider inline-block">
                      HIGH SEVERITY
                    </span>
                  ) : (
                    <span className="bg-blue-500/10 border border-blue-500/30 text-blue-400 text-[10px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wider inline-block">
                      MEDIUM CAUTION
                    </span>
                  )}
                </div>
                <span className="text-xs text-[#9fb3cf]">
                  {item.date}
                </span>
              </div>

              {/* Title / Name */}
              <h3 className="font-bold text-white text-base mt-3 tracking-tight">
                {item.subjectName}
              </h3>

              {/* Plate pill if exists */}
              {item.licensePlate && (
                <div className="mt-2">
                  <span className="bg-[#080d19] border border-white/10 text-white font-mono text-[11px] px-2.5 py-0.5 rounded inline-block">
                    Plate: {item.licensePlate}
                  </span>
                </div>
              )}

              {/* Reason description */}
              <p className="text-xs text-[#9fb3cf] leading-relaxed mt-2.5">
                {item.reason}
              </p>
            </div>

            {/* Bottom: Issuer & Clear Flag */}
            <div className="pt-3 border-t border-white/5 flex items-center justify-between text-xs gap-2">
              <span className="text-[11px] text-[#9fb3cf]/70 truncate">
                Issued By: {item.issuedBy}
              </span>

              <button
                type="button"
                onClick={() => onClearFlag?.(item)}
                className="text-xs text-red-400 hover:text-red-300 font-medium cursor-pointer transition-colors shrink-0 outline-none focus:outline-none"
              >
                Clear Flag
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WatchlistView;

