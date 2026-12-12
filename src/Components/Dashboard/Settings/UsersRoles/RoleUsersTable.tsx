import { Column } from "@/Components/ui/CustomUi/ReuseableTable";
import Tag from "@/Components/ui/CustomUi/ReuseTag";
import { IRoleUser } from "@/types";
import { formatDate } from "@/utils/dateFormet";
import SettingsTable from "../SettingsTable";
import { roleUserName } from "../settingsConstants";
import RoleUserAvatar from "./RoleUserAvatar";
import RoleUserStatusTag from "./RoleUserStatusTag";

interface RoleUsersTableProps {
  users: IRoleUser[];
  isFetching: boolean;
  currentPage: number;
  setCurrentPage: (page: number) => void;
  limit: number;
  total: number;
  onView: (user: IRoleUser) => void;
}

const RoleUsersTable: React.FC<RoleUsersTableProps> = ({
  users,
  isFetching,
  currentPage,
  setCurrentPage,
  limit,
  total,
  onView,
}) => {
  const columns: Column<IRoleUser>[] = [
    {
      header: "User",
      accessorKey: "first_name",
      width: "32%",
      render: (_, row) => {
        const name = roleUserName(row);
        return (
          <div className="flex items-center gap-3">
            <RoleUserAvatar name={name} src={row.avatar} />
            <div className="min-w-0">
              <p className="truncate text-xs font-semibold text-white">{name}</p>
              <p className="truncate text-[10px] text-slate-400">{row.email}</p>
            </div>
          </div>
        );
      },
    },
    {
      header: "Role",
      accessorKey: "role_id",
      width: "18%",
      render: (_, row) =>
        row.role ? (
          <Tag className="rounded-md border border-indigo-400/40 bg-indigo-500/10 px-2 py-0.5 text-[10px] text-indigo-200">
            {row.role.name}
          </Tag>
        ) : (
          <span className="text-[11px] text-slate-500">No role</span>
        ),
    },
    {
      header: "Phone",
      accessorKey: "phone",
      width: "15%",
      render: (_, row) => <span className="text-xs text-slate-300">{row.phone || "—"}</span>,
    },
    {
      header: "Status",
      accessorKey: "status",
      width: "12%",
      render: (_, row) => <RoleUserStatusTag status={row.status} />,
    },
    {
      header: "Added",
      accessorKey: "created_at",
      width: "13%",
      render: (_, row) => <span className="text-[11px] text-slate-300">{formatDate(row.created_at)}</span>,
    },
    {
      header: "Actions",
      accessorKey: "id",
      width: "10%",
      render: (_, row) => (
        <button
          type="button"
          onClick={() => onView(row)}
          className="cursor-pointer text-xs font-medium text-indigo-300 underline underline-offset-2 transition-colors hover:text-indigo-200"
        >
          View
        </button>
      ),
    },
  ];

  return (
    <SettingsTable
      data={users}
      columns={columns}
      isFetching={isFetching}
      currentPage={currentPage}
      setCurrentPage={setCurrentPage}
      limit={limit}
      total={total}
    />
  );
};

export default RoleUsersTable;
