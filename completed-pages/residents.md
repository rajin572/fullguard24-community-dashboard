# Residents — Households & Verification Requests

**Status:** Complete. All data comes from the API, and the section has no dummy or fallback data.

| Tab | Route | Page file |
|---|---|---|
| Residents / Households | `/admin/residents/households` | `src/pages/Residents/HouseholdsPage.tsx` |
| Verification Requests | `/admin/residents/verifications` | `src/pages/Residents/VerificationRequestsPage.tsx` |

Base URL: `VITE_PUBLIC_SERVER_URL=http://34.51.74.47/api`. Every path below starts with `/v1`. `baseQuery` adds `community_id` (from the logged-in user) to every GET automatically, and the page size is `per_page=10`.

---

## 1. APIs

### Residents / Households — [residentApi.ts](../src/redux/features/resident/residentApi.ts)

| # | Action | Method & URL | Params / Body | Hook |
|---|---|---|---|---|
| 1 | List residents | `GET /v1/resident` | Query: `page`, `per_page`, `community_id`, `search` | `useGetResidentsQuery` |
| 2 | Profile — Personal Info tab | `GET /v1/resident/:id` | — | `useGetResidentDetailsQuery` |
| 3 | Profile — Household members | `GET /v1/households` | Query: `resident_id`, `per_page`, `page` | `useGetResidentHouseholdsQuery` |
| 4 | Profile — Vehicles | `GET /v1/vehicles` | Query: `resident_id`, `per_page`, `page` | `useGetResidentVehiclesQuery` |
| 5 | Profile — Work Orders tab | `GET /v1/resident-work-orders` | Query: `resident_id`, `per_page`, `page` | `useGetResidentWorkOrdersQuery` |
| 6 | Profile — Payments & Dues tab | `GET /v1/payments-dues` | Query: `resident_id` | `useGetResidentPaymentsDuesQuery` |
| 7 | Add resident | `POST /v1/resident/add-new` | form-data: `first_name`, `last_name`, `email`, `phone`, `resident_type`, `phase`, `lot_number`, `street`, `password`, `monthly_due_amount`, `identities[]` (files) | `useAddResidentMutation` |

- `resident_type` values: `HomeOwner`, `Tenant`.
- `phase` values: the community's phases from `GET /v1/auth/me` (`data.community.phases`, e.g. `Phase 1`, `Phase 3`), via `useCommunityPhases()`. The modal pre-selects the first phase; with no phases the select is disabled and reads "No phases set up". (Was a fixed Phase 1–5 list until 2026-12-28.)
- The form accepts the lot as "Lot 142"; the API receives just the number, `142`.
- `GET /v1/resident` needs `community_id`. Without it the backend answers "The community id field is required."
- `search` on `GET /v1/resident` works by name, email or lot. The Households page has no search box; the resident picker in Maintenance → Create Work Order uses it.

### Verification Requests — [verificationApi.ts](../src/redux/features/verification/verificationApi.ts)

| # | Action | Method & URL | Params / Body | Hook |
|---|---|---|---|---|
| 8 | Pending requests | `GET /v1/resident/pending-verification-request` | Query: `page`, `per_page` | `useGetPendingVerificationsQuery` |
| 9 | Approve | `PUT /v1/resident/approved/:id` | **Query** param: `monthly_due_amount` | `useApproveResidentMutation` |
| 10 | Reject | `PUT /v1/resident/reject/:id` | **Query** param: `reason` | `useRejectResidentMutation` |

- Approve and reject send their value as a **query param**, not a body. That is what the backend expects.
- Approving invalidates both the `verification` and `resident` tags, so the approved person moves from the queue to the residents list.

### Shared — [authApi.ts](../src/redux/features/auth/authApi.ts)

| Action | Method & URL | Used for |
|---|---|---|
| Current user | `GET /v1/auth/me` | Community name in the Residents header. Also the fallback for `community_id` in old sessions (`useCommunitySync`). Only `community_admin` accounts have `community` here. |

---

## 2. Response shapes

Types are in [resident.type.ts](../src/types/resident.type.ts) and [verification.type.ts](../src/types/verification.type.ts).

