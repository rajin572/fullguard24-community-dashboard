import { useState } from "react";
import PageWraper from "@/Components/ui/CustomUi/PageWraper";
import { Skeleton } from "@/Components/ui/skeleton";
import VisitorHeader from "@/Components/Dashboard/Visitors/VisitorHeader";
import VisitorActivityFilters from "@/Components/Dashboard/Visitors/VisitorActivityFilters";
import VisitorActivityTable from "@/Components/Dashboard/Visitors/VisitorActivityTable";
import { apiErrorMessage } from "@/Components/Dashboard/Households/residentDisplay";
import { useGetVisitorActivityQuery } from "@/redux/features/visitor/visitorApi";
import useUserData from "@/hooks/useUserData";
import useDebouncedValue from "@/hooks/useDebouncedValue";
import { MAX_PAGE_LIMIT } from "@/utils/authSession";

const PER_PAGE = MAX_PAGE_LIMIT;
const ALL = "ALL";

const StateBox = ({ children, tone = "muted" }: { children: React.ReactNode; tone?: "muted" | "error" }) => (
  <div
    className={
      tone === "error"
        ? "rounded-2xl border border-red-500/30 bg-red-500/5 p-6 text-center text-sm text-red-300"
        : "rounded-2xl border border-white/10 bg-[#0c1322] p-6 text-center text-sm text-[#9fb3cf]"
    }
  >
    {children}
  </div>
);

const VisitorsPage = () => {
  const communityId = useUserData()?.communityId ?? null;

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState(ALL);
  const [status, setStatus] = useState(ALL);
  const [page, setPage] = useState(1);

  const debouncedSearch = useDebouncedValue(search.trim());

  const { data, isLoading, isFetching, isError, error } = useGetVisitorActivityQuery(
    {
      page,
      per_page: PER_PAGE,
      search: debouncedSearch || undefined,
      category: category !== ALL ? category : undefined,
      status: status !== ALL ? status : undefined,
    },
    { skip: communityId == null, refetchOnMountOrArgChange: true }
  );

  const visitors = data?.data?.data ?? [];
  const total = data?.data?.total ?? 0;
  const perPage = data?.data?.per_page ?? PER_PAGE;
  const hasFilters = Boolean(debouncedSearch) || category !== ALL || status !== ALL;

  // Any filter change starts again from page 1.
  const withPageReset =
    <T,>(setter: (value: T) => void) =>
    (value: T) => {
      setter(value);
      setPage(1);
    };

  const renderActivity = () => {
    if (communityId == null) {
      return <StateBox>This account isn't linked to a community yet, so visitor activity can't be loaded.</StateBox>;
    }
    if (isLoading) {
      return <Skeleton className="h-[420px] rounded-2xl bg-white/5" />;
    }
    if (isError) {
      return <StateBox tone="error">{apiErrorMessage(error, "Couldn't load visitor activity.")}</StateBox>;
    }
    if (visitors.length === 0) {
      return (
        <StateBox>
          {hasFilters ? "No visitors match these filters." : "No visitor activity yet."}
        </StateBox>
      );
    }
    return (
      <div className={isFetching ? "opacity-60 transition-opacity" : "transition-opacity"}>
        <VisitorActivityTable
          data={visitors}
          currentPage={page}
          setCurrentPage={setPage}
          limit={perPage}
          total={total}
        />
      </div>
    );
  };

  return (
    <PageWraper className="space-y-6">
      <VisitorHeader />

      <div className="space-y-6">
        <VisitorActivityFilters
          searchTerm={search}
          onSearchChange={withPageReset(setSearch)}
          selectedType={category}
          onTypeChange={withPageReset(setCategory)}
          selectedStatus={status}
          onStatusChange={withPageReset(setStatus)}
        />

        {renderActivity()}
      </div>
    </PageWraper>
  );
};

export default VisitorsPage;
