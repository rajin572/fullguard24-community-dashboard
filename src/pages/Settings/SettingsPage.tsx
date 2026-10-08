import { useLocation } from "react-router-dom";
import PageWraper from "@/Components/ui/CustomUi/PageWraper";
import SettingsHeader from "@/Components/Dashboard/Settings/SettingsHeader";
import CommunitySettingsView from "@/Components/Dashboard/Settings/CommunitySettings/CommunitySettingsView";
import UsersRolesView from "@/Components/Dashboard/Settings/UsersRoles/UsersRolesView";
import PermissionMatrixView from "@/Components/Dashboard/Settings/PermissionMatrix/PermissionMatrixView";
import AuditLogView from "@/Components/Dashboard/Settings/AuditLog/AuditLogView";
import {
  SETTINGS_TAB_PATHS,
  SettingsTabKey,
} from "@/Components/Dashboard/Settings/settingsConstants";
import {
  DUMMY_AUDIT_LOGS,
  DUMMY_SETTINGS_USERS,
} from "@/Components/Dashboard/Settings/settingsDummyData";
// import { useGetSettingsSummaryQuery } from "@/redux/features/settings/settingsApi";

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

  // TODO: wire to useGetSettingsSummaryQuery once the endpoint exists.
  // const { data: summaryData } = useGetSettingsSummaryQuery();
  // const usersCount = summaryData?.data?.usersCount ?? 0;
  // const auditLogsCount = summaryData?.data?.auditLogsCount ?? 0;
  const usersCount = DUMMY_SETTINGS_USERS.length;
  const auditLogsCount = DUMMY_AUDIT_LOGS.length;

  return (
    <PageWraper>
      <div className="space-y-5">
        <SettingsHeader
          activeTab={activeTab}
          counts={{ users: usersCount, audit: auditLogsCount }}
        />

        {activeTab === "community" && <CommunitySettingsView />}
        {activeTab === "users" && <UsersRolesView />}
        {activeTab === "permissions" && <PermissionMatrixView />}
        {activeTab === "audit" && <AuditLogView />}
      </div>
    </PageWraper>
  );
};

export default SettingsPage;
