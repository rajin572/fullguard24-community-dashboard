# Governance — Notices

**Status:** Complete. All data comes from the API, and the page has no dummy or fallback data.

| Page | Route | Main file |
|---|---|---|
| Governance → Notices | `/admin/governance/notices` | `src/Components/Dashboard/Governance/CommunityNotices/CommunityNoticesView.tsx` |

Base URL: `VITE_PUBLIC_SERVER_URL=http://34.51.74.47/api`. `baseQuery` adds `community_id` (from the logged-in user) to the GET calls automatically. The list page size is `per_page=10`.

---

## 1. APIs

All endpoints are in [governanceApi.ts](../src/redux/features/governance/governanceApi.ts) and use the `notice` cache tag.

| # | Action | Method & URL | Params / Body | Hook |
|---|---|---|---|---|
| 1 | List | `GET /v1/notices` | Query: `page`, `per_page`, `search`, `phase`, `community_id` (auto) | `useGetCommunityNoticesQuery` |
| 2 | Details | `GET /v1/notices/:id` | — | `useGetNoticeDetailsQuery` |
| 3 | Add | `POST /v1/notices` | form-data (see below) | `useAddNoticeMutation` |
| 4 | Update | `POST /v1/notices/:id` | same form-data + `_method=PUT` | `useUpdateNoticeMutation` |
| 5 | Delete | `DELETE /v1/notices/:id` | — | `useDeleteNoticeMutation` |

**Add / Update form-data** (built by `buildNoticeFormData` in `noticeConstants.ts`):

| Key | Value |
|---|---|
| `community_id` | Logged-in user's community. **Required by the backend** even though the Postman screenshot doesn't show it (422 without it). |
| `notice_type` | Free text, e.g. `Maintenance` |
| `notice_title` | Text |
| `description` | Text |
| `affected_date` | `YYYY-MM-DD` |
| `affected_start_time`, `affected_end_time` | `HH:mm` (24-hour) |
| `location` | Text |
| `reason` | Text |
| `is_important` | `1` or `0` |
| `target_phases[]` | One entry per chosen phase; options are the community's phases from `GET /v1/auth/me` (`data.community.phases`, e.g. `Phase 1`, `Phase 3`), via `useCommunityPhases()` |
| `attachment` | File, optional. On update the current file stays when none is sent. |

- `search` matches the title/description; it does **not** match `location` (`search=Lemke` returned 0 although a notice is at "920 Lemke Meadows").
- `phase` returns notices whose `target_phases` include that phase.
- The backend converts uploaded images to `.webp`.

## 2. Response shape

Type `ICommunityNotice` in [governance.type.ts](../src/types/governance.type.ts): `id`, `community_id`, `created_by`, `notice_type`, `notice_title`, `is_important` (boolean), `description`, `affected_date`, `affected_start_time` / `affected_end_time` (`"09:10:00"`), `location`, `reason`, `target_phases` (string array), `attachment` (URL or `null`), `created_at`, `updated_at`.

The list uses the Laravel paginator (`ILaravelPage`), wrapped in `IApiResponse`.

---

## 3. UI behaviour

- **Header:** the tab is now called "Notices (n)" (was "Notices & Broadcasts"). The count is the list `total`, sharing one request with the tab's unfiltered first page.
- **Removed per design:** the orange "Active Utility Notice" banner, and "✓ 98.4% Delivered" / "Resend Push Alert" on each card (plus their placeholder endpoints and types).
- **Search + Phase filter** under the header card. The filter has "All Phases" plus the community's phases from `GET /v1/auth/me` (`data.community.phases`, e.g. `Phase 1`, `Phase 3`), via `useCommunityPhases()`, and sends `phase`. Both go back to page 1.
- **Notice card:**
  - `IMPORTANT` tag when `is_important`, then `• notice_type`, title, published date (`created_at`)
  - Edit and Delete icons at the top right
  - Description (up to 3 lines)
  - Footer: affected date · time range, location, target phases, and a "View Details" link