| Type | Source |
|---|---|
| `IResidentListItem` | One row of `GET /v1/resident`: name, lot, street, phase, contact, `resident_type`, `registered_vehicles_count`, `dues_status`, `moved_in_at` |
| `IResidentDetails` | `GET /v1/resident/:id` (with `user`) |
| `IResidentHouseholdMember` | One row of `GET /v1/households` |
| `IResidentVehicle` | One row of `GET /v1/vehicles` |
| `IResidentWorkOrder` | One row of `GET /v1/resident-work-orders` |
| `IResidentPaymentsDues` | `GET /v1/payments-dues`: monthly assessment, account standing, paged `recent_invoices` |
| `IPendingVerification` | One row of the pending-verification list. `identities` is an array of file URLs, or `null`. |

Lists use the Laravel paginator (`ILaravelPage`). Responses come wrapped in `IApiResponse` (`success`, `status_code`, `message`, `data`).

---

## 3. UI behaviour

### Residents / Households
- **Header:**
  - The community name comes from `/auth/me`.
  - The **Verification Requests** tab shows a red badge with the pending count (`total` from request #8). This shares one request with the Verification page's first page.
- **Resident cards (3 columns):** lot badge, name, Homeowner / Tenant, registered vehicles count, dues status ("up to date" or arrears), move-in date.
- **States:** a skeleton while loading, a message on error, an empty state, and a message when the account has no community. Pagination shows when there is more than one page.
- **"View Full Profile" modal:** 4 tabs. Each tab loads its own API only when opened (#2–#6):
  - **Personal Info:** name, phone, email, tenure type
  - **Household & Vehicles:** household members list, plus vehicles with plate, make / model and color
  - **Work Orders:** this resident's tickets with status
  - **Payments & Dues:** monthly assessment, account standing / arrears, recent invoices
- **"+ Add Resident" modal (#7):**
  - Fields: first / last name, email, phone, resident type, phase, lot number, monthly due amount, street, temporary password, up to 3 proof-of-identity files (PDF / JPG / PNG, 15 MB each)
  - Validated with zod. After it saves, the list goes back to page 1.

### Verification Requests
- **Request cards:** applicant name and initials, Homeowner / Tenant, lot, address and phase, submitted time, phone, email, and the attached identity documents.
- **"View" on an attachment:** opens the attachment viewer modal. It shows images and PDFs, and you can move between the applicant's files.
- **"Approve":** opens a modal that asks for the **monthly due amount**, pre-filled from the request. It then calls #9.
- **"Reject":** opens a modal that asks for a **reason** (required, max 500 characters). It then calls #10.
- **After approve / reject:** the list refetches. If that emptied the current page, it steps back one page.

---

## 4. Main files

| Area | Files |
|---|---|
| Pages | `src/pages/Residents/HouseholdsPage.tsx`, `src/pages/Residents/VerificationRequestsPage.tsx` |
| Households UI | `src/Components/Dashboard/Households/` — `ResidentsHeader`, `HouseholdInfoBanner`, `HouseholdGrid`, `HouseholdCard`, `HouseholdProfileModal`, `AddResidentModal`, `residentDisplay.ts`, `householdStyles.ts` |
| Verification UI | `src/Components/Dashboard/VerificationRequests/` — `VerificationInfoBanner`, `VerificationRequestCard`, `ApproveApplicationModal`, `RejectApplicationModal`, `AttachmentViewerModal`, `verificationDisplay.ts` |
| API | `src/redux/features/resident/residentApi.ts`, `src/redux/features/verification/verificationApi.ts` |
| Types | `src/types/resident.type.ts`, `src/types/verification.type.ts` |
| Schemas | `src/schemas/addResident.ts`, `src/schemas/approveResident.ts`, `src/schemas/rejectApplication.ts` |
| Session | `src/utils/authSession.ts` (`community_id`, `MAX_PAGE_LIMIT = 10`), `src/hooks/useUserData.ts`, `src/hooks/useCommunitySync.ts` |

---

## 5. Notes

- A `community_user` account's `/auth/me` has no `community`. If such a session lost its `community_id`, the user has to log out and log in again.
- The Households page has no search box yet, even though `GET /v1/resident` supports `search`.
