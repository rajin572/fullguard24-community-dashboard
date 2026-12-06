import { useState } from "react";
import PageWraper from "@/Components/ui/CustomUi/PageWraper";
import ReusablePagination from "@/Components/ui/CustomUi/ReusablePagination";
import { Skeleton } from "@/Components/ui/skeleton";
import ResidentsHeader from "@/Components/Dashboard/Households/ResidentsHeader";
import HouseholdInfoBanner from "@/Components/Dashboard/Households/HouseholdInfoBanner";
import HouseholdGrid from "@/Components/Dashboard/Households/HouseholdGrid";
import HouseholdProfileModal from "@/Components/Dashboard/Households/HouseholdProfileModal";
import AddResidentModal from "@/Components/Dashboard/Households/AddResidentModal";
import { apiErrorMessage } from "@/Components/Dashboard/Households/residentDisplay";
import { IResidentListItem } from "@/types";
import { useGetResidentsQuery } from "@/redux/features/resident/residentApi";
import useUserData from "@/hooks/useUserData";
import { MAX_PAGE_LIMIT } from "@/utils/authSession";

const PER_PAGE = MAX_PAGE_LIMIT;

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

const HouseholdsPage = () => {
  const user = useUserData();
  const communityId = user?.communityId ?? null;

  const [page, setPage] = useState(1);
  const [selectedResident, setSelectedResident] = useState<IResidentListItem | null>(null);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isAddResidentOpen, setIsAddResidentOpen] = useState(false);

  const { data, isLoading, isFetching, isError, error } = useGetResidentsQuery(
    { page, per_page: PER_PAGE, community_id: communityId ?? 0 },
    { skip: communityId == null, refetchOnMountOrArgChange: true }
  );

  const residents = data?.data?.data ?? [];
  const total = data?.data?.total ?? 0;
  const perPage = data?.data?.per_page ?? PER_PAGE;
  const lastPage = data?.data?.last_page ?? 1;

  const handleViewProfile = (resident: IResidentListItem) => {
    setSelectedResident(resident);
    setIsProfileOpen(true);
  };

  const renderResidents = () => {
    if (communityId == null) {
      return <StateBox>This account isn't linked to a community yet, so residents can't be loaded.</StateBox>;
    }
    if (isLoading) {
      return (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {Array.from({ length: 6 }).map((_, index) => (
            <Skeleton key={index} className="h-[230px] rounded-2xl bg-white/5" />
          ))}
        </div>
      );
    }
    if (isError) {
      return <StateBox tone="error">{apiErrorMessage(error, "Couldn't load residents.")}</StateBox>;
    }
    if (residents.length === 0) {
      return <StateBox>No residents yet. Use "+ Add Resident" to add the first one.</StateBox>;
    }
    return (
      <div className={isFetching ? "opacity-60 transition-opacity" : "transition-opacity"}>
        <HouseholdGrid households={residents} onViewProfile={handleViewProfile} />
      </div>
    );
  };

  return (
    <PageWraper className="space-y-6">
      {/* 1. Top Header with title & module tabs (Residents / Households active) */}
      <ResidentsHeader activeTab="households" />

      {/* 2. Household Profiles & Resident Directory info banner with "+ Add Resident" */}
      <HouseholdInfoBanner onAddResident={() => setIsAddResidentOpen(true)} />

      {/* 3. 3-column Grid of Resident Cards */}
      {renderResidents()}

      {lastPage > 1 && (
        <ReusablePagination
          currentPage={page}
          setCurrentPage={setPage}
          limit={perPage}
          total={total}
        />
      )}

      {/* 4. Full Profile Modal — each of the 4 tabs loads its own API */}
      <HouseholdProfileModal
        key={selectedResident?.id ?? "none"}
        open={isProfileOpen}
        onOpenChange={setIsProfileOpen}
        resident={selectedResident}
      />

      {/* 5. Add New Resident Modal */}
      <AddResidentModal
        open={isAddResidentOpen}
        onOpenChange={setIsAddResidentOpen}
        onSuccess={() => setPage(1)}
      />
    </PageWraper>
  );
};

export default HouseholdsPage;
