import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Bell, CheckCheck, ChevronLeft, ChevronRight, Trash2 } from "lucide-react";
import ConfirmModal from "@/Components/ui/CustomUi/Modal/ConfirmModal";
import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";
import { cn } from "@/lib/utils";
import {
  useDeleteAllNotificationsMutation,
  useDeleteNotificationMutation,
  useGetNotificationsByTypeQuery,
  useGetNotificationsQuery,
  useGetUnreadCountQuery,
  useGetUnreadNotificationsQuery,
  useMarkAllNotificationsReadMutation,
  useMarkNotificationReadMutation,
} from "@/redux/features/notification/notificationApi";
import { INotification } from "@/types";
import { MAX_PAGE_LIMIT } from "@/utils/authSession";
import tryCatchWrapper from "@/utils/tryCatchWrapper";
import NotificationItem from "./NotificationItem";
import { NOTIFICATION_TABS, NotificationTab, notificationRoute, unreadBadge } from "./notificationConstants";

const CLOSE_DELAY_MS = 150;
const COUNT_POLL_MS = 60_000;
const HEADER_ACTION_CLASS =
  "inline-flex cursor-pointer items-center gap-1 rounded-md px-1.5 py-1 text-[10px] font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-40";

/** Bell in the top bar: unread badge, and a panel with the notification lists and actions. */
const NotificationsPopover = () => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [tab, setTab] = useState<NotificationTab>("all");
  const [page, setPage] = useState(1);
  const [isClearOpen, setIsClearOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // GET /v1/notifications/count (badge), refreshed every minute.
  const { data: countData } = useGetUnreadCountQuery(undefined, { pollingInterval: COUNT_POLL_MS });
  const badge = unreadBadge(countData?.data?.unread_count);

  const isTypeTab = tab !== "all" && tab !== "unread";
  const listArgs = { page, per_page: MAX_PAGE_LIMIT };
  const listOptions = { refetchOnMountOrArgChange: true } as const;

  // GET /v1/notifications · /v1/notifications/unread · /v1/notifications/by-type?type=
  const allQuery = useGetNotificationsQuery(listArgs, { ...listOptions, skip: !isOpen || tab !== "all" });
  const unreadQuery = useGetUnreadNotificationsQuery(listArgs, { ...listOptions, skip: !isOpen || tab !== "unread" });
  const typeQuery = useGetNotificationsByTypeQuery(
    { ...listArgs, type: isTypeTab ? tab : "unread" },
    { ...listOptions, skip: !isOpen || !isTypeTab }
  );
  // The per-type counts come with by-type; on All / Unread a one-row call fetches them.
  const countsQuery = useGetNotificationsByTypeQuery(
    { type: "unread", per_page: 1 },
    { ...listOptions, skip: !isOpen || isTypeTab }
  );
  const counts = (isTypeTab ? typeQuery.data : countsQuery.data)?.data?.counts;

  const active = tab === "all" ? allQuery : tab === "unread" ? unreadQuery : null;
  const pageData = active ? active.data?.data : typeQuery.data?.data?.notifications;
  const isFetching = active ? active.isFetching : typeQuery.isFetching;
  const isError = active ? active.isError : typeQuery.isError;
  const notifications = pageData?.data ?? [];
  const lastPage = pageData?.last_page ?? 1;

  const [markRead] = useMarkNotificationReadMutation();
  const [markAllRead, { isLoading: isMarkingAll }] = useMarkAllNotificationsReadMutation();
  const [deleteOne] = useDeleteNotificationMutation();
  const [deleteAll, { isLoading: isClearing }] = useDeleteAllNotificationsMutation();

  const cancelClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  };
  const open = () => {
    cancelClose();
    setIsOpen(true);
  };
  const scheduleClose = () => {
    cancelClose();
    closeTimer.current = setTimeout(() => setIsOpen(false), CLOSE_DELAY_MS);
  };

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    const handlePointerDown = (event: PointerEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) setIsOpen(false);
    };
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [isOpen]);

  useEffect(() => () => cancelClose(), []);

  const switchTab = (next: NotificationTab) => {
    setTab(next);
    setPage(1);
  };

  // POST /v1/notifications/:id/read (no toast: it happens on every click)
  const handleMarkRead = (notification: INotification) =>
    tryCatchWrapper(markRead, { params: { id: notification.id } }, { showToast: false });

  const handleOpen = (notification: INotification) => {
    if (notification.read_at == null) handleMarkRead(notification);
    const route = notificationRoute(notification);
    if (route) {
      setIsOpen(false);
      navigate(route);
    }
  };

  // DELETE /v1/notifications/:id
  const handleDelete = (notification: INotification) =>
    tryCatchWrapper(deleteOne, { params: { id: notification.id } }, { toastLoadingMessage: "Deleting..." });

  // POST /v1/notifications/mark-all-read
  const handleMarkAll = () => tryCatchWrapper(markAllRead, undefined, { toastLoadingMessage: "Marking all as read..." });

  // DELETE /v1/notifications
  const handleClearAll = async () => {
    const res = await tryCatchWrapper(deleteAll, undefined, { toastLoadingMessage: "Clearing notifications..." });
    if (res?.success) {
      setIsClearOpen(false);
      setPage(1);
    }
  };

  const unreadTotal = counts?.unread ?? 0;
  const total = counts?.all ?? notifications.length;

  const renderList = () => {
    if (isFetching && notifications.length === 0) {
      return (
        <div className="py-10">
          <SpinLoader />
        </div>
      );
    }
    if (isError) {
      return <p className="py-8 text-center text-xs text-red-300">Couldn't load notifications.</p>;
    }
    if (notifications.length === 0) {
      return (
        <div className="flex flex-col items-center gap-2 py-10 text-center">
          <Bell className="size-6 text-slate-600" />
          <p className="text-xs text-slate-400">{tab === "unread" ? "You're all caught up." : "No notifications here."}</p>
        </div>
      );
    }
    return (
      <ul className={cn("space-y-1.5", isFetching && "opacity-60")}>
        {notifications.map((notification) => (
          <NotificationItem
            key={notification.id}
            notification={notification}
            onOpen={handleOpen}
            onMarkRead={handleMarkRead}
            onDelete={handleDelete}
          />
        ))}
      </ul>
    );
  };

  return (
    <>
      {isOpen && (
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-40 bg-black/60 backdrop-blur-[3px]" />
      )}

      <div ref={containerRef} className="relative z-50" onMouseEnter={open} onMouseLeave={scheduleClose}>
        <button
          type="button"
          aria-label={badge ? `Notifications, ${badge} unread` : "Notifications"}
          aria-expanded={isOpen}
          onClick={open}
          className="relative cursor-pointer rounded-full border border-white/10 bg-[#10192c] p-2 shadow-sm transition-colors hover:bg-white/5"
        >
          <Bell className="size-5 text-white" />
          {badge && (
            <span className="absolute -right-1 -top-1 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-rose-500 px-1 text-[9px] font-bold leading-none text-white ring-2 ring-[#060b17]">
              {badge}
            </span>
          )}
        </button>

        {isOpen && (
          <div
            role="dialog"
            aria-label="Notifications"
            className="absolute right-0 top-full mt-2 flex max-h-[min(80vh,560px)] w-[min(92vw,25rem)] flex-col rounded-xl border border-white/15 bg-[#11192e] text-white shadow-2xl"
          >
            <div className="flex items-center justify-between gap-2 px-3 pt-3">
              <h2 className="text-sm font-semibold">
                Notifications
                {unreadTotal > 0 && <span className="ml-1.5 text-[11px] font-medium text-cyan-300">{unreadTotal} unread</span>}
              </h2>
              <div className="flex items-center gap-0.5">
                <button
                  type="button"
                  onClick={handleMarkAll}
                  disabled={unreadTotal === 0 || isMarkingAll}
                  className={cn(HEADER_ACTION_CLASS, "text-cyan-300 hover:bg-cyan-400/10")}
                >
                  <CheckCheck className="size-3.5" />
                  Mark all read
                </button>
                <button
                  type="button"
                  onClick={() => setIsClearOpen(true)}
                  disabled={total === 0}
                  className={cn(HEADER_ACTION_CLASS, "text-rose-300 hover:bg-rose-400/10")}
                >
                  <Trash2 className="size-3.5" />
                  Clear all
                </button>
              </div>
            </div>

            <div className="mt-2.5 flex gap-1 overflow-x-auto border-b border-white/10 px-3 pb-2 [scrollbar-width:none]! [&::-webkit-scrollbar]:hidden">
              {NOTIFICATION_TABS.map((item) => {
                const count = counts?.[item.countKey];
                const isActive = tab === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => switchTab(item.key)}
                    className={cn(
                      "shrink-0 cursor-pointer whitespace-nowrap rounded-md px-2 py-1 text-[11px] font-semibold transition-colors",
                      isActive ? "bg-[#2061ef] text-white" : "text-slate-400 hover:bg-white/5 hover:text-white"
                    )}
                  >
                    {item.label}
                    {count !== undefined && ` (${count})`}
                  </button>
                );
              })}
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto p-2.5">{renderList()}</div>

            {lastPage > 1 && (
              <div className="flex items-center justify-between border-t border-white/10 px-3 py-2 text-[11px] text-slate-400">
                <button
                  type="button"
                  aria-label="Previous page"
                  onClick={() => setPage((current) => Math.max(1, current - 1))}
                  disabled={page <= 1 || isFetching}
                  className="grid size-6 cursor-pointer place-items-center rounded-md hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronLeft className="size-3.5" />
                </button>
                <span>
                  Page {page} of {lastPage}
                </span>
                <button
                  type="button"
                  aria-label="Next page"
                  onClick={() => setPage((current) => Math.min(lastPage, current + 1))}
                  disabled={page >= lastPage || isFetching}
                  className="grid size-6 cursor-pointer place-items-center rounded-md hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronRight className="size-3.5" />
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      <ConfirmModal<true>
        open={isClearOpen}
        onCancel={() => setIsClearOpen(false)}
        currentRecord={true}
        onConfirm={handleClearAll}
        title="Clear All Notifications"
        description="Delete every notification? This can't be undone."
        confirmText="Clear All"
        cancelText="Cancel"
        variant="danger"
        iconPreset="delete"
        loading={isClearing}
      />
    </>
  );
};

export default NotificationsPopover;
