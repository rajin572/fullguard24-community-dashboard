import { useLocation } from "react-router-dom";
import PageWraper from "@/Components/ui/CustomUi/PageWraper";
import SettingsHeader from "@/Components/Dashboard/Settings/SettingsHeader";
import CommunitySettingsView from "@/Components/Dashboard/Settings/CommunitySettings/CommunitySettingsView";
import UsersRolesView from "@/Components/Dashboard/Settings/UsersRoles/UsersRolesView";
import RolesPermissionsView from "@/Components/Dashboard/Settings/RolesPermissions/RolesPermissionsView";
import {
  SETTINGS_TAB_PATHS,
  SettingsTabKey,
} from "@/Components/Dashboard/Settings/settingsConstants";
import usePermissions from "@/hooks/usePermissions";
import { useGetRolesQuery } from "@/redux/features/settings/settingsApi";

interface SettingsPageProps {
  initialTab?: SettingsTabKey;
}

const resolveActiveTab = (
  pathname: string,
  fallback: SettingsTabKey
): SettingsTabKey => {
  const match = (Object.keys(SETTINGS_TAB_PATHS) as SettingsTabKey[]).find((key) =>
    pathname.includes(SETTINGS_TAB_PATHS[key])
  );
  return match ?? fallback;
};

const SettingsPage: React.FC<SettingsPageProps> = ({ initialTab = "community" }) => {
  const { pathname } = useLocation();
  const activeTab = resolveActiveTab(pathname, initialTab);
  const { canPage } = usePermissions();

  const { data: rolesData } = useGetRolesQuery(undefined, {
    skip: !canPage("settings.roles"),
  });

  return (
    <PageWraper>
      <div className="space-y-5">
        <SettingsHeader
          activeTab={activeTab}
          counts={{ permissions: rolesData?.data?.length }}
        />

        {activeTab === "community" && <CommunitySettingsView />}
        {activeTab === "users" && <UsersRolesView />}
        {activeTab === "permissions" && <RolesPermissionsView />}
      </div>
    </PageWraper>
  );
};

export default SettingsPage;
