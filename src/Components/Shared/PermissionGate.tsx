import { ReactNode } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { ShieldOff } from "lucide-react";
import usePermissions from "@/hooks/usePermissions";
import {
  findPermissionModule,
  findPermissionPage,
  PERMISSION_PAGES,
} from "@/utils/permissions";

/**
 * Keeps a community_user off pages their role does not grant: sends them to
 * another page of the same module, else to the first page they may view.
 */
const PermissionGate = ({ children }: { children: ReactNode }) => {
  const { pathname } = useLocation();
  const { canPage } = usePermissions();
  const page = findPermissionPage(pathname);

  if (!page || canPage(page.key)) return <>{children}</>;

  const fallback =
    findPermissionModule(pathname)?.pages.find((p) => canPage(p.key)) ??
    PERMISSION_PAGES.find((p) => canPage(p.key));

  if (fallback) return <Navigate to={`/admin/${fallback.path}`} replace />;

  return (
    <div className="flex flex-col items-center justify-center gap-3 py-32 text-center">
      <ShieldOff className="size-10 text-slate-500" />
      <h2 className="text-lg font-semibold text-white">No pages assigned</h2>
      <p className="max-w-sm text-sm text-slate-400">
        Your role does not include any dashboard permissions yet. Ask your community
        administrator to update your role.
      </p>
    </div>
  );
};

export default PermissionGate;
