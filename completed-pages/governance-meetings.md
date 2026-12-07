# Governance — Meetings & Agendas

**Status:** Complete. All data comes from the API, and the page has no dummy or fallback data.

| Page | Route | Main file |
|---|---|---|
| Governance → Meetings & Agendas | `/admin/governance/meetings` | `src/Components/Dashboard/Governance/Meetings/MeetingsView.tsx` |

Base URL: `VITE_PUBLIC_SERVER_URL=http://34.51.74.47/api`. `baseQuery` adds `community_id` (from the logged-in user) to the GET calls automatically. The list page size is `per_page=10`.

---

## 1. APIs

All endpoints are in [governanceApi.ts](../src/redux/features/governance/governanceApi.ts) and use the `meeting` cache tag.

| # | Action | Method & URL | Params / Body | Hook |
|---|---|---|---|---|
| 1 | List | `GET /v1/meetings` | Query: `page`, `per_page`, `search`, `community_id` (auto) | `useGetMeetingsQuery` |
| 2 | Details | `GET /v1/meetings/:id` | — | `useGetMeetingDetailsQuery` |
| 3 | Add | `POST /v1/meetings` | form-data (see below) | `useAddMeetingMutation` |
| 4 | Update | `POST /v1/meetings/:id` | same form-data + `_method=PUT` | `useUpdateMeetingMutation` |
| 5 | Delete | `DELETE /v1/meetings/:id` | — | `useDeleteMeetingMutation` |

Not wired: `POST confirm attendance` (in the Postman collection, but it's the resident's RSVP action, not an admin one).

**Add / Update form-data** (built by `buildMeetingFormData` in `meetingConstants.ts`):

| Key | Value |
|---|---|
| `community_id` | Logged-in user's community |
| `meeting_title` | Text |
| `meeting_classification` | Text from the dropdown. **Placeholder options**, see [client-pending-items.md](./client-pending-items.md) |
| `location` | Text |
| `meeting_link` | Zoom link, optional (empty string when not given) |
| `meeting_date` | `YYYY-MM-DD` |
| `meeting_start`, `meeting_end` | `HH:mm` (24-hour) |
| `agenda[]` | One entry per non-empty line of the Agenda textarea; leading "1." / "2)" numbering is stripped |

- `search` matches the title.
- The backend stores `meeting_classification` as free text (a made-up value was accepted and then deleted).
- **Backend issue:** on update, an empty `meeting_link` is ignored and the old link is kept, so a link can't be removed once set.

## 2. Response shape

Type `IMeeting` in [governance.type.ts](../src/types/governance.type.ts): `id`, `community_id`, `meeting_title`, `meeting_classification`, `meeting_link` (or `null`), `meeting_date`, `meeting_start` / `meeting_end` (`"09:10:00"`), `location`, `agenda` (string array), `created_at`, `updated_at`, and the RSVP counts `in_person_count`, `online_count`, `proxy_count`, `cancelled_count` (+ `has_responded` on the list).

The list uses the Laravel paginator (`ILaravelPage`), wrapped in `IApiResponse`.

---

## 3. UI behaviour

- **Header:** "Meetings & Agendas (n)" is the list `total` (shared request with the tab's first page).
- **Search** under the header card (debounced, back to page 1). Pagination appears when there is more than one page.
- **Meeting card:**
  - Classification tag, Edit and Delete icons (the "Confirmed" status badge was removed per design)
  - Title (2 lines max), date and time range
  - Venue, Meeting Link ("Join Online ↗", or "Not provided"), **RSVP Attendance: In-Person · Online · Proxy**, **Cancelled RSVPs** (red when > 0)
  - First 3 agenda items (+N more), "View Details & Motions →"
- **Details modal** (`MeetingDetailModal.tsx`): loads the details API; shows date/time, location, full meeting link, **Confirmed Attendance** (in-person + online + proxy, in lots), an **RSVP Breakdown** of the 4 counts, and the full numbered agenda.
- **Schedule / Edit modal** (`ScheduleMeetingModal.tsx`):
  - Fields: Meeting Title, Meeting Classification, Date, Time (start – end), Location / Venue, Zoom Meeting Link (optional, must be `http(s)://…`), Agenda Items (one per line).
  - Button "Publish Meeting" (was "Publish Meeting & Send Invites", per design).
  - New meetings can't be dated in the past; an edited meeting can keep a past date. End time must be after start time.
  - **Edit:** loads the details API and prefills every field. The form only appears once the values are in, because a Radix Select mounted mid-reset clears itself.
- **Delete:** a confirmation modal first; if the last item on a page is deleted, the list moves back one page.
- **States:** spinner while loading, error message, empty state ("No meetings scheduled yet." / "No meetings match your search."), and a message when the account has no community.

## 4. Verified

Tested end to end in the browser against the live API with a test meeting (id 5) that was created, edited and then deleted. The 3 existing meetings were not changed.

| Check | Result |
|---|---|
| List | Loads; header shows "Meetings & Agendas (3)" |
| Search | `search=Velit eaque` → 1 |
| Details | All fields, 4 RSVP counts and agenda shown |
| Add (Town Hall, Zoom link, 3 agenda lines) | 200 "Meeting added successfully."; numbering stripped |
| Validation | End time = start time blocks submit; invalid link shows an error |
| Edit (prefill incl. classification, title change) | 200 "Meeting updated successfully." |
| Delete | 200 "Meeting deleted successfully."; count back to 3 |

## 5. Files

| File | Change |
|---|---|
| `Meetings/MeetingsView.tsx` | List query, search, pagination, schedule/edit/details/delete wiring |
| `Meetings/MeetingCard.tsx` | API fields, Edit/Delete icons; status badge removed |
| `Meetings/MeetingLogistics.tsx` | Venue, meeting link, all RSVP counts |
| `Meetings/MeetingDetailModal.tsx` | Loads the details API; RSVP breakdown |
| `Meetings/ScheduleMeetingModal.tsx` | Add and edit in one modal; Zoom link field; "Publish Meeting" |
| `Meetings/MeetingBadges.tsx` | Classification tag only (status tag removed) |
| `Meetings/meetingConstants.ts` | Defaults, API ↔ form mapping, form-data builder, attendance helper |
| `Meetings/meetingDummyData.ts` | **Deleted** |
| `src/schemas/scheduleMeeting.ts` | `buildScheduleMeetingSchema` (past date allowed only when editing), `MEETING_CLASSIFICATIONS` |
| `src/pages/Governance/GovernancePage.tsx` | Meetings tab count from the API (summary placeholder removed) |
| `src/redux/features/governance/governanceApi.ts` | The 5 endpoints above; old meeting + summary placeholders removed |
| `src/redux/tagTypes.ts` | New `meeting` tag |
| `src/types/governance.type.ts` | `IMeeting`, `IGetMeetingsArgs`; old meeting/summary types removed |

Also fixed while testing (Notices, Documents and Meetings edit modals): reopening Edit on the same item after Cancel showed an empty form, because the cached details object didn't change. The prefill now runs whenever the modal opens.
