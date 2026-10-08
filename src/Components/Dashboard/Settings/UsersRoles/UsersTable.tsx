import { Column } from "@/Components/ui/CustomUi/ReuseableTable";
import { ISettingsUser } from "@/types";
import { formatLastActive } from "@/utils/activityTime";
import SettingsTable from "../SettingsTable";
import UserAvatar from "./UserAvatar";
import RoleTag from "./RoleTag";
import UserStatusTag from "./UserStatusTag";

interface UsersTableProps {
  users: ISettingsUser[];
  isFetching: boolean;
  currentPage: number;
  setCurrentPage: (page: number) => void;
  limit: number;
  total: number;
  onDeactivate: (user: ISettingsUser) => void;
}

const UsersTable: React.FC<UsersTableProps> = ({
  users,
  isFetching,
  currentPage,
  setCurrentPage,
  limit,
  total,
  onDeactivate,
}) => {
  const columns: Column<ISettingsUser>[] = [
    {
      header: "User",
      accessorKey: "fullName",
      width: "33%",
      render: (_, row) => (
        <div className="flex items-center gap-3">
          <UserAvatar name={row.fullName} role={row.role} />
          <div className="min-w-0">
            <p className="truncate text-xs font-semibold text-white">{row.fullName}</p>
            <p className="truncate text-[9px] text-slate-400">{row.email}</p>
          </div>
        </div>
      ),
    },
    {
      header: "Role",
      accessorKey: "role",
      width: "19%",
      render: (_, row) => <RoleTag role={row.role} />,
    },
    {
      header: "Phone",
      accessorKey: "phone",
      width: "15%",
      render: (_, row) => <span className="text-xs text-slate-300">{row.phone}</span>,
    },
    {
      header: "Status",
      accessorKey: "status",
      width: "11%",
      render: (_, row) => <UserStatusTag status={row.status} />,
    },
    {
      header: "Last Active",
      accessorKey: "lastActiveAt",
      width: "12%",
      render: (_, row) => (
        <span className="text-xs text-slate-300">{formatLastActive(row.lastActiveAt)}</span>
      ),
    },
    {
      header: "Actions",
      accessorKey: "_id",
      width: "10%",
      render: (_, row) =>
        row.status === "DEACTIVATED" ? (
          <span className="text-xs text-slate-500">Locked</span>
        ) : (
          <button
            type="button"
            onClick={() => onDeactivate(row)}
            className="cursor-pointer text-xs font-medium text-rose-500 underline underline-offset-2 transition-colors hover:text-rose-400"
          >
            Deactivate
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

export default UsersTable;
