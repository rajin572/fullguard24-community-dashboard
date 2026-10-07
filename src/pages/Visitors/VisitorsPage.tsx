import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import PageWraper from "@/Components/ui/CustomUi/PageWraper";
import VisitorHeader, { VisitorHeaderTab } from "@/Components/Dashboard/Visitors/VisitorHeader";
import VisitorActivityFilters from "@/Components/Dashboard/Visitors/VisitorActivityFilters";
import VisitorActivityTable from "@/Components/Dashboard/Visitors/VisitorActivityTable";
import VisitorExceptionsView from "@/Components/Dashboard/Visitors/VisitorExceptionsView";
import ResolveExceptionModal from "@/Components/Dashboard/Visitors/ResolveExceptionModal";
import WatchlistView from "@/Components/Dashboard/Visitors/WatchlistView";
import AddWatchlistModal from "@/Components/Dashboard/Visitors/AddWatchlistModal";
import {
  DUMMY_VISITOR_ACTIVITY,
  DUMMY_VISITOR_EXCEPTIONS,
  DUMMY_WATCHLIST,
} from "@/Components/Dashboard/Visitors/visitorDummyData";
import { IVisitorExceptionItem } from "@/types";
// import {
//   useGetVisitorActivityQuery,
//   useGetVisitorExceptionsQuery,
//   useGetWatchlistQuery,
// } from "@/redux/features/visitor/visitorApi";

interface VisitorsPageProps {
  initialTab?: VisitorHeaderTab;
}

const VisitorsPage = ({ initialTab }: VisitorsPageProps) => {
  const location = useLocation();
  const navigate = useNavigate();

  // Determine active tab from prop or URL
  const getTabFromUrl = (): VisitorHeaderTab => {
    if (initialTab) return initialTab;
    const path = location.pathname;
    if (path.includes("/exceptions")) return "exceptions";
    if (path.includes("/watchlist")) return "watchlist";
    return "activity";
  };

  const [activeTab, setActiveTab] = useState<VisitorHeaderTab>(getTabFromUrl());

  useEffect(() => {
    setActiveTab(getTabFromUrl());
  }, [location.pathname, initialTab]);

  // Tab 1 filters & state
  const [searchActivity, setSearchActivity] = useState("");
  const [activityType, setActivityType] = useState("ALL");
  const [activityStatus, setActivityStatus] = useState("ALL");
  const [activityPage, setActivityPage] = useState(1);

  // Tab 2 exceptions state & modal
  const [selectedException, setSelectedException] = useState<IVisitorExceptionItem | null>(null);
  const [isResolveModalOpen, setIsResolveModalOpen] = useState(false);
  const [exceptionPage, setExceptionPage] = useState(1);

  // Tab 3 watchlist state & modal
  const [isAddWatchlistOpen, setIsAddWatchlistOpen] = useState(false);

  // TODO: wire to useGetVisitorActivityQuery once the endpoint exists.
  // const { data: activityData, isFetching: isActivityFetching } = useGetVisitorActivityQuery(
  //   { page: activityPage, limit: 10, searchTerm: searchActivity, type: activityType !== "ALL" ? activityType : undefined, status: activityStatus !== "ALL" ? activityStatus : undefined },
  //   { refetchOnMountOrArgChange: true }
  // );
  // const visitorActivity = activityData?.data?.data ?? DUMMY_VISITOR_ACTIVITY;

  // TODO: wire to useGetVisitorExceptionsQuery once the endpoint exists.
  // const { data: exceptionsData, isFetching: isExceptionsFetching } = useGetVisitorExceptionsQuery(
  //   { page: exceptionPage, limit: 10 },
  //   { refetchOnMountOrArgChange: true }
  // );
  // const visitorExceptions = exceptionsData?.data?.data ?? DUMMY_VISITOR_EXCEPTIONS;

  // TODO: wire to useGetWatchlistQuery once the endpoint exists.
  // const { data: watchlistData, isFetching: isWatchlistFetching } = useGetWatchlistQuery(
  //   undefined,
  //   { refetchOnMountOrArgChange: true }
  // );
  // const watchlist = watchlistData?.data?.data ?? DUMMY_WATCHLIST;

  const visitorActivity = DUMMY_VISITOR_ACTIVITY;
  const visitorExceptions = DUMMY_VISITOR_EXCEPTIONS;
  const watchlist = DUMMY_WATCHLIST;

  const handleTabChange = (tab: VisitorHeaderTab) => {
    setActiveTab(tab);
    if (tab === "activity") {
      navigate("/admin/visitors");
    } else if (tab === "exceptions") {
      navigate("/admin/visitors/exceptions");
    } else if (tab === "watchlist") {
      navigate("/admin/visitors/watchlist");
    }
  };

  const handleReviewException = (item: IVisitorExceptionItem) => {
    setSelectedException(item);
    setIsResolveModalOpen(true);
  };

  return (
    <PageWraper className="space-y-6">
      {/* 1. Header with Title & Top Module Tabs */}
      <VisitorHeader
        activeTab={activeTab}
        onTabChange={handleTabChange}
        activityCount={visitorActivity.length}
        exceptionCount={1}
        watchlistCount={watchlist.length}
      />

      {/* 2. Tab Contents */}
      {activeTab === "activity" && (
        <div className="space-y-6">
          <VisitorActivityFilters
            searchTerm={searchActivity}
            onSearchChange={setSearchActivity}
            selectedType={activityType}
            onTypeChange={setActivityType}
            selectedStatus={activityStatus}
            onStatusChange={setActivityStatus}
          />

          <VisitorActivityTable
            data={visitorActivity}
            currentPage={activityPage}
            setCurrentPage={setActivityPage}
            limit={10}
            total={visitorActivity.length}
          />
        </div>
      )}

      {activeTab === "exceptions" && (
        <VisitorExceptionsView
          data={visitorExceptions}
          onReviewAndDecide={handleReviewException}
          currentPage={exceptionPage}
          setCurrentPage={setExceptionPage}
          limit={10}
          total={visitorExceptions.length}
        />
      )}

      {activeTab === "watchlist" && (
        <WatchlistView
          data={watchlist}
          onAddFlag={() => setIsAddWatchlistOpen(true)}
        />
      )}

      {/* 3. Modals */}
      <ResolveExceptionModal
        open={isResolveModalOpen}
        onOpenChange={setIsResolveModalOpen}
        item={selectedException}
      />

      <AddWatchlistModal
        open={isAddWatchlistOpen}
        onOpenChange={setIsAddWatchlistOpen}
      />
    </PageWraper>
  );
};

export default VisitorsPage;

