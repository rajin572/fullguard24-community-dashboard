import { Play } from "lucide-react";
import { Button } from "@/Components/ui/button";

interface StartVotingBannerProps {
  eligibleLots: number;
  onStartVoting: () => void;
}

const StartVotingBanner: React.FC<StartVotingBannerProps> = ({
  eligibleLots,
  onStartVoting,
}) => (
  <div className="flex flex-col justify-between gap-3 rounded-xl border border-emerald-700/50 bg-[#0b3328] px-4 py-3 sm:flex-row sm:items-center">
    <div className="flex items-center gap-3">
      <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-emerald-900/70 text-emerald-400">
        <Play className="size-3.5 fill-current" />
      </span>
      <div>
        <h3 className="text-sm font-bold text-white">Ready to Start Electronic Voting?</h3>
        <p className="text-[10px] text-slate-300">
          Open ballot polls for all {eligibleLots} registered lot owners with instant mobile
          push notifications and cryptographic audit logs.
        </p>
      </div>
    </div>

    <Button
      type="button"
      onClick={onStartVoting}
      className="h-8 shrink-0 self-start rounded-lg bg-emerald-500 px-3.5 text-[11px] font-semibold text-white hover:bg-emerald-600 sm:self-auto"
    >
      <Play className="size-2.5 fill-current" />
      Start Voting Now
    </Button>
  </div>
);

export default StartVotingBanner;
