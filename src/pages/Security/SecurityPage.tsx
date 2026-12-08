import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import PageWraper from "@/Components/ui/CustomUi/PageWraper";
import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";
import SecurityHeader, { SecurityHeaderTab } from "@/Components/Dashboard/Security/SecurityHeader";
import IncidentsFilters from "@/Components/Dashboard/Security/IncidentsFilters";
import IncidentsTable from "@/Components/Dashboard/Security/IncidentsTable";
import IncidentDetailModal from "@/Components/Dashboard/Security/IncidentDetailModal";
import ResidentSosAlertsView from "@/Components/Dashboard/Security/ResidentSosAlertsView";
import SosAlertDetailModal from "@/Components/Dashboard/Security/SosAlertDetailModal";
import SecurityOverviewView from "@/Components/Dashboard/Security/SecurityOverviewView";
import { DUMMY_SECURITY_OVERVIEW } from "@/Components/Dashboard/Security/securityDummyData";
import { IncidentStatus } from "@/types";
import { useGetIncidentsQuery } from "@/redux/features/security/securityApi";
import { MAX_PAGE_LIMIT } from "@/utils/authSession";

interface SecurityPageProps {
  initialTab?: SecurityHeaderTab;
}

const tabFromPath = (path: string): SecurityHeaderTab => {
  if (path.includes("/sos")) return "sos";
  if (path.includes("/overview")) return "overview";
  return "incidents";
};

const SecurityPage = ({ initialTab }: SecurityPageProps) => {
  const location = useLocation();
  const [activeTab, setActiveTab] = useState<SecurityHeaderTab>(initialTab ?? tabFromPath(location.pathname));

  useEffect(() => {
    setActiveTab(initialTab ?? tabFromPath(location.pathname));
  }, [location.pathname, initialTab]);

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [page, setPage] = useState(1);
  const [incidentModal, setIncidentModal] = useState<{ open: boolean; id: number | null }>({ open: false, id: null });
  const [sosModal, setSosModal] = useState<{ open: boolean; id: number | null }>({ open: false, id: null });

  // GET /v1/admin/incident (also feeds the tab count)
  const { data, isFetching, isError } = useGetIncidentsQuery(
    {
      page,
      per_page: MAX_PAGE_LIMIT,
      search: search || undefined,
      status: status === "all" ? undefined : (status as IncidentStatus),
    },
    { refetchOnMountOrArgChange: true }
  );
  const counts = data?.data?.counts;
  const incidents = data?.data?.reports?.data ?? [];
  const total = data?.data?.reports?.total ?? 0;

  const renderIncidents = () => {
    if (isFetching) {
      return (
        <div className="py-20 flex justify-center">
          <SpinLoader />
        </div>
      );
    }
    if (isError) {
      return <div className="py-16 text-center text-sm text-red-300">Couldn't load incidents. Please try again.</div>;
    }
    return (
      <IncidentsTable
        data={incidents}
        currentPage={page}
        setCurrentPage={setPage}
        limit={MAX_PAGE_LIMIT}
        total={total}
        onSelectIncident={(incident) => setIncidentModal({ open: true, id: incident.id })}
      />
    );
  };

  return (
    <PageWraper>
      <div className="space-y-6">
        <SecurityHeader activeTab={activeTab} onTabChange={setActiveTab} incidentsCount={counts?.all ?? total} />

        {activeTab === "incidents" && (
          <div className="space-y-4">
            <IncidentsFilters
              setSearch={setSearch}
              setPage={setPage}
              status={status}
              onStatusChange={(value) => {
                setStatus(value);
                setPage(1);
              }}
              counts={counts}
            />
            {renderIncidents()}
          </div>
        )}

        {activeTab === "sos" && (
          <ResidentSosAlertsView onViewDetails={(alert) => setSosModal({ open: true, id: alert.id })} />
        )}

        {activeTab === "overview" && <SecurityOverviewView overviewData={DUMMY_SECURITY_OVERVIEW} />}
      </div>

      <IncidentDetailModal
        open={incidentModal.open}
        onOpenChange={(open) => setIncidentModal((current) => ({ ...current, open }))}
        incidentId={incidentModal.id}
      />

      <SosAlertDetailModal
        open={sosModal.open}
        onOpenChange={(open) => setSosModal((current) => ({ ...current, open }))}
        alertId={sosModal.id}
      />
    </PageWraper>
  );
};

export default SecurityPage;
