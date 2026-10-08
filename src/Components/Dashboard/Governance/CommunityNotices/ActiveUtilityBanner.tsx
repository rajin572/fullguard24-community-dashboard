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
  if (!notice?.isActive) return null;

  return (
    <div className="flex flex-col justify-between gap-4 rounded-2xl border-2 border-amber-700/70 bg-[#2a1305] p-4 shadow-sm sm:flex-row sm:items-center sm:p-5">
      <div className="flex items-start gap-4 sm:items-center">
        <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-amber-500/30 bg-amber-500/10 text-amber-400 sm:size-12">
          <Zap className="size-5 fill-amber-400/20 sm:size-6" />
        </div>

        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded bg-yellow-500 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-black">
              Active Utility Notice
            </span>
            <span className="text-xs font-semibold text-yellow-300">
              {notice.estRestoration}
            </span>
          </div>

          <h3 className="mt-1.5 text-sm font-bold tracking-tight text-white sm:text-base">
            {notice.headline}
          </h3>
          <p className="mt-0.5 text-xs leading-relaxed text-amber-200/80">
            {notice.description}
          </p>
        </div>
      </div>

      <Button
        type="button"
        variant="outline"
        onClick={onDismiss}
        className="h-9 shrink-0 self-end rounded-xl border-white/60 bg-[#0b1530] px-4 text-xs font-semibold text-white hover:bg-[#13204a] sm:self-center"
      >
        Dismiss Banner
      </Button>
    </div>
  );
};

export default ActiveUtilityBanner;
