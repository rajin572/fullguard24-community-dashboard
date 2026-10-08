import React from "react";
import { Button } from "@/Components/ui/button";

interface CommunityNoticesHeaderProps {
  onCompose: () => void;
}

const CommunityNoticesHeader: React.FC<CommunityNoticesHeaderProps> = ({
  onCompose,
}) => {
  return (
    <div className="bg-[#0c1322] border border-white/10 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
      <div>
        <h2 className="text-white font-semibold text-sm sm:text-base tracking-tight">
          Community Notices & Multi-Channel Broadcast Dispatches
        </h2>
        <p className="text-xs text-slate-400 mt-1">
          Targeted Phase delivery via mobile push notification, SMS message, and email.
        </p>
      </div>

      <Button
        type="button"
        onClick={onCompose}
        className="bg-orange-500 hover:bg-orange-600 text-white font-medium text-xs h-9 px-5 rounded-xl cursor-pointer shadow-sm transition-all self-start sm:self-auto shrink-0"
      >
        Compose Broadcast Notice
      </Button>
    </div>
  );
};

export default CommunityNoticesHeader;

