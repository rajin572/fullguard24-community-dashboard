import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";
import { ICommunityNotice } from "@/types";
import NoticeCard from "./NoticeCard";

interface NoticeListProps {
  notices: ICommunityNotice[];
  isFetching: boolean;
  onResendAlert: (notice: ICommunityNotice) => void;
}

const NoticeList: React.FC<NoticeListProps> = ({
  notices,
  isFetching,
  onResendAlert,
}) => {
  if (isFetching) {
    return (
      <div className="flex justify-center py-20">
        <SpinLoader />
      </div>
    );
  }

  if (notices.length === 0) {
    return (
      <div className="py-10 text-center text-sm text-secondbase-color">
        No notices found.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {notices.map((notice) => (
        <NoticeCard key={notice._id} notice={notice} onResendAlert={onResendAlert} />
      ))}
    </div>
  );
};

export default NoticeList;
