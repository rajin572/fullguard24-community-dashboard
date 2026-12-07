import { useLocation } from "react-router-dom";
import PageWraper from "@/Components/ui/CustomUi/PageWraper";
import GovernanceHeader, {
  GovernanceTabKey,
} from "@/Components/Dashboard/Governance/GovernanceHeader";
import ElectionsView from "@/Components/Dashboard/Governance/Elections/ElectionsView";
import MeetingsView from "@/Components/Dashboard/Governance/Meetings/MeetingsView";
import CommunityNoticesView from "@/Components/Dashboard/Governance/CommunityNotices/CommunityNoticesView";
import DocumentsView from "@/Components/Dashboard/Governance/Documents/DocumentsView";
import {
  useGetCommunityNoticesQuery,
  useGetDocumentLibraryQuery,
  useGetElectionsQuery,
  useGetMeetingsQuery,
} from "@/redux/features/governance/governanceApi";
import useUserData from "@/hooks/useUserData";
import { MAX_PAGE_LIMIT } from "@/utils/authSession";

interface GovernancePageProps {
  initialTab?: GovernanceTabKey;
}

const TAB_PATH_SEGMENTS: Record<GovernanceTabKey, string> = {
  elections: "/governance/elections",
  meetings: "/governance/meetings",
  notices: "/governance/notices",
  documents: "/governance/documents",
};

const resolveActiveTab = (
  pathname: string,
  fallback: GovernanceTabKey
): GovernanceTabKey => {
  const match = (Object.keys(TAB_PATH_SEGMENTS) as GovernanceTabKey[]).find((key) =>
    pathname.includes(TAB_PATH_SEGMENTS[key])
  );
  return match ?? fallback;
};

const GovernancePage: React.FC<GovernancePageProps> = ({
  initialTab = "notices",
}) => {
  const { pathname } = useLocation();
  const activeTab = resolveActiveTab(pathname, initialTab);

  // Tab counts: `total` of each list API, with the same args as that tab's first page (so one shared request).
  const communityId = useUserData()?.communityId ?? null;

  const { data: electionsData } = useGetElectionsQuery(
    { page: 1, per_page: MAX_PAGE_LIMIT },
    { skip: communityId == null }
  );
  const electionsCount = electionsData?.data?.total;

  const { data: meetingsData } = useGetMeetingsQuery(
    { page: 1, per_page: MAX_PAGE_LIMIT },
    { skip: communityId == null }
  );
  const meetingsCount = meetingsData?.data?.total;

  const { data: documentsData } = useGetDocumentLibraryQuery(
    { page: 1, per_page: MAX_PAGE_LIMIT },
    { skip: communityId == null }
  );
  const documentsCount = documentsData?.data?.total;

  const { data: noticesData } = useGetCommunityNoticesQuery(
    { page: 1, per_page: MAX_PAGE_LIMIT },
    { skip: communityId == null }
  );
  const noticesCount = noticesData?.data?.total;

  return (
    <PageWraper>
      <div className="space-y-5">
        <GovernanceHeader
          activeTab={activeTab}
          counts={{
            elections: electionsCount,
            meetings: meetingsCount,
            notices: noticesCount,
            documents: documentsCount,
          }}
        />

        {activeTab === "elections" && <ElectionsView />}
        {activeTab === "meetings" && <MeetingsView />}
        {activeTab === "notices" && <CommunityNoticesView />}
        {activeTab === "documents" && <DocumentsView />}
      </div>
    </PageWraper>
  );
};

export default GovernancePage;
