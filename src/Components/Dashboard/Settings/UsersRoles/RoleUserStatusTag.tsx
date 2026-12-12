import Tag from "@/Components/ui/CustomUi/ReuseTag";
import { cn } from "@/lib/utils";
import { USER_STATUS_CLASS } from "../settingsConstants";

const RoleUserStatusTag: React.FC<{ status: string }> = ({ status }) => (
  <Tag
    className={cn(
      "rounded-full border px-2.5 py-0.5 text-[10px] font-semibold capitalize",
      USER_STATUS_CLASS[status] ?? USER_STATUS_CLASS.inactive
    )}
  >
    {status || "unknown"}
  </Tag>
);

export default RoleUserStatusTag;
