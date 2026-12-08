import { useCallback, useMemo } from "react";
import { useLocation } from "react-router-dom";
import useUserData from "./useUserData";
import {
  findPermissionPage,
  PermissionAction,
  permissionOf,
} from "../utils/permissions";

/**
 * Permission checks for the signed-in user. community_admin can do
 * everything; community_user only what their role grants.
 */
const usePermissions = () => {
  const user = useUserData();
  const isAdmin = user?.userType === "community_admin";
  const granted = useMemo(() => new Set(user?.permissions ?? []), [user?.permissions]);

  const can = useCallback(
    (permission: string) => isAdmin || granted.has(permission),
    [isAdmin, granted]
  );

  /** Whether a page (by key) allows an action; "manage" also needs "view". */
  const canPage = useCallback(
    (pageKey: string, action: PermissionAction = "view") =>
      isAdmin ||
      (granted.has(permissionOf(pageKey, "view")) &&
        (action === "view" || granted.has(permissionOf(pageKey, "manage")))),
    [isAdmin, granted]
  );

  /** Whether a dashboard path ("/admin/finance/invoices" or "finance/invoices") is visible. */
  const canViewPath = useCallback(
    (path: string) => {
      if (isAdmin) return true;
      const page = findPermissionPage(path);
      return page ? canPage(page.key) : true;
    },
    [isAdmin, canPage]
  );

  return { isAdmin, can, canPage, canViewPath };
};

/**
 * Whether the current page's action buttons show. Pass a page key for a
 * component used outside its own page (e.g. a dashboard widget).
 */
export const useCanManage = (pageKey?: string): boolean => {
  const { pathname } = useLocation();
  const { canPage } = usePermissions();
  const key = pageKey ?? findPermissionPage(pathname)?.key;
  return key ? canPage(key, "manage") : true;
};

export default usePermissions;
