# Visitors — Visitor Activity

**Status:** Complete. All data comes from the API, and the page has no dummy or fallback data.

| Page | Route | Page file |
|---|---|---|
| Visitors | `/admin/visitors` | `src/pages/Visitors/VisitorsPage.tsx` |

The page shows the community's visitor activity log only. The old Exceptions and Watchlist parts were removed.

Base URL: `VITE_PUBLIC_SERVER_URL=http://34.51.74.47/api`. `baseQuery` adds `community_id` (from the logged-in user) to the GET automatically, and the page size is `per_page=10`.

---

## 1. API

[visitorApi.ts](../src/redux/features/visitor/visitorApi.ts)

| Action | Method & URL | Params | Hook |
|---|---|---|---|
| Visitor activity list | `GET /v1/community-visitor-activities` | Query: `page`, `per_page`, `search`, `category`, `status`, `community_id` (auto) | `useGetVisitorActivityQuery` |

- `search` comes from the search box, which is labelled "visitor name, phone, plate or pass code". Which fields the backend actually matches has not been checked field by field.
- `category` filter values:
  - Confirmed on the API: `guest`, `delivery`
  - Offered in the UI but not yet seen in real data: `contractor`, `taxi`, `family`, `service`
- `status` filter values:
  - Confirmed on the API: `upcoming`, `expired`
  - Offered in the UI but not yet seen in real data: `active`, `cancelled`

The filter options live in `visitorDisplay.ts`. Update them if the backend uses different values.

---

## 2. Response shape

Type `IVisitorActivity` in [visitor.type.ts](../src/types/visitor.type.ts), one row per visitor pass:

| Field | Meaning |
|---|---|
| `full_name`, `phone`, `pass_number`, `pass_code` | Visitor and pass |
| `category` | Lower case, e.g. `guest`, `delivery` |
| `resident` | Destination resident: `lot_number`, `street` |
| `visit_date` + `visit_time`, `end_date` + `end_time` | Visit window as the resident entered it (wall-clock, no time zone) |
| `vehicle_license_plate` | Can be `null` |
| `checked_in_at`, `checked_out_at` | Gate scan timestamps, can be `null` |
| `status` | Lower case, e.g. `upcoming`, `expired` |

---

## 3. UI behaviour

- **Filters bar:**
  - Search is debounced (400 ms).
  - "All Visitor Types" and "All Statuses" dropdowns.
  - Changing any filter goes back to page 1.
- **Table columns:**
  - **Visitor Name:** name, phone and pass number
  - **Type**
  - **Destination Lot:** lot and street
  - **Date & Time:** visit date and time range. When the visit ends on another day, the range shows the end date.
  - **Vehicle Plate**
  - **Entry / Exit:** gate check-in and check-out times. Shows "Expected" while the pass is upcoming.
  - **Pass Status:** colored badge
- **Time zones:**
  - `visit_date` / `visit_time` are shown exactly as entered, because `starts_at` carries a `Z` that would shift the time.
  - Gate scan times are real timestamps, so they show in the viewer's local time.
- **States:**
  - A skeleton while loading and a message on error.
  - When there is nothing to show: "No visitor activity yet", or "No visitors match these filters" when a filter is active.
  - A message when the account has no community.
  - The table fades while refetching.

---

## 4. Main files

| Area | Files |
|---|---|
| Page | `src/pages/Visitors/VisitorsPage.tsx` |
| UI | `src/Components/Dashboard/Visitors/` — `VisitorHeader`, `VisitorActivityFilters`, `VisitorActivityTable`, `visitorDisplay.ts` (filter options, labels, badge colors, date/time formatting) |
| API | `src/redux/features/visitor/visitorApi.ts` |
| Types | `src/types/visitor.type.ts` |
