import { Button } from "@/Components/ui/button";
import { useCanManage } from "@/hooks/usePermissions";

interface CommunityNoticesHeaderProps {
  onCompose: () => void;
}

const CommunityNoticesHeader: React.FC<CommunityNoticesHeaderProps> = ({
  onCompose,
}) => {
  const canManage = useCanManage();

  return (
    <div className="flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-[#0c1322] p-4 shadow-sm sm:flex-row sm:items-center sm:p-5">
      <div>
        <h2 className="text-sm font-semibold tracking-tight text-white sm:text-base">
          Community Notices &amp; Multi-Channel Broadcast Dispatches
        </h2>
        <p className="mt-1 text-xs text-slate-400">
          Targeted Phase delivery via mobile push notification, SMS message, and email.
        </p>
      </div>

      {canManage && (
        <Button
          type="button"
          onClick={onCompose}
          className="h-9 shrink-0 self-start rounded-xl bg-orange-500 px-5 text-xs font-semibold text-white shadow-sm hover:bg-orange-600 sm:self-auto"
        >
          Compose Broadcast Notice
        </Button>
      )}
    </div>
  );
};

export default CommunityNoticesHeader;
