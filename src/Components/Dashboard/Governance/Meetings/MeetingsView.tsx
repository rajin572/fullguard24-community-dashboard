import { useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/Components/ui/button";
import ConfirmModal from "@/Components/ui/CustomUi/Modal/ConfirmModal";
import ReusablePagination from "@/Components/ui/CustomUi/ReusablePagination";
import ReuseSearchInput from "@/Components/ui/CustomUi/ReuseForm/ReuseSearchInput";
import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";
import { apiErrorMessage } from "@/Components/Dashboard/Households/residentDisplay";
import { IMeeting } from "@/types";
import { useDeleteMeetingMutation, useGetMeetingsQuery } from "@/redux/features/governance/governanceApi";
import useUserData from "@/hooks/useUserData";
import { MAX_PAGE_LIMIT } from "@/utils/authSession";
import tryCatchWrapper from "@/utils/tryCatchWrapper";
import GovernanceSectionCard from "../shared/GovernanceSectionCard";
import { INDIGO_BUTTON_CLASS } from "../shared/governanceStyles";
import MeetingCard from "./MeetingCard";
import MeetingDetailModal from "./MeetingDetailModal";
import ScheduleMeetingModal from "./ScheduleMeetingModal";
import { useCanManage } from "@/hooks/usePermissions";

const emptyClassName = "py-10 text-center text-sm text-secondbase-color";

const MeetingsView: React.FC = () => {
  const canManage = useCanManage();
  const communityId = useUserData()?.communityId ?? null;
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [viewingId, setViewingId] = useState<number | null>(null);
  const [deleting, setDeleting] = useState<IMeeting | null>(null);

  // GET /v1/meetings?page=&per_page=&search=
  const { data, isLoading, isFetching, isError, error } = useGetMeetingsQuery(
    { page, per_page: MAX_PAGE_LIMIT, search: search.trim() || undefined },
    { skip: communityId == null, refetchOnMountOrArgChange: true }
  );
  const [deleteMeeting, { isLoading: isDeleting }] = useDeleteMeetingMutation();

  const meetings = data?.data?.data ?? [];
  const total = data?.data?.total ?? 0;
  const perPage = data?.data?.per_page ?? MAX_PAGE_LIMIT;
  const lastPage = data?.data?.last_page ?? 1;

  const openSchedule = () => {
    setEditingId(null);
    setIsFormOpen(true);
  };

  const openEdit = (meeting: IMeeting) => {
    setEditingId(meeting.id);
    setIsFormOpen(true);
  };

  // DELETE /v1/meetings/:id
  const handleDelete = async (meeting: IMeeting) => {
    const res = await tryCatchWrapper(
      deleteMeeting,
      { params: { id: meeting.id } },
      { toastLoadingMessage: "Deleting meeting..." }
    );
    if (res?.success) {
      setDeleting(null);
      if (meetings.length === 1 && page > 1) setPage(page - 1);
    }
  };

  const renderMeetings = () => {
    if (communityId == null) {
      return <div className={emptyClassName}>This account isn't linked to a community yet, so meetings can't be loaded.</div>;
    }
    if (isLoading) {
      return (
        <div className="flex justify-center py-20">
          <SpinLoader />
        </div>
      );
    }
    if (isError) {
      return (
        <div className="py-10 text-center text-sm text-red-300">
          {apiErrorMessage(error, "Couldn't load meetings.")}
        </div>
      );
    }
    if (meetings.length === 0) {
      return (
        <div className={emptyClassName}>
          {search.trim() ? "No meetings match your search." : "No meetings scheduled yet."}
        </div>
      );
    }
    return (
      <div className={`grid grid-cols-1 gap-5 transition-opacity lg:grid-cols-2 ${isFetching ? "opacity-60" : ""}`}>
        {meetings.map((meeting) => (
          <MeetingCard
            key={meeting.id}
            meeting={meeting}
            onViewDetails={(m) => setViewingId(m.id)}
            onEdit={openEdit}
            onDelete={setDeleting}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="space-y-5">
      <GovernanceSectionCard
        title="Community Meetings, AGMs & Minutes Documentation"
        description="Official statutory general meetings, town halls, electronic voting on motions, and AI-assisted minutes transcription."
        action={
          canManage && (
            <Button type="button" onClick={openSchedule} className={`h-9 px-4 ${INDIGO_BUTTON_CLASS}`}>
              <Plus className="size-4" />
              Schedule Meeting
            </Button>
          )
        }
      />

      <ReuseSearchInput
        className="w-full sm:max-w-80"
        placeholder="Search meetings..."
        setSearch={setSearch}
        setPage={setPage}
      />

      {renderMeetings()}

      {lastPage > 1 && (
        <ReusablePagination currentPage={page} setCurrentPage={setPage} limit={perPage} total={total} />
      )}

      <ScheduleMeetingModal
        key={editingId ?? "new"}
        open={isFormOpen}
        onOpenChange={setIsFormOpen}
        meetingId={editingId}
        onSuccess={() => {
          if (editingId == null) setPage(1);
        }}
      />

      <MeetingDetailModal meetingId={viewingId} onClose={() => setViewingId(null)} />

      <ConfirmModal<IMeeting>
        open={deleting != null}
        onCancel={() => setDeleting(null)}
        currentRecord={deleting as IMeeting}
        onConfirm={handleDelete}
        title="Delete Meeting"
        description={`Delete "${deleting?.meeting_title ?? ""}"? Residents will no longer see it. This can't be undone.`}
        confirmText="Delete"
        cancelText="Cancel"
        variant="danger"
        iconPreset="delete"
        loading={isDeleting}
      />
    </div>
  );
};

export default MeetingsView;
