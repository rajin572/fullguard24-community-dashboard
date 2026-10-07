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
import { AllImages } from "@/assets/AllImages";
import { Link } from "react-router-dom";

export function AppSidebar() {
  const liveUser = useUserData();

  const userData: IJwtPayload = liveUser ?? {
    userId: "1",
    fullName: "Community Super Admin",
    email: "admin@fullguard24.com",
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
          <img
            src={AllImages.logo}
            alt="FullGuard Community"
            className="h-8 w-auto max-w-[175px] object-contain"
          />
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
