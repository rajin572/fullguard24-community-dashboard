# Notifications (top-bar bell)

Replaces the old design-only "Operational Alerts" popover (dummy data, deleted together with its `getOperationalAlerts` stub and types).

Files: `src/Components/Layout/Notifications/` (`NotificationsPopover.tsx`, `NotificationItem.tsx`, `notificationConstants.ts`), `src/redux/features/notification/notificationApi.ts`, `src/types/notification.type.ts`. Tag: `tagTypes.notification`; every mutation refreshes the lists, counts and badge.

## 1. APIs

| # | Use | Method & URL | Params | Live check (2026-12-29) |
|---|---|---|---|---|
| 1 | "All" tab | `GET /v1/notifications` | `page`, `per_page` (10) | ✅ 15 notifications, 2 pages |
| 2 | Type tabs + all tab counts | `GET /v1/notifications/by-type` | `type` (`notice`/`visitor`/`amenity`/`dues`/`security`/`unread`), `page`, `per_page` | ✅ `type=notice` → empty; counts all 15 / unread 15 |
| 3 | "Unread" tab | `GET /v1/notifications/unread` | `page`, `per_page` | ✅ 10 on page 1 |
| 4 | Bell badge | `GET /v1/notifications/count` | — (polled every 60 s) | ✅ shows `9+` |
| 5 | Mark one read | `POST /v1/notifications/:id/read` | — | request shape ✅ (blocked) |
| 6 | Mark all read | `POST /v1/notifications/mark-all-read` | — | request shape ✅ (blocked) |
| 7 | Delete one | `DELETE /v1/notifications/:id` | — | request shape ✅ (blocked) |
| 8 | Delete all | `DELETE /v1/notifications` | — | request shape ✅ (blocked) |

`id` is a UUID string. Writes were blocked during testing so no real notification was changed or deleted.

## 2. UI

- **Bell:** red badge with `unread_count` as the API sends it (`"9+"`); hidden at 0. Opens on hover or click; Esc or an outside click closes it (same behaviour as before).
- **Header:** "N unread", **Mark all read** (off when nothing is unread) and **Clear all** (confirm modal; off when empty).
- **Tabs:** All, Unread, Notices, Visitors, Amenities, Dues, Security, each with its count from API #2. On All/Unread a one-row by-type call (`type=unread&per_page=1`) supplies the counts.
- **Item:** icon by kind, title, body (2 lines), relative time, cyan dot + highlight while unread. Hover shows ✓ (mark read) and 🗑 (delete).
- **Click an item:** marks it read (silently) and opens its page when the kind is known — `data.data`/`data.type` keywords: verification/user_registered → Verification Requests, notice → Notices, visitor → Visitors, amenity/booking → Amenity Bookings, dues/payment → Finance Payments, sos/panic → SOS, security/incident → Incidents. Unknown kinds just get marked read.
- **Pager:** "Page x of y" with ‹ › when there is more than one page.

## 3. Open

- Only `user_registered` / `resident_verification` notifications exist in the data so far; the other kinds' `data.type` / `data.data` values are guessed from the tab names. Adjust `KINDS` in `notificationConstants.ts` once real ones arrive.
- "Mark single as unread" is in Postman but its URL wasn't shared, so there is no "mark unread" action.
- No real-time push (socket) yet: the badge refreshes every minute and the lists when the panel opens.
