import { useState } from "react";
import ConfirmModal from "@/Components/ui/CustomUi/Modal/ConfirmModal";
import ReusablePagination from "@/Components/ui/CustomUi/ReusablePagination";
import ReuseFilterSelect from "@/Components/ui/CustomUi/ReuseForm/ReuseFilterSelect";
import ReuseSearchInput from "@/Components/ui/CustomUi/ReuseForm/ReuseSearchInput";
import { ICommunityNotice } from "@/types";
import {
  useDeleteNoticeMutation,
  useGetCommunityNoticesQuery,
} from "@/redux/features/governance/governanceApi";
import useUserData from "@/hooks/useUserData";
import useCommunityPhases from "@/hooks/useCommunityPhases";
import { MAX_PAGE_LIMIT } from "@/utils/authSession";
import tryCatchWrapper from "@/utils/tryCatchWrapper";
import CommunityNoticesHeader from "./CommunityNoticesHeader";
import NoticeList from "./NoticeList";
import ComposeNoticeModal from "./ComposeNoticeModal";
import NoticeDetailsModal from "./NoticeDetailsModal";

const ALL_PHASES = "all";

const CommunityNoticesView: React.FC = () => {
  const communityId = useUserData()?.communityId ?? null;
  const { phases } = useCommunityPhases();
  const [search, setSearch] = useState("");
  const [phase, setPhase] = useState(ALL_PHASES);
  const [page, setPage] = useState(1);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [viewingId, setViewingId] = useState<number | null>(null);
  const [deleting, setDeleting] = useState<ICommunityNotice | null>(null);

  // GET /v1/notices?page=&per_page=&search=&phase=
  const { data, isLoading, isFetching, isError, error } = useGetCommunityNoticesQuery(
    {
      page,
      per_page: MAX_PAGE_LIMIT,
      search: search.trim() || undefined,
      phase: phase === ALL_PHASES ? undefined : phase,
    },
    { skip: communityId == null, refetchOnMountOrArgChange: true }
  );
  const [deleteNotice, { isLoading: isDeleting }] = useDeleteNoticeMutation();

  const notices = data?.data?.data ?? [];
  const total = data?.data?.total ?? 0;
  const perPage = data?.data?.per_page ?? MAX_PAGE_LIMIT;
  const lastPage = data?.data?.last_page ?? 1;

  const openCompose = () => {
    setEditingId(null);
    setIsFormOpen(true);
  };

  const openEdit = (notice: ICommunityNotice) => {
    setEditingId(notice.id);
    setIsFormOpen(true);
  };

  // DELETE /v1/notices/:id
  const handleDelete = async (notice: ICommunityNotice) => {
    const res = await tryCatchWrapper(
      deleteNotice,
      { params: { id: notice.id } },
      { toastLoadingMessage: "Deleting notice..." }
    );
    if (res?.success) {
      setDeleting(null);
      if (notices.length === 1 && page > 1) setPage(page - 1);
    }
  };

  return (
    <div className="space-y-4">
      <CommunityNoticesHeader onCompose={openCompose} />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <ReuseSearchInput
          className="w-full sm:max-w-80"
          placeholder="Search notices..."
          setSearch={setSearch}
          setPage={setPage}
        />
        <div className="w-full sm:w-44">
          <ReuseFilterSelect
            value={phase}
            onChange={(value) => {
              setPhase(value);
              setPage(1);
            }}
            options={[
              { value: ALL_PHASES, label: "All Phases" },
              ...phases.map((item) => ({ value: item, label: item })),
            ]}
            placeholder="All Phases"
          />
        </div>
      </div>

      <NoticeList
        notices={notices}
        communityId={communityId}
        isLoading={isLoading}
        isFetching={isFetching}
        isError={isError}
        error={error}
        isFiltered={Boolean(search.trim()) || phase !== ALL_PHASES}
        onView={(notice) => setViewingId(notice.id)}
        onEdit={openEdit}
        onDelete={setDeleting}
      />

      {lastPage > 1 && (
        <ReusablePagination currentPage={page} setCurrentPage={setPage} limit={perPage} total={total} />
      )}

      <ComposeNoticeModal
        key={editingId ?? "new"}
        open={isFormOpen}
        onOpenChange={setIsFormOpen}
        noticeId={editingId}
        onSuccess={() => {
          if (editingId == null) setPage(1);
        }}
      />

      <NoticeDetailsModal
        open={viewingId != null}
        onOpenChange={(open) => !open && setViewingId(null)}
        noticeId={viewingId}
      />

      <ConfirmModal<ICommunityNotice>
        open={deleting != null}
        onCancel={() => setDeleting(null)}
        currentRecord={deleting as ICommunityNotice}
        onConfirm={handleDelete}
        title="Delete Notice"
        description={`Delete "${deleting?.notice_title ?? ""}"? Residents will no longer see it. This can't be undone.`}
        confirmText="Delete"
        cancelText="Cancel"
        variant="danger"
        iconPreset="delete"
        loading={isDeleting}
      />
    </div>
  );
};

export default CommunityNoticesView;
