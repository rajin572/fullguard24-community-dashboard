# Governance — Elections & Results

**Status:** Complete. All data comes from the API, and the page has no dummy or fallback data. Confirmed finished by the developer on 2026-12-07 (tested in their browser). Two backend details are still open, see [client-pending-items.md](./client-pending-items.md) → "Still to verify".

| Page | Route | Main file |
|---|---|---|
| Governance → Elections & Results | `/admin/governance/elections` | `src/Components/Dashboard/Governance/Elections/ElectionsView.tsx` |

Base URL: `VITE_PUBLIC_SERVER_URL=http://34.51.74.47/api`. `baseQuery` adds `community_id` to GET calls. Page size `per_page=10`.

---

## 1. Flow (from the backend developer)

1. An election has **several positions** (created together with the election).
2. To add a candidate: open the election (details API) → pick one of **its positions** → pick a **resident** (searchable, paged picker like Maintenance → Work Orders) → name and lot are filled from the resident → **several manifesto points**.
3. Candidates can be added **only while status is `nomination`** and **today is inside `nomination_starts_at` … `nomination_ends_at`** (both days included). Otherwise the Add Candidate button is disabled and the reason is shown.
4. The status API changes the **status** and toggles **`is_result_published`**.

Status values: `upcoming` → `nomination` → `voting_open` → `voting_closed` → `completed`. Candidate status: `pending` / `approved` / `rejected`.

## 2. APIs

All in [governanceApi.ts](../src/redux/features/governance/governanceApi.ts), cache tag `election`.

| # | Action | Method & URL | Params / Body | Hook |
|---|---|---|---|---|
| 1 | Create election | `POST /v1/community/elections` | form-data: `community_id`, `title`, `description`, `nomination_starts_at`, `nomination_ends_at`, `voting_starts_at`, `voting_ends_at`, `agm_announcement_at` (all `YYYY-MM-DD`), `positions[i][title]`, `positions[i][description]` | `useCreateElectionMutation` |
| 2 | List elections | `GET /v1/community/elections` | `page`, `per_page`, `community_id` (auto) | `useGetElectionsQuery` |
| 3 | Election details | `GET /v1/community/elections/:id` | — (returns `election` with `positions[].candidates[]`, and `turnout`) | `useGetElectionDetailsQuery` |
| 4 | Candidate details | `GET /v1/community/elections/candidates/:id` | — | `useGetCandidateDetailsQuery` |
| 5 | Candidates of an election | `GET /v1/community/elections/candidates/list/:electionId` | `page`, `per_page`, `status` (`pending`/`approved`/`rejected`) | `useGetElectionCandidatesQuery` |
| 6 | Update candidate status | `POST /v1/community/elections/candidates/:id/status` | form-data: `status`, `_method=PUT` | `useUpdateCandidateStatusMutation` |
| 7 | Upload election document | `POST /v1/community/elections/:id/documents` | form-data: `title`, `file`, `file_size` (e.g. "1.5 MB", computed from the file) | `useUploadElectionDocumentMutation` |
| 8 | Election documents | `GET /v1/community/elections/documents/:electionId` | — (plain array, not paginated) | `useGetElectionDocumentsQuery` |
| 9 | Delete election document | `DELETE /v1/community/elections/documents/:documentId` | — | `useDeleteElectionDocumentMutation` |
| 10 | Add candidate | `POST /v1/community/elections/:id/candidates` | form-data: `position_id`, `resident_id`, `name`, `lot_info`, `avatar` (optional file), `manifesto_points[]`, `bio` | `useAddElectionCandidateMutation` |
| 11 | Update election status | `POST /v1/community/elections/:id/status` | form-data: `status`, `is_result_published` (1/0), `_method=PUT` | `useUpdateElectionStatusMutation` |

Not available in the API (so removed from the old design): editing or deleting an election, Start Voting settings (quorum, duration, ballot reset), Review My Ballot, Certify Results / certificate seal.

**Open:** the document row has no `file` field (that guess crashed the page), so the code accepts several likely names via `electionDocumentUrl()`; the real name and the starting status of admin-added candidates are tracked in [client-pending-items.md](./client-pending-items.md).

## 3. Response shapes

In [governance.type.ts](../src/types/governance.type.ts): `IElection` (list row; `positions_count`, `candidates_count`, `votes_count`), `IElectionDetails` (`election` + `positions` with `candidates`, `turnout`: `eligible_households`, `votes_cast`, `turnout_percentage`), `IElectionPosition`, `IElectionCandidate` (`vote_items_count`, optional `position`), `IElectionDocument`.