- **Compose / Edit modal** (`ComposeNoticeModal.tsx`):
  - Fields: Notice Type, Notice Title, Description, Affected Date, Affected Time (start – end), Location, Reason, Target Phases, Mark as Important, Attachment.
  - **Target Phases:** a dropdown with the community's phases (`/auth/me`) where several can be picked; chosen ones show as removable chips, in the community's order. On edit, a saved phase the community no longer has stays selected (shown as a chip) instead of being dropped.
  - **Mark as Important:** a toggle (sends `is_important` 1/0).
  - Everything is required except the toggle and the attachment. End time must be after start time.
  - **Edit:** loads the details API (#2), prefills every field, and shows the current attachment. A new file is optional and replaces it.
- **Details modal** (`NoticeDetailsModal.tsx`): loads the details API and shows all fields plus the attachment.
- **Attachment preview** (`shared/AttachmentPreviewLink.tsx`): clicking an attachment (in Details or Edit) opens it in a modal, reusing `AttachmentViewerModal` from Verification Requests. Images and PDFs preview inline; other types show Open / Download buttons. Closing it returns to the modal underneath.
- **Delete:** a confirmation modal first. If deleting the last item on a page, the list moves back one page.
- **States:** spinner while loading, error message, empty state ("No notices yet." / "No notices match your search or filter."), and a message when the account has no community.

## 4. Verified

Tested end to end in the browser against the live API with a test notice (id 3) that was created, edited and then deleted. The 2 existing notices were not changed.

| Check | Result |
|---|---|
| List | Loads; header shows "Notices (2)" from `total` |
| Phase filter | `phase=Phase 3` → 0, `phase=Phase 2` → 2 |
| Search | `search=deleniti` → 1 |
| Add (all fields, 2 phases, important, file) | 200 "Notice added successfully."; count went to 3 |
| Details | Shows every field and the attachment |
| Edit (title, important off, one phase removed) | 200 "Notice updated successfully."; card updated |
| Delete | 200 "Notice deleted successfully."; count back to 2 |

## 5. Files

| File | Change |
|---|---|
| `CommunityNotices/CommunityNoticesView.tsx` | List query, search, phase filter, pagination, compose/edit/details/delete wiring |
| `CommunityNotices/NoticeList.tsx` | Loading / error / empty states and the cards |
| `CommunityNotices/NoticeCard.tsx` | API fields, Edit/Delete icons, View Details; delivery rate and resend removed |
| `CommunityNotices/NoticeImportantTag.tsx` | **New:** the IMPORTANT tag (replaces `NoticePriorityTag.tsx`) |
| `CommunityNotices/ComposeNoticeModal.tsx` | Rewritten for the API fields; add and edit in one modal |
| `CommunityNotices/NoticeDetailsModal.tsx` | **New:** details view |
| `shared/AttachmentPreviewLink.tsx` | **New:** attachment row that opens the preview modal (shared with Document Library) |
| `CommunityNotices/TargetPhasesField.tsx` | Multi-select dropdown of the community's phases (`useCommunityPhases`) |
| `CommunityNotices/noticeConstants.ts` | **New:** defaults, API ↔ form mapping, form-data builder, date/time formatting |
| `Governance/GovernanceHeader.tsx` | Tab label "Notices" |
| `src/pages/Governance/GovernancePage.tsx` | Notices tab count from the API |
| `src/redux/features/governance/governanceApi.ts` | The 5 endpoints above; old notice/utility/resend placeholders removed |
| `src/redux/tagTypes.ts` | New `notice` tag |
| `src/types/governance.type.ts` | `ICommunityNotice`, `IGetCommunityNoticesArgs`; old notice types removed |
| `src/schemas/composeNotice.ts` | New schema for the API fields |
| `ActiveUtilityBanner.tsx`, `NoticePriorityTag.tsx`, `governanceConstants.ts`, `governanceDummyData.ts` | **Deleted** |

## 6. Notes

- The header card still reads "Community Notices & Multi-Channel Broadcast Dispatches" / "Compose Broadcast Notice", as in the design.
- Notice Type is free text for now; see [client-pending-items.md](./client-pending-items.md).

**Community phases test (2026-12-28, real login, writes blocked):** `/auth/me` returned phases `Phase 1`, `Phase 3`.
- The filter offers only those. `phase=Phase 1` returned the 3 matching notices.
- Editing "Electricity Maintenance" (saved as Phase 1, 2, 4) kept all three. Adding Phase 3 sent `target_phases[]` = Phase 1, Phase 3, Phase 2, Phase 4.
- Add Resident offered Phase 1 / Phase 3, pre-selected Phase 1, and sent `phase=Phase 3` when chosen.
- Not exercised: a community with no phases ("No phases set up"), and a `community_user` login.
