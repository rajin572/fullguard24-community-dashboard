import { useState, useEffect } from "react";
import { ChevronRight } from "lucide-react";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "../ui/collapsible";
import {
  SidebarGroup,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "../ui/sidebar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import {
  type NavCollapsible,
  type NavItem,
  type NavLink,
  type NavGroup as NavGroupProps,
  type NavSubItem,
} from "./types";
import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import usePermissions from "@/hooks/usePermissions";

export function NavGroup({ title, activeCount, items }: NavGroupProps) {
  const { state, isMobile } = useSidebar();
  const href = useLocation().pathname;
  const { canViewPath } = usePermissions();

  // Only the pages the user's role grants; a module with none is hidden.
  const visibleItems = items.flatMap((item): NavItem[] => {
    if (!item.items || item.items.length === 0) {
      return canViewPath(String(item.url ?? "")) ? [item] : [];
    }
    const subItems = item.items.filter((sub) => canViewPath(String(sub.url)));
    return subItems.length ? [{ ...item, items: subItems } as NavCollapsible] : [];
  });

  return (
    <SidebarGroup className="p-0">
      {/* Group header: NAVIGATION MODULES  •  9 Active */}
      <div className="flex items-center justify-between px-2 pt-2 pb-2 group-data-[collapsible=icon]:hidden select-none">
        <span className="text-[11px] font-bold tracking-wider text-secondbase-color uppercase">
          {title || "NAVIGATION MODULES"}
        </span>
        {activeCount && (
          <span className="text-xs font-semibold text-secondbase-color">
            {activeCount}
          </span>
        )}
      </div>

      <SidebarMenu className="gap-1">
        {visibleItems.map((item) => {
          // Skip utility/alias routes without icons in the main visible list
          if (!item.icon) return null;

          const key = `${item.title}-${item.url || "collapsible"}`;

          if (!item.items || item.items.length === 0) {
            return <SidebarMenuLink key={key} item={item as NavLink} href={href} />;
          }

          if (state === "collapsed" && !isMobile) {
            return (
              <SidebarMenuCollapsedDropdown
                key={key}
                item={item as NavCollapsible}
                href={href}
              />
            );
          }

          return (
            <SidebarMenuCollapsible
              key={key}
              item={item as NavCollapsible}
              href={href}
            />
          );
        })}
      </SidebarMenu>
    </SidebarGroup>
  );
}

function NavBadge({ count }: { count: string | number }) {
  return (
    <span className="size-5 rounded-full bg-warning text-black font-bold text-[11px] flex items-center justify-center shrink-0 select-none shadow-sm">
      {count}
    </span>
  );
}

function SidebarMenuLink({ item, href }: { item: NavLink; href: string }) {
  const { setOpenMobile } = useSidebar();
  const isActive = checkIsActive(href, item);

  return (
    <SidebarMenuItem>
      <SidebarMenuButton
        asChild
        isActive={isActive}
        tooltip={item.title}
        className={cn(
          "h-10 px-3 rounded-xl transition-all duration-150 text-secondbase-color hover:text-white hover:bg-white/5",
          isActive &&
            "bg-secondary-color! text-white! font-semibold hover:bg-secondary-color! hover:text-white! shadow-sm"
        )}
      >
        <Link
          to={item.url}
          onClick={() => setOpenMobile(false)}
          className="flex items-center justify-between w-full"
        >
          <div className="flex items-center gap-3 min-w-0 flex-1">
            {item.icon && (
              <item.icon
                className={cn(
                  "size-[18px] shrink-0 text-secondbase-color transition-colors",
                  isActive && "text-white!"
                )}
              />
            )}
            <span className="truncate text-sm">{item.title}</span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {item.badge !== undefined && <NavBadge count={item.badge} />}
            {item.showChevron !== false && item.title !== "Dashboard" && (
              <ChevronRight
                className={cn(
                  "size-4 text-secondbase-color shrink-0 transition-colors",
                  isActive && "text-white!"
                )}
              />
            )}
          </div>
        </Link>
      </SidebarMenuButton>
    </SidebarMenuItem>
  );
}

