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
import ReusablePagination from "@/Components/ui/CustomUi/ReusablePagination";
import { Skeleton } from "@/Components/ui/skeleton";
import { apiErrorMessage } from "@/Components/Dashboard/Households/residentDisplay";
import { IVendor, IWorkOrder, WorkOrderStatus } from "@/types";
import {
  useGetVendorsQuery,
  useGetWorkOrdersQuery,
  useToggleVendorStatusMutation,
} from "@/redux/features/maintenance/maintenanceApi";
import useUserData from "@/hooks/useUserData";
import useDebouncedValue from "@/hooks/useDebouncedValue";
import { MAX_PAGE_LIMIT } from "@/utils/authSession";
import tryCatchWrapper from "@/utils/tryCatchWrapper";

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
    return "work-orders";
  };

  const [activeTab, setActiveTab] = useState<MaintenanceHeaderTab>(getTabFromUrl());

  useEffect(() => {
    setActiveTab(getTabFromUrl());
  }, [location.pathname, initialTab]);

  const communityId = useUserData()?.communityId ?? null;

  // Tab 1 filters & state
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [selectedStatus, setSelectedStatus] = useState("ALL");
  const [currentPage, setCurrentPage] = useState(1);
  const debouncedSearch = useDebouncedValue(searchTerm.trim());

  // Modals & Sheets
  const [isCreateWorkOrderOpen, setIsCreateWorkOrderOpen] = useState(false);
  const [isAddVendorOpen, setIsAddVendorOpen] = useState(false);
  const [selectedWorkOrder, setSelectedWorkOrder] = useState<IWorkOrder | null>(null);
  const [isDetailSheetOpen, setIsDetailSheetOpen] = useState(false);

  const {
    data: workOrdersData,
    isLoading: isWorkOrdersLoading,
    isFetching: isWorkOrdersFetching,
    isError: isWorkOrdersError,
    error: workOrdersError,
  } = useGetWorkOrdersQuery(
    {
      page: currentPage,
      per_page: MAX_PAGE_LIMIT,
      search: debouncedSearch || undefined,
      category: selectedCategory !== "ALL" ? selectedCategory : undefined,
      status: selectedStatus !== "ALL" ? (selectedStatus as WorkOrderStatus) : undefined,
    },
    { skip: communityId == null, refetchOnMountOrArgChange: true }
  );

  const workOrders = workOrdersData?.data?.data ?? [];
  const totalWorkOrders = workOrdersData?.data?.total ?? 0;
  const workOrdersPerPage = workOrdersData?.data?.per_page ?? MAX_PAGE_LIMIT;

  const workOrdersErrorMessage =
    communityId == null
      ? "This account isn't linked to a community yet, so work orders can't be loaded."
      : isWorkOrdersError
        ? apiErrorMessage(workOrdersError, "Couldn't load work orders.")
        : null;

  const handleSearchChange = (value: string) => {
    setSearchTerm(value);
    setCurrentPage(1);
  };
  const handleCategoryChange = (value: string) => {
    setSelectedCategory(value);
    setCurrentPage(1);
  };
  const handleStatusChange = (value: string) => {
    setSelectedStatus(value);
    setCurrentPage(1);
  };

  const renderWorkOrders = () => {
    if (workOrdersErrorMessage) {
      return (
        <div className="rounded-2xl border border-red-500/30 bg-red-500/5 p-6 text-center text-sm text-red-300">
          {workOrdersErrorMessage}
        </div>
      );
    }
    if (isWorkOrdersLoading) return <Skeleton className="h-[420px] rounded-2xl bg-white/5" />;
    return (
      <div className={isWorkOrdersFetching ? "opacity-60 transition-opacity" : "transition-opacity"}>
        <WorkOrdersTable
          data={workOrders}
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          limit={workOrdersPerPage}
          total={totalWorkOrders}
          onSelectWorkOrder={handleOpenDetail}
        />
      </div>
    );
  };

  // Tab 2: vendors. status=all so deactivated vendors stay listed and can be re-activated.
  const [vendorPage, setVendorPage] = useState(1);
  const [togglingVendorId, setTogglingVendorId] = useState<number | null>(null);

  const {
    data: vendorsData,
    isLoading: isVendorsLoading,
    isFetching: isVendorsFetching,
    isError: isVendorsError,
    error: vendorsError,
  } = useGetVendorsQuery(
    { page: vendorPage, per_page: MAX_PAGE_LIMIT, status: "all" },
    { skip: communityId == null, refetchOnMountOrArgChange: true }
  );
  const [toggleVendorStatus] = useToggleVendorStatusMutation();

  const vendors = vendorsData?.data?.data ?? [];
  const totalVendors = vendorsData?.data?.total ?? 0;
  const vendorsPerPage = vendorsData?.data?.per_page ?? MAX_PAGE_LIMIT;
  const vendorsLastPage = vendorsData?.data?.last_page ?? 1;

  const vendorsErrorMessage =
    communityId == null
      ? "This account isn't linked to a community yet, so vendors can't be loaded."
      : isVendorsError
        ? apiErrorMessage(vendorsError, "Couldn't load vendors.")
        : null;

  const handleToggleVendorStatus = async (vendor: IVendor) => {
    setTogglingVendorId(vendor.id);
    await tryCatchWrapper(
      toggleVendorStatus,
      { params: { id: vendor.id } },
      { toastLoadingMessage: "Updating vendor status..." }
    );
    setTogglingVendorId(null);
  };

  function handleOpenDetail(workOrder: IWorkOrder) {
    setSelectedWorkOrder(workOrder);
    setIsDetailSheetOpen(true);
  }

  return (
    <PageWraper>
      <div className="space-y-6">
        {/* Module Header with Tabs */}
        <MaintenanceHeader
          activeTab={activeTab}
          onTabChange={setActiveTab}
          workOrdersCount={workOrdersData?.data?.total}
          vendorsCount={vendorsData?.data?.total}
        />

        {/* Tab 1: Work Order Requests */}
        {activeTab === "work-orders" && (
          <div className="space-y-4">
            <WorkOrderFilters
              searchTerm={searchTerm}
              onSearchChange={handleSearchChange}
              selectedCategory={selectedCategory}
              onCategoryChange={handleCategoryChange}
              selectedStatus={selectedStatus}
              onStatusChange={handleStatusChange}
              onCreateWorkOrder={() => setIsCreateWorkOrderOpen(true)}
            />

            {renderWorkOrders()}
          </div>
        )}

        {/* Tab 2: Contractor Vendors */}
        {activeTab === "vendors" && (
          <div className="space-y-4">
            <ContractorVendorsView
              vendors={vendors}
              isLoading={isVendorsLoading}
              isFetching={isVendorsFetching}
              errorMessage={vendorsErrorMessage}
              togglingId={togglingVendorId}
              onAddVendor={() => setIsAddVendorOpen(true)}
              onToggleStatus={handleToggleVendorStatus}
            />

            {vendorsLastPage > 1 && (
              <ReusablePagination
                currentPage={vendorPage}
                setCurrentPage={setVendorPage}
                limit={vendorsPerPage}
                total={totalVendors}
              />
            )}
          </div>
        )}
      </div>

      {/* Create Work Order Modal */}
      <CreateWorkOrderModal
        open={isCreateWorkOrderOpen}
        onOpenChange={setIsCreateWorkOrderOpen}
        onSuccess={() => setCurrentPage(1)}
      />

      {/* Work Order Detail Slide-over Sheet */}
      <WorkOrderDetailSheet
        open={isDetailSheetOpen}
        onOpenChange={setIsDetailSheetOpen}
        workOrder={selectedWorkOrder}
      />

      {/* Add Contractor Vendor Modal */}
      <AddContractorModal
        open={isAddVendorOpen}
        onOpenChange={setIsAddVendorOpen}
        onSuccess={() => setVendorPage(1)}
      />
    </PageWraper>
  );
};

export default MaintenancePage;

