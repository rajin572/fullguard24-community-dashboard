import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";
import { apiErrorMessage } from "@/Components/Dashboard/Households/residentDisplay";
import { ICommunityNotice } from "@/types";
import NoticeCard from "./NoticeCard";

interface NoticeListProps {
  notices: ICommunityNotice[];
  communityId: number | null;
  isLoading: boolean;
  isFetching: boolean;
  isError: boolean;
  error?: unknown;
  isFiltered: boolean;
  onView: (notice: ICommunityNotice) => void;
  onEdit: (notice: ICommunityNotice) => void;
  onDelete: (notice: ICommunityNotice) => void;
}

const emptyClassName = "py-10 text-center text-sm text-secondbase-color";

const NoticeList: React.FC<NoticeListProps> = ({
  notices,
  communityId,
  isLoading,
  isFetching,
  isError,
  error,
  isFiltered,
  onView,
  onEdit,
  onDelete,
}) => {
  if (communityId == null) {
    return (
      <div className={emptyClassName}>
        This account isn't linked to a community yet, so notices can't be loaded.
      </div>
    );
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
        {apiErrorMessage(error, "Couldn't load notices.")}
      </div>
    );
  }

  if (notices.length === 0) {
    return (
      <div className={emptyClassName}>
        {isFiltered ? "No notices match your search or filter." : "No notices yet."}
      </div>
    );
  }

  return (
    <div className={`space-y-4 transition-opacity ${isFetching ? "opacity-60" : ""}`}>
      {notices.map((notice) => (
        <NoticeCard key={notice.id} notice={notice} onView={onView} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </div>
  );
};

export default NoticeList;
