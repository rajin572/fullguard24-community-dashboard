# Amenities

**Status:** Complete. All data comes from the API, and the page has no dummy or fallback data. Still open: a backend fix for blocked-slot availability, and a test as `community_user` (see section 4).

| Tab | Route | Main file |
|---|---|---|
| Amenities Directory | `/admin/amenities/directory` | `src/Components/Dashboard/Amenities/AmenitiesDirectoryView.tsx` |
| Bookings & Reservations | `/admin/amenities/bookings` | `src/Components/Dashboard/Amenities/BookingsReservationsView.tsx` |
| Schedule / Calendar | `/admin/amenities/schedule` | `src/Components/Dashboard/Amenities/ScheduleCalendarView.tsx` |

Page: `src/pages/Amenities/AmenitiesPage.tsx`. It holds the modals and passes the selected amenity between tabs.

Base URL: `VITE_PUBLIC_SERVER_URL=http://34.51.74.47/api`. `baseQuery` adds `community_id` to every GET.

**`creator_id` rule:** a `community_user` sends `creator_id` = their own user id on the amenity list, count, categories, bookings and calendar GETs. A `community_admin` sends none. This lives in `getCreatorScope()` in `src/utils/authSession.ts` and is applied inside `amenityApi.ts`.

---

## 1. APIs

All endpoints are in [amenityApi.ts](../src/redux/features/amenity/amenityApi.ts) and use the `amenity` cache tag. Every mutation invalidates it, so lists, counts and details refresh.

| # | Action | Method & URL | Params / Body | Hook | Verified live |
|---|---|---|---|---|---|
| 1 | List | `GET /v1/amenities` | `page`, `per_page`, `search`, `status` (`active`/`inactive`), `category`, `creator_id`* | `useGetAmenitiesQuery` | ✅ |
| 2 | Count | `GET /v1/amenity-count` | `creator_id`* | `useGetAmenityCountQuery` | ✅ |
| 3 | Categories | `GET /v1/amenity-categories` | `creator_id`*. Used only for the Directory filter, not in the add form. | `useGetAmenityCategoriesQuery` | ✅ |
| 4 | Details | `GET /v1/amenities/:id` | optional `date` (YYYY-MM-DD): each slot then has `status` / `is_available` | `useGetAmenityDetailsQuery` | ✅ |
| 5 | Add | `POST /v1/amenities` | form-data (below) | `useCreateAmenityMutation` | request shape ✅ (same builder as update) |
| 6 | Update | `POST /v1/amenities/:id` | same form-data + `_method=PUT` | `useUpdateAmenityMutation` | ✅ 200 |
| 7 | Toggle status | `PUT /v1/amenities/:id/status` | no body | `useToggleAmenityStatusMutation` | ✅ 200 (toggled off and back on) |
| 8 | Bookings list | `GET /v1/booking-and-reservations` | `page`, `per_page`, `search`, `booking_status` (`confirmed`/`cancelled`/`pending`/`completed`), `date`, `creator_id`* | `useGetAmenityBookingsQuery` | ✅ |
| 9 | Mark completed | `PUT /v1/booking-mark-completed/:id` | — | `useMarkBookingCompletedMutation` | request shape ✅ (dry run, to keep the only test booking) |
| 10 | Cancel booking | `POST /v1/amenity-bookings/:id` | — | `useCancelAmenityBookingMutation` | request shape ✅ (dry run) |
| 11 | Calendar bookings | `GET /v1/bookings/calendar` | `start_date`, `end_date` (the shown month), `amenity_id` (optional), `status`, `creator_id`* | `useGetCalendarBookingsQuery` | ✅ Returns `{ "YYYY-MM-DD": [items] }`, or `[]` for an empty range. Items carry `amenity_name`, `event_title`, `start`/`end` (ISO), `slot_name`, `lot_number`, `booking_status`, and no `user`. |
| 12 | Blocked dates | `GET /v1/amenities/:id/blocked-dates` | `page`, `per_page`, `month` (YYYY-MM) | `useGetBlockedDatesQuery` | ✅ |
| 13 | Block slot | `POST /v1/amenities/:id/block` | form-data: `blocked_date`, `slot_name`, `reason` | `useBlockAmenitySlotMutation` | request shape ✅ (dry run) |
| 14 | Release block | `DELETE /v1/amenities/release/:blockId` | — | `useReleaseAmenityBlockMutation` | ✅ (released a test block) |

\* only for a `community_user`.

**Add / Update form-data** (built by `buildAmenityFormData` in `amenityConstants.ts`, in the same format as the Postman body):

