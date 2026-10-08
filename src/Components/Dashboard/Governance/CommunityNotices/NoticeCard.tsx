import dayjs from "dayjs";
import { ICommunityNotice } from "@/types";
import NoticePriorityTag from "./NoticePriorityTag";

interface NoticeCardProps {
  notice: ICommunityNotice;
  onResendAlert: (notice: ICommunityNotice) => void;
}

const NoticeCard: React.FC<NoticeCardProps> = ({ notice, onResendAlert }) => (
  <article className="rounded-2xl border border-white/10 bg-[#0c1322] px-5 py-4 shadow-sm">
    <header className="flex flex-col gap-2 border-b border-white/10 pb-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-wrap items-center gap-2">
        <NoticePriorityTag priority={notice.priority} />
        <span className="text-xs text-slate-400">• {notice.category}</span>
        <h3 className="ml-1 text-sm font-semibold tracking-tight text-white">
          {notice.headline}
        </h3>
      </div>
      <time className="shrink-0 text-xs text-slate-300">
        {dayjs(notice.date).format("MMM D, YYYY")}
      </time>
    </header>

    <p className="py-3 text-xs leading-relaxed text-slate-200">{notice.content}</p>

    <footer className="flex flex-col gap-2 border-t border-white/10 pt-3 text-xs sm:flex-row sm:items-center sm:justify-between">
      <p className="flex flex-wrap items-center gap-x-1.5 text-slate-400">
        <span>Issued by:</span>
        <span className="font-semibold text-white">{notice.issuedBy}</span>
        <span>• Target:</span>
        <span className="text-blue-400">{notice.targetDescription}</span>
      </p>

      <div className="flex shrink-0 items-center gap-4">
        <span className="text-emerald-400">✓ {notice.deliveryRate}% Delivered</span>
        <button
          type="button"
          onClick={() => onResendAlert(notice)}
          className="cursor-pointer font-medium text-blue-400 transition-colors hover:text-blue-300"
        >
          Resend Push Alert
        </button>
      </div>
    </footer>
  </article>
);

export default NoticeCard;
