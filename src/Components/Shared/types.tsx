import { LinkProps } from "react-router-dom";

type User = {
  name: string;
  email: string;
  avatar: string;
};

type BaseNavItem = {
  title: string;
  badge?: string | number;
  icon?: React.ElementType;
  showChevron?: boolean;
};

type NavLink = BaseNavItem & {
  url: LinkProps["to"] | (string & {});
  element?: React.ReactNode;
  items?: never;
};

type NavSubItem = BaseNavItem & {
  url: LinkProps["to"] | (string & {});
  element?: React.ReactNode;
};

type NavCollapsible = BaseNavItem & {
  url?: LinkProps["to"] | (string & {});
  items: NavSubItem[];
  element?: React.ReactNode;
};

type NavItem = NavCollapsible | NavLink;

type NavGroup = {
  title: string;
  activeCount?: string | number;
  items: NavItem[];
};

type SidebarData = {
  user: User;
};

export type { SidebarData, NavGroup, NavItem, NavCollapsible, NavLink, NavSubItem };

