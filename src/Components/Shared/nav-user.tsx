import { ChevronsUpDown, LogOut } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "../ui/sidebar";
import { IJwtPayload } from "@/types";
import { getImageUrl } from "@/helpers/config/envConfig";
import { clearSession } from "@/utils/authSession";
import { useNavigate } from "react-router-dom";

export function NavUser({ user }: { user: IJwtPayload | null }) {
  // The API returns absolute avatar URLs; relative paths get the server prefix.
  const avatarSrc = user?.profileImage
    ? /^https?:\/\//.test(user.profileImage)
      ? user.profileImage
      : getImageUrl() + user.profileImage
    : undefined;
  const { isMobile } = useSidebar();
  const navigate = useNavigate();

  const fullName = user?.fullName || "Laura García";
  const email = user?.email || "laura.garcia@purepool.com";

  const avatarFallback =
    fullName
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2) || "LG";

  const handleLogout = () => {
    clearSession();
    navigate("/sign-in", { replace: true });
  };

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton
              size="lg"
              className="h-12 px-2.5 rounded-xl transition-colors hover:bg-white/5 data-[state=open]:bg-white/10 cursor-pointer w-full"
            >
              <Avatar className="size-8 rounded-lg bg-white/10 border border-white/10 shrink-0">
                {avatarSrc && (
                  <AvatarImage
                    src={avatarSrc}
                    alt={fullName}
                  />
                )}
                <AvatarFallback className="rounded-lg bg-white/10 text-white font-bold text-xs">
                  {avatarFallback}
                </AvatarFallback>
              </Avatar>
              <div className="grid flex-1 text-start text-sm leading-tight min-w-0">
                <span className="truncate font-semibold text-white">
                  {fullName}
                </span>
                <span className="truncate text-xs text-secondbase-color">
                  {email}
                </span>
              </div>
              <ChevronsUpDown className="ms-auto size-4 text-secondbase-color shrink-0" />
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            className="w-60 rounded-xl bg-[#10192c] border border-white/10 p-2 shadow-2xl text-white"
            side={isMobile ? "bottom" : "right"}
            align="end"
            sideOffset={8}
          >
            <DropdownMenuLabel className="p-1 font-normal">
              <div className="flex items-center gap-2.5 px-1 py-1 text-start text-sm">
                <Avatar className="size-8 rounded-lg bg-white/10 border border-white/10 shrink-0">
                  {avatarSrc && (
                    <AvatarImage
                      src={avatarSrc}
                      alt={fullName}
                    />
                  )}
                  <AvatarFallback className="rounded-lg bg-white/10 text-white font-bold text-xs">
                    {avatarFallback}
                  </AvatarFallback>
                </Avatar>
                <div className="grid flex-1 text-start text-sm leading-tight min-w-0">
                  <span className="truncate font-semibold text-white">
                    {fullName}
                  </span>
                  <span className="truncate text-xs text-secondbase-color">
                    {email}
                  </span>
                </div>
              </div>
            </DropdownMenuLabel>

            <DropdownMenuSeparator className="bg-white/10 my-1.5" />

            <DropdownMenuItem
              className="cursor-pointer text-[#e53935] hover:text-[#ef5350] hover:bg-[#e53935]/10 rounded-lg px-2.5 py-2 flex items-center gap-2 text-sm font-medium transition-colors"
              onClick={handleLogout}
            >
              <LogOut className="size-4 text-[#e53935]" />
              <span>Sign out</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
