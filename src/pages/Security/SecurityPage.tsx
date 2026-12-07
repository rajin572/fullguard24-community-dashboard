import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import PageWraper from "@/Components/ui/CustomUi/PageWraper";
import SecurityHeader, { SecurityHeaderTab } from "@/Components/Dashboard/Security/SecurityHeader";
import IncidentsFilters from "@/Components/Dashboard/Security/IncidentsFilters";
import IncidentsTable from "@/Components/Dashboard/Security/IncidentsTable";
import IncidentDetailModal from "@/Components/Dashboard/Security/IncidentDetailModal";
import ResidentSosAlertsView from "@/Components/Dashboard/Security/ResidentSosAlertsView";
import SecurityOverviewView from "@/Components/Dashboard/Security/SecurityOverviewView";
import {
  DUMMY_INCIDENTS,
  DUMMY_ACTIVE_SOS_ALERT,
  DUMMY_SECURITY_OVERVIEW,
  DUMMY_GUARD_ROSTER,
} from "@/Components/Dashboard/Security/securityDummyData";
import { IIncidentItem } from "@/types";
// import {
//   useGetIncidentsQuery,
//   useGetSosAlertsQuery,
//   useGetSecurityOverviewQuery,
// } from "@/redux/features/security/securityApi";

interface SecurityPageProps {
  initialTab?: SecurityHeaderTab;
}

const SecurityPage = ({ initialTab }: SecurityPageProps) => {
  const location = useLocation();

  // Determine active tab from prop or URL
  const getTabFromUrl = (): SecurityHeaderTab => {
    if (initialTab) return initialTab;
    const path = location.pathname;
    if (path.includes("/sos")) return "sos";
    if (path.includes("/overview")) return "overview";
    return "incidents";
  };

  const [activeTab, setActiveTab] = useState<SecurityHeaderTab>(getTabFromUrl());

  useEffect(() => {
    setActiveTab(getTabFromUrl());
  }, [location.pathname, initialTab]);

  // Tab 1 filters & state
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [selectedStatus, setSelectedStatus] = useState("ALL");
  const [currentPage, setCurrentPage] = useState(1);

  // Detail Modal state
  const [selectedIncident, setSelectedIncident] = useState<IIncidentItem | null>(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);

  // TODO: wire to useGetIncidentsQuery once the endpoint exists.
  // const { data: incidentsData, isFetching: isIncidentsFetching } = useGetIncidentsQuery(
  //   {
  //     page: currentPage,
  //     limit: 10,
  //     searchTerm: searchTerm.length > 0 ? searchTerm : undefined,
  //     category: selectedCategory !== "ALL" ? selectedCategory : undefined,
  //     status: selectedStatus !== "ALL" ? selectedStatus : undefined,
  //   },
  //   { refetchOnMountOrArgChange: true }
  // );
  // const incidents = incidentsData?.data?.data ?? DUMMY_INCIDENTS;
  // const totalIncidents = incidentsData?.data?.meta?.total ?? DUMMY_INCIDENTS.length;

  const [incidents, setIncidents] = useState<IIncidentItem[]>(DUMMY_INCIDENTS);
  const totalIncidents = incidents.length;

  // Filter dummy data locally if search or filter changed
  const filteredIncidents = incidents.filter((item) => {
    const matchesSearch =
      searchTerm.length === 0 ||
      item.incidentId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (item.reporter && item.reporter.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesCategory =
      selectedCategory === "ALL" || item.category === selectedCategory;

    const matchesStatus =
      selectedStatus === "ALL" || item.status === selectedStatus;

    return matchesSearch && matchesCategory && matchesStatus;
  });

  const handleOpenDetail = (incident: IIncidentItem) => {
    setSelectedIncident(incident);
    setIsDetailModalOpen(true);
  };

  const handleIncidentUpdated = (updated: IIncidentItem) => {
    setIncidents((prev) => prev.map((item) => (item._id === updated._id ? updated : item)));
    setSelectedIncident(updated);
  };

  return (
    <PageWraper>
      <div className="space-y-6">
        {/* Module Header with Tabs */}
        <SecurityHeader
          activeTab={activeTab}
          onTabChange={setActiveTab}
          incidentsCount={totalIncidents}
        />

        {/* Tab 1: Incidents */}
        {activeTab === "incidents" && (
          <div className="space-y-4">
            <IncidentsFilters
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
              selectedStatus={selectedStatus}
              onStatusChange={setSelectedStatus}
            />

            <IncidentsTable
              data={filteredIncidents}
              currentPage={currentPage}
              setCurrentPage={setCurrentPage}
              limit={10}
              total={filteredIncidents.length}
              onSelectIncident={handleOpenDetail}
            />
          </div>
        )}

        {/* Tab 2: Resident SOS Alerts */}
        {activeTab === "sos" && (
          <ResidentSosAlertsView initialAlert={DUMMY_ACTIVE_SOS_ALERT} />
        )}

        {/* Tab 3: Security Overview */}
        {activeTab === "overview" && (
          <SecurityOverviewView overviewData={DUMMY_SECURITY_OVERVIEW} />
        )}
      </div>

      {/* Incident Detail Modal */}
      <IncidentDetailModal
        open={isDetailModalOpen}
        onOpenChange={setIsDetailModalOpen}
        incident={selectedIncident}
        officers={DUMMY_GUARD_ROSTER}
        onStatusUpdated={handleIncidentUpdated}
      />
    </PageWraper>
  );
};

export default SecurityPage;

