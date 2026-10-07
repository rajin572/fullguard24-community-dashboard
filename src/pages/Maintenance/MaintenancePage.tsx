import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import PageWraper from "@/Components/ui/CustomUi/PageWraper";
import MaintenanceHeader, { MaintenanceHeaderTab } from "@/Components/Dashboard/Maintenance/MaintenanceHeader";
import WorkOrderFilters from "@/Components/Dashboard/Maintenance/WorkOrderFilters";
import WorkOrdersTable from "@/Components/Dashboard/Maintenance/WorkOrdersTable";
import CreateWorkOrderModal from "@/Components/Dashboard/Maintenance/CreateWorkOrderModal";
import WorkOrderDetailSheet from "@/Components/Dashboard/Maintenance/WorkOrderDetailSheet";
import ContractorVendorsView from "@/Components/Dashboard/Maintenance/ContractorVendorsView";
import AddContractorModal from "@/Components/Dashboard/Maintenance/AddContractorModal";
import SlaPerformanceView from "@/Components/Dashboard/Maintenance/SlaPerformanceView";
import {
  DUMMY_WORK_ORDERS,
  DUMMY_CONTRACTOR_VENDORS,
  DUMMY_SLA_PERFORMANCE,
} from "@/Components/Dashboard/Maintenance/maintenanceDummyData";
import { IWorkOrderItem } from "@/types";
// import {
//   useGetWorkOrdersQuery,
//   useGetContractorVendorsQuery,
//   useGetSlaPerformanceQuery,
// } from "@/redux/features/maintenance/maintenanceApi";

interface MaintenancePageProps {
  initialTab?: MaintenanceHeaderTab;
}

const MaintenancePage = ({ initialTab }: MaintenancePageProps) => {
  const location = useLocation();

  // Determine active tab from prop or URL
  const getTabFromUrl = (): MaintenanceHeaderTab => {
    if (initialTab) return initialTab;
    const path = location.pathname;
    if (path.includes("/contractor-vendors")) return "vendors";
    if (path.includes("/sla-performance")) return "sla";
    return "work-orders";
  };

  const [activeTab, setActiveTab] = useState<MaintenanceHeaderTab>(getTabFromUrl());

  useEffect(() => {
    setActiveTab(getTabFromUrl());
  }, [location.pathname, initialTab]);

  // Tab 1 filters & state
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [selectedStatus, setSelectedStatus] = useState("ALL");
  const [currentPage, setCurrentPage] = useState(1);

  // Modals & Sheets
  const [isCreateWorkOrderOpen, setIsCreateWorkOrderOpen] = useState(false);
  const [isAddVendorOpen, setIsAddVendorOpen] = useState(false);
  const [selectedWorkOrder, setSelectedWorkOrder] = useState<IWorkOrderItem | null>(null);
  const [isDetailSheetOpen, setIsDetailSheetOpen] = useState(false);

  // TODO: wire to useGetWorkOrdersQuery once the endpoint exists.
  // const { data: workOrdersData, isFetching: isWorkOrdersFetching } = useGetWorkOrdersQuery(
  //   {
  //     page: currentPage,
  //     limit: 10,
  //     searchTerm: searchTerm.length > 0 ? searchTerm : undefined,
  //     category: selectedCategory !== "ALL" ? selectedCategory : undefined,
  //     status: selectedStatus !== "ALL" ? selectedStatus : undefined,
  //   },
  //   { refetchOnMountOrArgChange: true }
  // );
  // const workOrders = workOrdersData?.data?.data ?? DUMMY_WORK_ORDERS;
  // const totalWorkOrders = workOrdersData?.data?.meta?.total ?? DUMMY_WORK_ORDERS.length;

  const workOrders = DUMMY_WORK_ORDERS;
  const totalWorkOrders = DUMMY_WORK_ORDERS.length;

  // Filter dummy data locally
  const filteredWorkOrders = workOrders.filter((item) => {
    const matchesSearch =
      searchTerm.length === 0 ||
      item.ticketId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.issueTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.assignedContractor.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === "ALL" || item.category === selectedCategory;

    const matchesStatus =
      selectedStatus === "ALL" || item.status === selectedStatus;

    return matchesSearch && matchesCategory && matchesStatus;
  });

  // TODO: wire to useGetContractorVendorsQuery once the endpoint exists.
  // const { data: vendorsData } = useGetContractorVendorsQuery();
  // const vendors = vendorsData?.data?.data ?? DUMMY_CONTRACTOR_VENDORS;
  const vendors = DUMMY_CONTRACTOR_VENDORS;

  // TODO: wire to useGetSlaPerformanceQuery once the endpoint exists.
  // const { data: slaData } = useGetSlaPerformanceQuery();
  // const slaPerformance = slaData?.data ?? DUMMY_SLA_PERFORMANCE;
  const slaPerformance = DUMMY_SLA_PERFORMANCE;

  const handleOpenDetail = (workOrder: IWorkOrderItem) => {
    setSelectedWorkOrder(workOrder);
    setIsDetailSheetOpen(true);
  };

  return (
    <PageWraper>
      <div className="space-y-6">
        {/* Module Header with Tabs */}
        <MaintenanceHeader
          activeTab={activeTab}
          onTabChange={setActiveTab}
          workOrdersCount={totalWorkOrders}
          vendorsCount={vendors.length}
        />

        {/* Tab 1: Work Order Requests */}
        {activeTab === "work-orders" && (
          <div className="space-y-4">
            <WorkOrderFilters
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
              selectedStatus={selectedStatus}
              onStatusChange={setSelectedStatus}
              onCreateWorkOrder={() => setIsCreateWorkOrderOpen(true)}
            />

            <WorkOrdersTable
              data={filteredWorkOrders}
              currentPage={currentPage}
              setCurrentPage={setCurrentPage}
              limit={10}
              total={filteredWorkOrders.length}
              onSelectWorkOrder={handleOpenDetail}
            />
          </div>
        )}

        {/* Tab 2: Contractor Vendors */}
        {activeTab === "vendors" && (
          <ContractorVendorsView
            vendors={vendors}
            onAddVendor={() => setIsAddVendorOpen(true)}
          />
        )}

        {/* Tab 3: SLA Performance */}
        {activeTab === "sla" && (
          <SlaPerformanceView slaData={slaPerformance} />
        )}
      </div>

      {/* Create Work Order Modal */}
      <CreateWorkOrderModal
        open={isCreateWorkOrderOpen}
        onOpenChange={setIsCreateWorkOrderOpen}
      />

      {/* Work Order Detail Slide-over Sheet */}
      <WorkOrderDetailSheet
        open={isDetailSheetOpen}
        onOpenChange={setIsDetailSheetOpen}
        workOrder={selectedWorkOrder}
        onAssignClick={() => {
          setIsDetailSheetOpen(false);
          setActiveTab("vendors");
        }}
      />

      {/* Add Contractor Vendor Modal */}
      <AddContractorModal
        open={isAddVendorOpen}
        onOpenChange={setIsAddVendorOpen}
      />
    </PageWraper>
  );
};

export default MaintenancePage;

