import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "../ui/sidebar";
import { NavGroup } from "./nav-group";
import { NavUser } from "./nav-user";
import { adminRoutes } from "@/Routes/admin.route";
import useUserData from "@/hooks/useUserData";
import { IJwtPayload } from "@/types";
import { Link } from "react-router-dom";

export function AppSidebar() {
  const liveUser = useUserData();

  const userData: IJwtPayload = liveUser ?? {
    userId: "1",
    fullName: "Community Super Admin",
    email: "admin@geminisecure24.com",
    role: "Admin",
    phone: "+1 876 555-0100",
    profileImage: null,
  };

  return (
    <Sidebar
      collapsible="icon"
      variant="sidebar"
      className="border-r border-[#18233c] bg-[#10192c] select-none"
    >
      {/* SIDEBAR HEADER - LOGO */}
      <SidebarHeader className="p-4 pb-2">
        <Link
          to="/admin/overview"
          className="flex items-center gap-2 px-2 py-1.5 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-0"
        >
          <span className="flex flex-col gap-1 whitespace-nowrap group-data-[collapsible=icon]:hidden">
            <span className="text-2xl font-extrabold tracking-tight leading-none text-white">
              GEMINI <span className="text-cyan-400">SECURE</span>
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-[0.42em] leading-none text-secondbase-color">
              Community
            </span>
          </span>
          <span className="hidden text-lg font-extrabold leading-none text-white group-data-[collapsible=icon]:inline">
            G<span className="text-cyan-400">S</span>
          </span>
        </Link>
      </SidebarHeader>

      {/* SIDEBAR CONTENT - NAVIGATION MODULES */}
      <SidebarContent className="px-3 py-1 overflow-x-hidden">
        {adminRoutes?.map((props) => (
          <NavGroup key={props.title || "main-nav"} {...props} />
        ))}
      </SidebarContent>

      {/* SIDEBAR FOOTER - LOGOUT USER PROFILE OPTION */}
      <SidebarFooter className="p-3 pt-2 border-t border-white/10">
        <NavUser user={userData} />
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  );
}
