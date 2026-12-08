import { useState } from "react";
import { UserPlus, Users } from "lucide-react";
import { Button } from "@/Components/ui/button";
import { useCanManage } from "@/hooks/usePermissions";
import SettingsSectionCard from "../SettingsSectionCard";
import AddUserModal from "./AddUserModal";

const UsersRolesView: React.FC = () => {
  const canManage = useCanManage();
  const [isAddOpen, setIsAddOpen] = useState(false);

  return (
    <div className="space-y-5">
      <SettingsSectionCard
        title="Community User Accounts"
        description="Create staff and executive accounts and give each one a role from Roles & Permissions."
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

      {/* TODO: list users here once the get-users API exists. */}
      <div className="flex flex-col items-center gap-2 rounded-2xl border border-dashed border-white/10 bg-[#0c1322] px-5 py-14 text-center">
        <Users className="size-8 text-slate-500" />
        <p className="text-sm font-medium text-white">User list coming soon</p>
        <p className="max-w-md text-xs text-slate-400">
          Users you add get their role&apos;s pages and buttons when they sign in. The list of
          community users will show here once its API is ready.
        </p>
      </div>

      <AddUserModal open={isAddOpen} onOpenChange={setIsAddOpen} />
    </div>
  );
};

export default UsersRolesView;