| Key | Value |
|---|---|
| `community_id` | Logged-in user's community |
| `amenity_name`, `amenity_type`, `category`, `location` | Text. Category is free text; the categories API only feeds the filter. |
| `capacity`, `booking_duration` (hours), `advance_booking_limit` (days) | Numbers |
| `operating_hours` | `"9:00 AM - 10:00 PM"`, built from two time pickers |
| `operating_days` | `"Monday - Sunday"`, built from two weekday selects |
| `pricing_type` | `Direct Rental Charge` / `Refundable Security Deposit` / `Free` |
| `rental_fee` | Number; `0` when Free |
| `security_money` | Number; only set for Refundable Security Deposit, otherwise `0` |
| `status` | `active` / `inactive` |
| `description`, `cancellation_rules` | Text |
| `rules_and_bylaws[]`, `included_items_and_gear[]` | One entry per non-empty row |
| `available_booking_slots[i][slot_name / start_time / end_time / label]` | Times as `HH:mm:00`. `label` is generated in the backend's format: `"Morning (9:00 AM – 1:00 PM)"` (the trailing word "Slot" is dropped, with an en dash). |
| `amenity_image` | File, optional (a new upload replaces the old one) |

**Block slot `slot_name`:** the slot's `label` from the amenity details (e.g. `Afternoon (1:30 PM – 5:30 PM)`), the same format as the Postman request.

---

## 2. UI

- **Stat cards:** Total Amenities and "X Active & Bookable" (`total_bookable_amenity`), plus Upcoming Confirmed.
- **Directory:** search, Category filter (from the categories API), Status filter, and pagination. Each card shows the image, category/type, name, location, description, included items, capacity, hours, duration, price, days and advance window. Card buttons are Details, Edit, and Activate/Deactivate (with a confirm step).
- **Details modal** (`AmenityDetailModal`): all fields plus booking slots, policy, rules and items. Buttons:
  - **View Schedule** opens the Schedule tab with this amenity preselected.
  - **Blocked Dates** opens `BlockedDatesModal`: a month filter, the list styled like "Scheduled Maintenance / Closed Blocks", and **Release Block** (with a confirm step).
  - **Block Time Slot** opens `BlockTimeSlotModal`.
  - **Edit Configuration** and **Activate/Deactivate**.
- **Create / Edit modal** (`AmenityFormModal`): field arrays for rules, items and slots. Fee fields show or hide by pricing type. Edit prefills from the details API, and the selects mount only after the prefill (Radix Select issue).
- **Block Time Slot modal:** date picker (no past dates), a slot select filled from the amenity's own slots, and a reason.
- **Bookings tab:** search, booking status filter, date filter, and pagination. The columns are amenity, resident + lot, date + slot, event + attendees, status and created date. **Review** opens `ReservationDetailModal`, which shows the booking details, event, payment (pricing type, paid/unpaid, rental fee, deposit) and contact. There, **Mark as Completed** shows only for confirmed bookings and **Cancel Booking** only for confirmed or pending ones; both confirm first.
- **Schedule tab:**
  - An amenity picker (searchable, paged; the API returns 10 per page).
  - **Calendar:** a month grid with Today and previous/next buttons, a status filter, and bookings colour-coded by status. Clicking a booking opens the review modal (calendar items have no resident or payment fields, so those parts are hidden there). With no amenity picked it shows all amenities ("Show all" clears the pick).
- Removed: all dummy data (`amenityDummyData.ts`), the old Create modal, the Facility Slot Matrix sub-tab (client request, 2026-12-08; Blocked Dates and Block Time Slot stay in the amenity details modal), Week/Day calendar modes (they had no data source), and the tagline / "require approval" fields (not in the API).

---

## 3. Shared change

`FormSearchSelect` got an optional `valueLabel` prop, so a value set from outside the picker still shows its name instead of `#id`. Existing pickers are unaffected.

---

## 4. Open items

Also listed in [client-pending-items.md](./client-pending-items.md).

1. **Blocked slot still shows "Available" (backend only).** `GET /v1/amenities/:id?date=` ignores blocks. Tested 2026-12-08: a block sent with the label format (`Afternoon (1:30 PM – 5:30 PM)`) and one sent with the name format (`Afternoon Slot`) both left the slot `Available`. No frontend change is needed: once the backend applies blocks, the details API's `status` / `is_available` will reflect them.
2. **Not tested as `community_user`.** The `creator_id` param is wired, but every live test ran as `community_admin`.
