import { Check, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { INotification } from "@/types";
import { formatDateTime } from "@/utils/dateFormet";
import { notificationIcon } from "./notificationConstants";

interface NotificationItemProps {
  notification: INotification;
  onOpen: (notification: INotification) => void;
  onMarkRead: (notification: INotification) => void;
  onDelete: (notification: INotification) => void;
}

const ACTION_CLASS =
  "grid size-6 shrink-0 cursor-pointer place-items-center rounded-md text-slate-400 transition-colors hover:bg-white/10";

const NotificationItem: React.FC<NotificationItemProps> = ({ notification, onOpen, onMarkRead, onDelete }) => {
  const Icon = notificationIcon(notification);
  const isUnread = notification.read_at == null;

  return (
    <li
      className={cn(
        "group relative flex gap-2.5 rounded-lg border px-2.5 py-2 transition-colors",
        isUnread ? "border-[#2061ef]/30 bg-[#2061ef]/10" : "border-white/5 bg-white/[0.02]"
      )}
    >
      <span
        className={cn(
          "mt-0.5 grid size-7 shrink-0 place-items-center rounded-lg border",
          isUnread ? "border-cyan-400/30 bg-cyan-400/10 text-cyan-300" : "border-white/10 bg-white/5 text-slate-400"
        )}
      >
        <Icon className="size-3.5" />
      </span>

      <button type="button" onClick={() => onOpen(notification)} className="min-w-0 flex-1 cursor-pointer text-left">
        <span className="flex items-center gap-1.5">
          <span className={cn("truncate text-xs font-semibold", isUnread ? "text-white" : "text-slate-300")}>
            {notification.data?.title || "Notification"}
          </span>
          {isUnread && <span aria-label="Unread" className="size-1.5 shrink-0 rounded-full bg-cyan-400" />}
        </span>
        {notification.data?.body && (
          <span className="mt-0.5 line-clamp-2 block text-[11px] leading-snug text-slate-400">
            {notification.data.body}
          </span>
        )}
        <span className="mt-1 block text-[10px] text-slate-500">{formatDateTime(notification.created_at)}</span>
      </button>

      <span className="flex shrink-0 flex-col gap-1 opacity-100 sm:opacity-0 sm:transition-opacity sm:group-hover:opacity-100 sm:group-focus-within:opacity-100">
        {isUnread && (
          <button
            type="button"
            aria-label="Mark as read"
            title="Mark as read"
            onClick={() => onMarkRead(notification)}
            className={cn(ACTION_CLASS, "hover:text-cyan-300")}
          >
            <Check className="size-3.5" />
          </button>
        )}
        <button
          type="button"
          aria-label="Delete notification"
          title="Delete"
          onClick={() => onDelete(notification)}
          className={cn(ACTION_CLASS, "hover:text-red-400")}
        >
          <Trash2 className="size-3.5" />
        </button>
      </span>
    </li>
  );
};

export default NotificationItem;