function SidebarMenuCollapsible({
  item,
  href,
}: {
  item: NavCollapsible;
  href: string;
}) {
  const { setOpenMobile } = useSidebar();
  const isParentActive = checkIsActive(href, item, true);
  // Keep Residents and Maintenance open by default as shown in the design image
  const [open, setOpen] = useState(
    item.title === "Residents" ||
    item.title === "Maintenance" ||
    item.title === "Amenities" ||
    item.title === "Finance" ||
    item.title === "Governance" ||
    isParentActive
  );

  useEffect(() => {
    if (isParentActive) {
      setOpen(true);
    }
  }, [isParentActive]);

  return (
    <Collapsible
      open={open}
      onOpenChange={setOpen}
      className="group/collapsible"
    >
      <SidebarMenuItem>
        <CollapsibleTrigger asChild>
          <SidebarMenuButton
            tooltip={item.title}
            isActive={isParentActive}
            className={cn(
              "h-10 px-3 rounded-xl transition-all duration-150 text-secondbase-color hover:text-white hover:bg-white/5 cursor-pointer w-full flex items-center justify-between",
              isParentActive &&
                "bg-secondary-color! text-white! font-semibold hover:bg-secondary-color! hover:text-white! shadow-sm"
            )}
          >
            <div className="flex items-center gap-3 min-w-0 flex-1">
              {item.icon && (
                <item.icon
                  className={cn(
                    "size-[18px] shrink-0 text-secondbase-color transition-colors",
                    isParentActive && "text-white!"
                  )}
                />
              )}
              <span className="truncate text-sm">{item.title}</span>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {item.badge !== undefined && <NavBadge count={item.badge} />}
              <ChevronRight
                className={cn(
                  "size-4 text-secondbase-color shrink-0 transition-transform duration-200",
                  isParentActive && "text-white!"
                )}
              />
            </div>
          </SidebarMenuButton>
        </CollapsibleTrigger>

        <CollapsibleContent>
          <div className="relative ml-5 pl-4 pt-1.5 pb-1 flex flex-col gap-1">
            {/* Vertical connector line */}
            <div className="absolute left-0 top-1 bottom-3 w-px bg-white/10" />

            <div className="flex flex-col gap-1">
              {item.items.map((subItem) => {
                const isSubActive = checkIsActive(href, subItem);
                return (
                  <Link
                    key={subItem.title}
                    to={subItem.url}
                    onClick={() => setOpenMobile(false)}
                    className={cn(
                      "flex items-center justify-between px-3 py-2 rounded-xl text-sm transition-all duration-150 text-secondbase-color hover:text-white hover:bg-white/5",
                      isSubActive &&
                        "bg-[#13274c] border border-secondary-color/40 text-[#93c5fd] font-medium shadow-sm hover:bg-[#13274c] hover:text-[#93c5fd]"
                    )}
                  >
                    <span className="truncate text-sm">{subItem.title}</span>
                    {isSubActive && (
                      <span className="size-2 rounded-full bg-[#3b82f6] shrink-0 ml-2 shadow-[0_0_8px_rgba(59,130,246,0.9)]" />
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        </CollapsibleContent>
      </SidebarMenuItem>
    </Collapsible>
  );
}

function SidebarMenuCollapsedDropdown({
  item,
  href,
}: {
  item: NavCollapsible;
  href: string;
}) {
  const isParentActive = checkIsActive(href, item, true);

  return (
    <SidebarMenuItem>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <SidebarMenuButton
            tooltip={item.title}
            isActive={isParentActive}
            className={cn(
              "h-10 px-3 rounded-xl transition-all duration-150 text-secondbase-color hover:text-white hover:bg-white/5",
              isParentActive &&
                "bg-secondary-color! text-white! font-semibold hover:bg-secondary-color! hover:text-white!"
            )}
          >
            {item.icon && (
              <item.icon
                className={cn(
                  "size-[18px] shrink-0 text-secondbase-color",
                  isParentActive && "text-white!"
                )}
              />
            )}
            <span className="truncate text-sm">{item.title}</span>
            <ChevronRight
              className={cn(
                "ms-auto size-4 text-secondbase-color shrink-0",
                isParentActive && "text-white!"
              )}
            />
          </SidebarMenuButton>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          side="right"
          align="start"
          sideOffset={8}
          className="bg-[#10192c] border border-white/10 text-secondbase-color rounded-xl min-w-48 p-1.5"
        >
          <DropdownMenuLabel className="text-white text-xs px-2.5 py-1.5 font-bold uppercase tracking-wider">
            {item.title}
          </DropdownMenuLabel>
          <DropdownMenuSeparator className="bg-white/10" />
          {item.items.map((sub) => {
            const isSubActive = checkIsActive(href, sub);
            return (
              <DropdownMenuItem key={`${sub.title}-${sub.url}`} asChild>
                <Link
                  to={sub.url}
                  className={cn(
                    "flex items-center justify-between px-2.5 py-2 rounded-lg text-sm text-secondbase-color hover:text-white hover:bg-white/5 cursor-pointer",
                    isSubActive &&
                      "bg-[#13274c] text-[#93c5fd] font-medium border border-secondary-color/30"
                  )}
                >
                  <span className="truncate">{sub.title}</span>
                  {isSubActive && (
                    <span className="size-1.5 rounded-full bg-[#3b82f6] shrink-0 ml-2" />
                  )}
                </Link>
              </DropdownMenuItem>
            );
          })}
        </DropdownMenuContent>
      </DropdownMenu>
    </SidebarMenuItem>
  );
}

function checkIsActive(
  href: string,
  item: NavItem | NavSubItem,
  isParent = false
): boolean {
  if (!item.url && !("items" in item)) return false;

  const cleanHref = href.split("?")[0].replace(/\/+$/, "");

  const itemUrl =
    typeof item.url === "string"
      ? (item.url.startsWith("/") ? item.url : "/admin/" + item.url).replace(
          /\/+$/,
          ""
        )
      : "";

  if (itemUrl && cleanHref === itemUrl) {
    return true;
  }

  if ("items" in item && item.items && item.items.length > 0) {
    return (item.items as NavSubItem[]).some((sub) => {
      const subUrl =
        typeof sub.url === "string"
          ? (sub.url.startsWith("/") ? sub.url : "/admin/" + sub.url).replace(
              /\/+$/,
              ""
            )
          : "";
      return cleanHref === subUrl || cleanHref.startsWith(subUrl + "/");
    });
  }

  if (
    isParent &&
    itemUrl &&
    cleanHref.startsWith(itemUrl + "/")
  ) {
    return true;
  }

  return false;
}
