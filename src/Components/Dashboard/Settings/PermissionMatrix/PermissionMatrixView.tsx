import { Shield } from "lucide-react";
import { DUMMY_PERMISSION_MATRIX } from "../settingsDummyData";
import SettingsSectionCard from "../SettingsSectionCard";
import PermissionMatrixTable from "./PermissionMatrixTable";
// import { useGetPermissionMatrixQuery } from "@/redux/features/settings/settingsApi";

const PermissionMatrixView: React.FC = () => {
  // TODO: wire to useGetPermissionMatrixQuery once the endpoint exists.
  // const { data, isFetching } = useGetPermissionMatrixQuery(undefined, {
  //   refetchOnMountOrArgChange: true,
  // });
  // const rows = data?.data ?? [];
  const isFetching = false;
  const rows = DUMMY_PERMISSION_MATRIX;

  return (
    <div className="space-y-5">
      <SettingsSectionCard
        icon={<Shield className="size-4 text-indigo-400" />}
        title="Community Role-Based Access Control (RBAC) Permission Matrix"
        description={
          <>
            Documented responsibilities as source of truth. Unspecified permissions are marked as{" "}
            <span className="font-semibold text-yellow-400 underline underline-offset-2">
              Configurable / Requires Client Confirmation
            </span>{" "}
            rather than assumed.
          </>
        }
      />

      <PermissionMatrixTable rows={rows} isFetching={isFetching} />
    </div>
  );
};

export default PermissionMatrixView;
