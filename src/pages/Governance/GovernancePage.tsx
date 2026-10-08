import { useLocation } from "react-router-dom";
import PageWraper from "@/Components/ui/CustomUi/PageWraper";
import GovernanceHeader, {
  GovernanceTabKey,
} from "@/Components/Dashboard/Governance/GovernanceHeader";
import ElectionsView from "@/Components/Dashboard/Governance/Elections/ElectionsView";
import MeetingsView from "@/Components/Dashboard/Governance/Meetings/MeetingsView";
import CommunityNoticesView from "@/Components/Dashboard/Governance/CommunityNotices/CommunityNoticesView";
import DocumentsView from "@/Components/Dashboard/Governance/Documents/DocumentsView";
import { DUMMY_MEETINGS } from "@/Components/Dashboard/Governance/Meetings/meetingDummyData";
import { DUMMY_GOVERNANCE_DOCUMENTS } from "@/Components/Dashboard/Governance/Documents/documentDummyData";
// import { useGetGovernanceSummaryQuery } from "@/redux/features/governance/governanceApi";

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

  // TODO: wire to useGetGovernanceSummaryQuery once the endpoint exists.
  // const { data: summaryData } = useGetGovernanceSummaryQuery();
  // const meetingsCount = summaryData?.data?.meetingsCount ?? 0;
  // const noticesCount = summaryData?.data?.noticesCount ?? 0;
  // const documentsCount = summaryData?.data?.documentsCount ?? 0;
  const meetingsCount = DUMMY_MEETINGS.length;
  const noticesCount = 3;
  const documentsCount = DUMMY_GOVERNANCE_DOCUMENTS.length;

  return (
    <PageWraper>
      <div className="space-y-5">
        <GovernanceHeader
          activeTab={activeTab}
          counts={{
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