Dates come as `"2026-12-20T00:00:00.000000Z"` (date only at UTC midnight); the UI reads the date part so no timezone shifts the day.

---

## 4. UI (redesigned for the new API)

- **Elections list** (tab default): "Create Election" button; election cards with status tag, "Results Published" tag, title, description, timeline (Nomination / Voting / AGM), and Positions / Candidates / Votes counts; "Manage Election & Results →" opens the details page. Pagination when needed. The header shows "Elections & Results (n)".
- **Create Election modal:** title, description, the five dates, and positions (add/remove, at least one). Date rules: nomination end ≥ start; voting starts on/after nominations close; voting end ≥ start; AGM on/after voting end.
- **Election details page** (inside the tab, "← All Elections" to go back):
  - **Header:** status + results tags, title, description; **Election Status** dropdown, **Publish Results** toggle (both confirm first, then call API #11 sending both values), **Add Candidate** (disabled with the reason when rule 3 isn't met).
  - **Timeline** (current phase highlighted) and **stats**: voter turnout (votes cast / eligible households, %), positions contested, registered candidates (+ approved count).
  - **Contested Positions & Standings:** each position with its **approved** candidates, votes and %; leader in green; "Winner" tag when results are published. Clicking a candidate opens the candidate profile (API #4: photo, position, lot, status, votes, bio, manifesto points).
  - **Candidate Applications:** Pending / Approved / Rejected tabs (API #5), View / Approve / Reject with a confirmation (API #6), pagination.
  - **Election Documents:** upload (title + file), list with size and date, click to preview (images/PDF inline), delete with confirmation.
- **Add Candidate modal:** Position (this election's positions), Resident (search + pages; fills Name and Lot), Name, Lot, Manifesto Points (add/remove, at least one), Bio, Photo (optional).

## 5. Test checklist

- [ ] List loads; tab count matches `total`
- [ ] Create election with 2 positions → appears in the list
- [ ] Details: positions, candidates, turnout
- [ ] Status change and Publish Results toggle
- [ ] Add Candidate blocked outside nomination; allowed inside → request body matches Postman
- [ ] Candidate applications: approve / reject moves the candidate between tabs
- [ ] Upload / list / preview / delete an election document (confirm the row field names)

## 6. Files

| File | Change |
|---|---|
| `Elections/ElectionsView.tsx` | List of elections, create, opens the details page |
| `Elections/ElectionCard.tsx`, `ElectionTimeline.tsx`, `ElectionBadges.tsx` | **New** |
| `Elections/ElectionDetailView.tsx` | **New:** details page, status/publish confirmation |
| `Elections/ElectionHeaderCard.tsx`, `ElectionStatsRow.tsx` | Rewritten for the API |
| `Elections/ElectionPostsSection.tsx`, `ElectionPostCard.tsx`, `CandidateCard.tsx`, `CandidateAvatar.tsx` | API fields (positions, votes, avatar URL) |
| `Elections/CandidateManifestoModal.tsx` | Loads the candidate details API |
| `Elections/CandidateApplicationsSection.tsx` | **New:** pending/approved/rejected with approve/reject |
| `Elections/ElectionDocumentsSection.tsx`, `UploadElectionDocumentModal.tsx` | **New** |
| `Elections/CreateElectionModal.tsx`, `AddCandidateModal.tsx` | **New** (AddCandidate replaces NominateCandidateModal) |
| `Elections/electionConstants.ts` | Status config, date helpers, add-candidate rule, form-data builders |
| `StartVotingBanner`, `StartVotingModal`, `QuorumSlider`, `BallotStructureSummary`, `CertificationPanel`, `CertificateModal`, `NominateCandidateModal`, `electionDummyData`, `electionUtils` | **Deleted** (no API) |
| `src/schemas/createElection.ts`, `addCandidate.ts` | **New**; `startVoting.ts`, `nominateCandidate.ts` deleted |
| `ReuseForm/FormSearchSelect.tsx`, `Maintenance/ResidentSelectField.tsx` | Optional `onSelectOption` (used to fill name and lot) |
| `src/pages/Governance/GovernancePage.tsx` | Elections tab count |
| `governanceApi.ts`, `tagTypes.ts`, `governance.type.ts` | The 11 endpoints, `election` tag, new types; old election placeholders removed |
