import { useState } from "react";
import { Plus, Shield } from "lucide-react";
import { Button } from "@/Components/ui/button";
import { Column } from "@/Components/ui/CustomUi/ReuseableTable";
import Tag from "@/Components/ui/CustomUi/ReuseTag";
import { useCanManage } from "@/hooks/usePermissions";
import { useGetRolesQuery } from "@/redux/features/settings/settingsApi";
import { IRole } from "@/types";
import { formatDate } from "@/utils/dateFormet";
import { PERMISSION_MODULES, permissionOf } from "@/utils/permissions";
import SettingsSectionCard from "../SettingsSectionCard";
import SettingsTable from "../SettingsTable";
import { summarizePermissions } from "../settingsConstants";
import RoleFormModal from "./RoleFormModal";

/** Modules where the role can view at least one page. */
const visibleModules = (permissions: string[]) => {
  const granted = new Set(permissions);
  return PERMISSION_MODULES.filter((module) =>
    module.pages.some((page) => granted.has(permissionOf(page.key, "view")))
  );
};

const RolesPermissionsView: React.FC = () => {
  const canManage = useCanManage();
  const [formRoleId, setFormRoleId] = useState<number | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);

  const { data, isFetching } = useGetRolesQuery(undefined, {
    refetchOnMountOrArgChange: true,
  });
  const roles = data?.data ?? [];

  const openForm = (roleId: number | null) => {
    setFormRoleId(roleId);
    setIsFormOpen(true);
  };

  const columns: Column<IRole>[] = [
    {
      header: "Role",
      accessorKey: "name",
      width: "20%",
      render: (_, row) => <span className="text-xs font-semibold text-white">{row.name}</span>,
    },
    {
      header: "Modules",
      accessorKey: "permissions",
      width: "44%",
      render: (_, row) => {
        const modules = visibleModules(row.permissions ?? []);
        return modules.length ? (
          <div className="flex flex-wrap gap-1">
            {modules.map((module) => (
              <Tag
                key={module.key}
                className="rounded-md border border-indigo-400/40 bg-indigo-500/10 px-2 py-0.5 text-[10px] text-indigo-200"
              >
                {module.label}
              </Tag>
            ))}
          </div>
        ) : (
          <span className="text-[11px] text-slate-500">No dashboard pages</span>
        );
      },
    },
    {
      header: "Access",
      accessorKey: "id",
      width: "16%",
      render: (_, row) => {
        const { view, manage, total } = summarizePermissions(row.permissions ?? []);
        return (
          <div className="text-[11px] leading-4 text-slate-300">
            <p>
              View {view}/{total} pages
            </p>
            <p className="text-slate-400">Manage {manage}</p>
          </div>
        );
      },
    },
    {
      header: "Created",
      accessorKey: "created_at",
      width: "12%",
      render: (_, row) => (
        <span className="text-[11px] text-slate-300">{formatDate(row.created_at)}</span>
      ),
    },
    {
      header: "Actions",
      accessorKey: "updated_at",
      width: "8%",
      render: (_, row) =>
        canManage ? (
          <button
            type="button"
            onClick={() => openForm(row.id)}
            className="cursor-pointer text-xs font-medium text-indigo-300 underline underline-offset-2 transition-colors hover:text-indigo-200"
          >
            Edit
          </button>
        ) : (
          <span className="text-xs text-slate-500">View only</span>
        ),
    },
  ];

  return (
    <div className="space-y-5">
      <SettingsSectionCard
        icon={<Shield className="size-4 text-indigo-400" />}
        title="Community Roles & Permissions"
        description="Each role decides which dashboard pages a community user sees (View) and which action buttons they get (Manage). Community admins always have full access."
        action={
          canManage && (
            <Button
              type="button"
              onClick={() => openForm(null)}
              className="h-9 rounded-xl bg-[#5b3df5] px-4 text-xs font-semibold text-white hover:bg-[#4c2fe0]"
            >
              <Plus className="size-3.5" />
              Create Role
            </Button>
          )
        }
      />

      <SettingsTable data={roles} columns={columns} isFetching={isFetching} limit={roles.length || 10} />

      <RoleFormModal open={isFormOpen} onOpenChange={setIsFormOpen} roleId={formRoleId} />
    </div>
  );
};

export default RolesPermissionsView;
