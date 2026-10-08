import Tag from "@/Components/ui/CustomUi/ReuseTag";
import { cn } from "@/lib/utils";
import { SettingsUserStatus } from "@/types";

const STATUS_STYLES: Record<SettingsUserStatus, string> = {
  ACTIVE: "border-emerald-500/30 bg-emerald-500/15 text-emerald-400",
  DEACTIVATED: "border-rose-500/30 bg-rose-500/15 text-rose-400",
};

interface UserStatusTagProps {
  status: SettingsUserStatus;
}

const UserStatusTag: React.FC<UserStatusTagProps> = ({ status }) => (
  <Tag
    className={cn(
      "rounded-md border px-2 py-0.5 text-[8px] font-bold tracking-wide",
      STATUS_STYLES[status]
    )}
  >
    {status}
  </Tag>
);

export default UserStatusTag;
