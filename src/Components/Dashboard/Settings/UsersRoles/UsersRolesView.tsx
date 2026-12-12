import { useState } from "react";
import { UserPlus } from "lucide-react";
import { Button } from "@/Components/ui/button";
import ReuseSearchInput from "@/Components/ui/CustomUi/ReuseForm/ReuseSearchInput";
import { useCanManage } from "@/hooks/usePermissions";
import { useGetRoleUsersQuery } from "@/redux/features/settings/settingsApi";
import { MAX_PAGE_LIMIT } from "@/utils/authSession";
import SettingsSectionCard from "../SettingsSectionCard";
import AddUserModal from "./AddUserModal";
import RoleUsersTable from "./RoleUsersTable";
import RoleUserDetailModal from "./RoleUserDetailModal";

const UsersRolesView: React.FC = () => {
  const canManage = useCanManage();
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [viewUserId, setViewUserId] = useState<number | null>(null);

  // GET /v1/role-users?page=&per_page=&search=
  const { data, isFetching, isError } = useGetRoleUsersQuery(
    { page, per_page: MAX_PAGE_LIMIT, search },
    { refetchOnMountOrArgChange: true }
  );
  const users = data?.data?.data ?? [];
  const total = data?.data?.total ?? 0;

  return (
    <div className="space-y-5">
      <SettingsSectionCard
        title={`Community User Accounts${total ? ` (${total})` : ""}`}
        description="Staff and executive accounts. Each one sees the dashboard pages and buttons its role allows."
        action={
          canManage && (
            <Button
              type="button"
              onClick={() => setIsAddOpen(true)}
              className="h-9 rounded-xl bg-[#5b3df5] px-4 text-xs font-semibold text-white hover:bg-[#4c2fe0]"
            >
              <UserPlus className="size-3.5" />
              Add New User
            </Button>
          )
        }
      />

      <ReuseSearchInput
        className="w-full sm:max-w-80"
        placeholder="Search by name, email or phone..."
        setSearch={setSearch}
        setPage={setPage}
      />

      {isError ? (
        <p className="py-10 text-center text-sm text-slate-400">Couldn't load users. Please try again.</p>
      ) : (
        <RoleUsersTable
          users={users}
          isFetching={isFetching}
          currentPage={page}
          setCurrentPage={setPage}
          limit={MAX_PAGE_LIMIT}
          total={total}
          onView={(user) => setViewUserId(user.id)}
        />
      )}

      <AddUserModal open={isAddOpen} onOpenChange={setIsAddOpen} />
      <RoleUserDetailModal
        open={viewUserId !== null}
        onOpenChange={(open) => !open && setViewUserId(null)}
        userId={viewUserId}
      />
    </div>
  );
};

export default UsersRolesView;
