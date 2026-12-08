import { Pencil, Trash2 } from "lucide-react";
import { ICommunityNotice } from "@/types";
import { formatNoticeDate, formatNoticeTimeRange } from "./noticeConstants";
import NoticeImportantTag from "./NoticeImportantTag";
import { useCanManage } from "@/hooks/usePermissions";

const iconButtonClassName =
  "grid size-7 shrink-0 cursor-pointer place-items-center rounded-md text-slate-400 transition-colors hover:bg-white/5";

interface NoticeCardProps {
  notice: ICommunityNotice;
  onView: (notice: ICommunityNotice) => void;
  onEdit: (notice: ICommunityNotice) => void;
  onDelete: (notice: ICommunityNotice) => void;
}

const NoticeCard: React.FC<NoticeCardProps> = ({ notice, onView, onEdit, onDelete }) => {
  const canManage = useCanManage();

  return (
    <article className="rounded-2xl border border-white/10 bg-[#0c1322] px-5 py-4 shadow-sm">
      <header className="flex flex-col gap-2 border-b border-white/10 pb-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 flex-wrap items-center gap-2">
          {notice.is_important && <NoticeImportantTag />}
          <span className="text-xs text-slate-400">• {notice.notice_type}</span>
          <h3 className="ml-1 text-sm font-semibold tracking-tight text-white">{notice.notice_title}</h3>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <time className="text-xs text-slate-300">{formatNoticeDate(notice.created_at)}</time>
          <div className="-mr-1.5 flex items-center">
            {canManage && (
              <button
                type="button"
                aria-label="Edit notice"
                onClick={() => onEdit(notice)}
                className={`${iconButtonClassName} hover:text-white`}
              >
                <Pencil className="size-3.5" />
              </button>
            )}
            {canManage && (
              <button
                type="button"
                aria-label="Delete notice"
                onClick={() => onDelete(notice)}
                className={`${iconButtonClassName} hover:text-red-400`}
              >
                <Trash2 className="size-3.5" />
              </button>
            )}
          </div>
        </div>
      </header>

      <p className="line-clamp-3 py-3 text-xs leading-relaxed text-slate-200">{notice.description}</p>

      <footer className="flex flex-col gap-2 border-t border-white/10 pt-3 text-xs sm:flex-row sm:items-center sm:justify-between">
        <p className="flex flex-wrap items-center gap-x-1.5 text-slate-400">
          <span>Affected:</span>
          <span className="font-semibold text-white">
            {formatNoticeDate(notice.affected_date)} ·{" "}
            {formatNoticeTimeRange(notice.affected_start_time, notice.affected_end_time)}
          </span>
          <span>• Location:</span>
          <span className="font-semibold text-white">{notice.location}</span>
          <span>• Target:</span>
          <span className="text-blue-400">{notice.target_phases.join(", ")}</span>
        </p>
        <button
          type="button"
          onClick={() => onView(notice)}
          className="shrink-0 cursor-pointer self-start font-medium text-blue-400 transition-colors hover:text-blue-300 sm:self-auto"
        >
          View Details
        </button>
      </footer>
    </article>
  );
};

export default NoticeCard;
