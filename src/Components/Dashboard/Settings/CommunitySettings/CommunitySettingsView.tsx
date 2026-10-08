import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";
import { DUMMY_COMMUNITY_SETTINGS } from "../settingsDummyData";
import CommunityEntityCard from "./CommunityEntityCard";
import OperationalPoliciesCard from "./OperationalPoliciesCard";
// import { useGetCommunitySettingsQuery } from "@/redux/features/settings/settingsApi";

const CommunitySettingsView: React.FC = () => {
  // TODO: wire to useGetCommunitySettingsQuery once the endpoint exists.
  // const { data, isFetching } = useGetCommunitySettingsQuery(undefined, {
  //   refetchOnMountOrArgChange: true,
  // });
  // const settings = data?.data;
  const isFetching = false;
  const settings = DUMMY_COMMUNITY_SETTINGS;

  if (isFetching) {
    return (
      <div className="flex justify-center py-20">
        <SpinLoader />
      </div>
    );
  }

  if (!settings) {
    return (
      <div className="py-10 text-center text-sm text-secondbase-color">
        No community settings found.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-2">
      <CommunityEntityCard settings={settings} />
      <OperationalPoliciesCard policies={settings.policies} />
    </div>
  );
};

export default CommunitySettingsView;
