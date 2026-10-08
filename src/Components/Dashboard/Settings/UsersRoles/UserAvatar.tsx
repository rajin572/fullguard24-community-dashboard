import { cn } from "@/lib/utils";
import { SettingsUserRole } from "@/types";
import { ROLE_CONFIG } from "../settingsConstants";

interface UserAvatarProps {
  name: string;
  role: SettingsUserRole;
}

const UserAvatar: React.FC<UserAvatarProps> = ({ name, role }) => (
  <span
    aria-hidden="true"
    className={cn(
      "flex size-[30px] shrink-0 items-center justify-center rounded-full text-[9px] font-bold uppercase text-white",
      ROLE_CONFIG[role].avatarClassName
    )}
  >
    {name.trim().slice(0, 2)}
  </span>
);

export default UserAvatar;
