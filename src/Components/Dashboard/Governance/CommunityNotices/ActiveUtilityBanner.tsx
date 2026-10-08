import React from "react";
import { Zap } from "lucide-react";
import { Button } from "@/Components/ui/button";
import { IActiveUtilityNotice } from "@/types";

interface ActiveUtilityBannerProps {
  notice: IActiveUtilityNotice | null;
  onDismiss: () => void;
}

const ActiveUtilityBanner: React.FC<ActiveUtilityBannerProps> = ({
  notice,
  onDismiss,
}) => {
  if (!notice || !notice.isActive) return null;

  return (
    <div className="border border-amber-600/50 bg-[#241607] rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
      {/* Left section */}
      <div className="flex items-start sm:items-center gap-4">
        {/* Amber Zap Icon Box */}
        <div className="size-11 sm:size-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center shrink-0 text-amber-400 mt-0.5 sm:mt-0">
          <Zap className="size-5 sm:size-6 fill-amber-400/20 text-amber-400" />
        </div>

        {/* Notice text and badges */}
        <div>
          <div className="flex items-center gap-2.5 flex-wrap">
            <span className="bg-[#eab308] text-black font-extrabold text-[10px] tracking-wider px-2 py-0.5 rounded uppercase">
              ACTIVE UTILITY NOTICE
            </span>
            <span className="text-[#facc15] text-xs font-medium">
              {notice.estRestoration}
            </span>
          </div>

          <h3 className="text-white font-bold text-sm sm:text-base mt-1.5 tracking-tight">
            {notice.headline}
          </h3>

          <p className="text-amber-200/80 text-xs mt-0.5 leading-relaxed">
            {notice.description}
          </p>
        </div>
      </div>

      {/* Dismiss Button */}
      <Button
        type="button"
        variant="outline"
        onClick={onDismiss}
        className="bg-[#131b2e] hover:bg-[#1e293b] text-slate-200 border-white/10 rounded-xl px-4 py-2 text-xs font-medium transition-colors cursor-pointer shrink-0 self-end sm:self-center"
      >
        Dismiss Banner
      </Button>
    </div>
  );
};

export default ActiveUtilityBanner;

