import { useState } from "react";
import { Button } from "@/Components/ui/button";
import ConfirmModal from "@/Components/ui/CustomUi/Modal/ConfirmModal";
import { ISettingsUser } from "@/types";
import { DUMMY_SETTINGS_USERS } from "../settingsDummyData";
import SettingsSectionCard from "../SettingsSectionCard";
import UsersTable from "./UsersTable";
import InviteUserModal from "./InviteUserModal";
// import {
//   useGetSettingsUsersQuery,
//   useDeactivateUserMutation,
// } from "@/redux/features/settings/settingsApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

const LIMIT = 10;

const UsersRolesView: React.FC = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [isInviteOpen, setIsInviteOpen] = useState(false);
  const [userToDeactivate, setUserToDeactivate] = useState<ISettingsUser | null>(null);

  // TODO: wire to useGetSettingsUsersQuery once the endpoint exists.
  // const { data, isFetching } = useGetSettingsUsersQuery(
  //   { page: currentPage, limit: LIMIT },
  //   { refetchOnMountOrArgChange: true }
  // );
  // const users = data?.data?.data ?? [];
  // const total = data?.data?.meta?.total ?? 0;
  const isFetching = false;
  const users = DUMMY_SETTINGS_USERS;
  const total = users.length;

  // TODO: wire to useDeactivateUserMutation once the endpoint exists.
  // const [deactivateUser] = useDeactivateUserMutation();
  //
  // const handleConfirmDeactivate = async (user: ISettingsUser) => {
  //   const res = await tryCatchWrapper(
  //     deactivateUser,
  //     { params: { id: user._id } },
  //     {
  //       toastLoadingMessage: "Deactivating user...",
  //       toastSuccessMessage: `${user.fullName} has been deactivated`,
  //     }
  //   );
  //   if (res?.success) {
  //     setUserToDeactivate(null);
  //   }
  // };
  const handleConfirmDeactivate = () => setUserToDeactivate(null);

  return (
    <div className="space-y-5">
      <SettingsSectionCard
        title="Community User Accounts & Role Assignments"
        description="Staff and executive seats provisioned inside the Phoenix Park Village 1 tenant."
        action={
          <Button
            type="button"
            onClick={() => setIsInviteOpen(true)}
            className="h-9 rounded-xl bg-[#5b3df5] px-4 text-xs font-semibold text-white hover:bg-[#4c2fe0]"
          >
            Invite New User
          </Button>
        }
      />

      <UsersTable
        users={users}
        isFetching={isFetching}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        limit={LIMIT}
        total={total}
        onDeactivate={setUserToDeactivate}
      />

      <InviteUserModal open={isInviteOpen} onOpenChange={setIsInviteOpen} />

      <ConfirmModal<ISettingsUser>
        open={userToDeactivate !== null}
        onCancel={() => setUserToDeactivate(null)}
        currentRecord={userToDeactivate}
        onConfirm={handleConfirmDeactivate}
        title="Deactivate User"
        description={`Are you sure you want to deactivate ${userToDeactivate?.fullName}? They will lose access to the community dashboard immediately.`}
        confirmText="Deactivate"
        cancelText="Cancel"
        variant="danger"
        iconPreset="block"
      />
    </div>
  );
};

export default UsersRolesView;
