import { useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/Components/ui/button";
import ReusablePagination from "@/Components/ui/CustomUi/ReusablePagination";
import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";
import { apiErrorMessage } from "@/Components/Dashboard/Households/residentDisplay";
import { useGetElectionsQuery } from "@/redux/features/governance/governanceApi";
import useUserData from "@/hooks/useUserData";
import { MAX_PAGE_LIMIT } from "@/utils/authSession";
import GovernanceSectionCard from "../shared/GovernanceSectionCard";
import { INDIGO_BUTTON_CLASS } from "../shared/governanceStyles";
import CreateElectionModal from "./CreateElectionModal";
import ElectionCard from "./ElectionCard";
import ElectionDetailView from "./ElectionDetailView";
import { useCanManage } from "@/hooks/usePermissions";

const emptyClassName = "py-10 text-center text-sm text-secondbase-color";

const ElectionsView: React.FC = () => {
  const canManage = useCanManage();
  const communityId = useUserData()?.communityId ?? null;
  const [page, setPage] = useState(1);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [selectedId, setSelectedId] = useState<number | null>(null);

  // GET /v1/community/elections?page=&per_page=
  const { data, isLoading, isFetching, isError, error } = useGetElectionsQuery(
    { page, per_page: MAX_PAGE_LIMIT },
    { skip: communityId == null || selectedId != null, refetchOnMountOrArgChange: true }
  );

  if (selectedId != null) {
    return <ElectionDetailView electionId={selectedId} onBack={() => setSelectedId(null)} />;
  }

  const elections = data?.data?.data ?? [];
  const total = data?.data?.total ?? 0;
  const lastPage = data?.data?.last_page ?? 1;

  const renderElections = () => {
    if (communityId == null) {
      return <div className={emptyClassName}>This account isn't linked to a community yet, so elections can't be loaded.</div>;
    }
    if (isLoading) {
      return (
        <div className="flex justify-center py-20">
          <SpinLoader />
        </div>
      );
    }
    if (isError) {
      return <div className="py-10 text-center text-sm text-red-300">{apiErrorMessage(error, "Couldn't load elections.")}</div>;
    }
    if (elections.length === 0) {
      return <div className={emptyClassName}>No elections yet. Create one to open nominations.</div>;
    }
    return (
      <div className={`grid grid-cols-1 gap-5 transition-opacity lg:grid-cols-2 ${isFetching ? "opacity-60" : ""}`}>
        {elections.map((election) => (
          <ElectionCard key={election.id} election={election} onOpen={(e) => setSelectedId(e.id)} />
        ))}
      </div>
    );
  };

  return (
    <div className="space-y-5">
      <GovernanceSectionCard
        title="Community Elections & Results"
        description="Create elections with multiple positions, review nominations, open voting and publish certified results."
        action={
          canManage && (
            <Button type="button" onClick={() => setIsCreateOpen(true)} className={`h-9 px-4 ${INDIGO_BUTTON_CLASS}`}>
              <Plus className="size-4" />
              Create Election
            </Button>
          )
        }
      />

      {renderElections()}

      {lastPage > 1 && (
        <ReusablePagination currentPage={page} setCurrentPage={setPage} limit={MAX_PAGE_LIMIT} total={total} />
      )}

      <CreateElectionModal open={isCreateOpen} onOpenChange={setIsCreateOpen} onSuccess={() => setPage(1)} />
    </div>
  );
};

export default ElectionsView;
