import { useState } from "react";
import { cn } from "@/lib/utils";
import { getAvatar } from "@/utils/getAvatar";

interface RoleUserAvatarProps {
  name: string;
  src: string | null;
  className?: string;
}

/** Photo, or the name's initials when there is none or it fails to load. */
const RoleUserAvatar: React.FC<RoleUserAvatarProps> = ({ name, src, className }) => {
  const [failed, setFailed] = useState(false);
  const base = cn("size-8 shrink-0 rounded-full", className);

  if (src && !failed) {
    return <img src={src} alt="" onError={() => setFailed(true)} className={cn(base, "object-cover")} />;
  }

  return (
    <span className={cn(base, "grid place-items-center bg-indigo-600 text-[11px] font-bold text-white")}>
      {getAvatar(name).slice(0, 2)}
    </span>
  );
};

export default RoleUserAvatar;
