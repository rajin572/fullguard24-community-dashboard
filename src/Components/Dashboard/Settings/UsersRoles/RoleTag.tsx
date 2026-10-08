import Tag from "@/Components/ui/CustomUi/ReuseTag";
import { cn } from "@/lib/utils";
import { SettingsUserRole } from "@/types";
import { ROLE_CONFIG } from "../settingsConstants";

interface RoleTagProps {
  role: SettingsUserRole;
}

const RoleTag: React.FC<RoleTagProps> = ({ role }) => (
  <Tag
    className={cn(
      "border px-2.5 py-0.5 text-[9px] font-semibold",
      ROLE_CONFIG[role].tagClassName
    )}
  >
    {ROLE_CONFIG[role].label}
  </Tag>
);

export default RoleTag;
