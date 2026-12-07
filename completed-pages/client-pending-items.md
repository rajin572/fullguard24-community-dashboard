# Items to confirm with the client

Things built with a placeholder because the real values haven't been given yet. When the client answers, update the code listed and remove the item here.

| # | Page | What's needed | Placeholder used now | Where to change |
|---|---|---|---|---|
| 1 | Governance → Meetings & Agendas | The list of **meeting classification** options (the backend stores any text in `meeting_classification`) | `AGM`, `Town Hall`, `Executive Committee`, `Special General Meeting` | `MEETING_CLASSIFICATIONS` in `src/schemas/scheduleMeeting.ts` |
| 2 | Governance → Notices | Whether **Notice Type** should be a fixed list instead of free text | Free text input (e.g. "Maintenance") | `noticeType` field in `CommunityNotices/ComposeNoticeModal.tsx` and `src/schemas/composeNotice.ts` |

## Backend issues (for the backend developer, not the client)

| # | API | Issue |
|---|---|---|
| 1 | `POST /v1/meetings/:id` (`_method=PUT`) | An empty `meeting_link` is ignored and the old link is kept, so a link can't be removed. |
| 2 | `GET /v1/notices?search=` | Search doesn't match `location`. |
| 3 | `GET /v1/vendors?search=` | Search is ignored (see maintenance.md). |
| 4 | Document Library / Notice attachments | Files come from another origin without `Content-Disposition: attachment`, so "Download" opens the file instead of saving it. |

## Still to verify (unknown until a live test or the backend developer confirms)

| # | Page | Question | What the code assumes now | Where to change if wrong |
|---|---|---|---|---|
| 1 | Governance → Elections & Results | **Election document row fields.** The sample response of `GET /v1/community/elections/documents/:electionId` was an empty list. **Confirmed 2026-12-07: the file is *not* in a field called `file`** (the page crashed reading it). Still need the real field name from a real response. | The code now accepts `file_url`, `file`, `file_path`, `path`, `url` or `attachment` (relative paths get the file host) and shows "File unavailable" if none is present, so the page no longer crashes. | `electionDocumentUrl()` in `Elections/electionConstants.ts` and `IElectionDocument` in `src/types/governance.type.ts` — once the real name is known, keep only that field. |
| 2 | Governance → Elections & Results | **Status of a candidate added by the admin** (`POST /v1/community/elections/:id/candidates`): does it start as `pending` or `approved`? | Either works: pending candidates appear under Candidate Applications → Pending; only approved ones appear in the standings. If it should be auto-approved but comes back pending, that's a backend change. | — |
| 3 | Security & Incidents → Incidents | **Incident status update with officer assignment** (design only, no API yet). The detail modal changes the status and assigns a security officer in one action; the officer is required for every status except `REPORTED`. | The commented-out call sends `PATCH /admin/security/incidents/:id/status` with `{ status, assignedOfficerId }`, and the officer list comes from the guard roster. Both are placeholders until the backend gives the real endpoint and officer list API. | `IncidentDetailModal.tsx`, `IUpdateIncidentStatusPayload` in `src/types/security.type.ts`. |
