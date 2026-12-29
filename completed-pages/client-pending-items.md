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
| 5 | `GET /v1/amenities/:id?date=` | Blocks are ignored: a blocked slot still comes back `Available`. Tested with both `slot_name` formats (the label `Afternoon (1:30 PM – 5:30 PM)` and the name `Afternoon Slot`). The frontend already shows `status` / `is_available` as returned, so this is a backend fix only. |
| 6 | Settings → Users / Roles | Delete-role (`delete role and permissions` in Postman) URL/method not shared. No deactivate/delete-user API. |
| 7 | All pages | Permissions are only hidden in the UI. The API should also check the same strings (`<module>.<page>.view` / `.manage`, see settings-roles-permissions.md) for `community_user` requests. |

## Still to verify (unknown until a live test or the backend developer confirms)

| # | Page | Question | What the code assumes now | Where to change if wrong |
|---|---|---|---|---|
| 1 | Governance → Elections & Results | **Election document row fields.** The sample response of `GET /v1/community/elections/documents/:electionId` was an empty list. **Confirmed 2026-12-07: the file is *not* in a field called `file`** (the page crashed reading it). Still need the real field name from a real response. | The code now accepts `file_url`, `file`, `file_path`, `path`, `url` or `attachment` (relative paths get the file host) and shows "File unavailable" if none is present, so the page no longer crashes. | `electionDocumentUrl()` in `Elections/electionConstants.ts` and `IElectionDocument` in `src/types/governance.type.ts` — once the real name is known, keep only that field. |
| 2 | Governance → Elections & Results | **Status of a candidate added by the admin** (`POST /v1/community/elections/:id/candidates`): does it start as `pending` or `approved`? | Either works: pending candidates appear under Candidate Applications → Pending; only approved ones appear in the standings. If it should be auto-approved but comes back pending, that's a backend change. | — |
| 3 | Security & Incidents | **Status / assign actions.** The assign-guard and completed-incident (incidents) and assign-patrol, resolve and cancel (SOS) requests weren't shared, and there is no guard list API for the officer dropdown. | The incident modal has no "Update Status + Assign Officer" section yet; the pages are read-only. | Add the endpoints to `securityApi.ts`, see security-incidents.md section 4. |
| 4 | Amenities | **`creator_id` for a `community_user`** was not tested live (only `community_admin`). | `getCreatorScope()` sends the user's id. | `src/utils/authSession.ts` |
| 5 | Login / session | **Access-token claims.** The token in the test browser (issued 2026-12-07) only had `iss, iat, exp, nbf, jti, sub, prv, role`. The backend now adds `community_id` and more; the names weren't confirmed. | `readTokenClaims()` reads `community_id`, `user_type` and `permissions` when present (they override the login response), else falls back to `user.community_id` / `user.role.permissions`. | `IAccessTokenClaims` in `src/utils/authSession.ts`. Sign in again and check the decoded payload. |
| 6 | Settings → Roles | **`/auth/me` for a `community_user`**: does `data.role.permissions` come back? Used to refresh permissions on each load. Not tested with a real `community_user` login. | If it's missing, permissions stay as saved at login. | `src/hooks/useSessionSync.ts` |
| 7 | Amenities | **`unpaid_deadline_action` values.** Only `auto_release_notify` was seen in the API. "Keep slot & send reminder" sends `keep_slot_remind` and "Notify property manager only" sends `notify_manager`; both are guesses. | Those two codes. | `UNPAID_DEADLINE_ACTIONS` in `src/schemas/createAmenity.ts` |
| 8 | Amenities → Bookings | **Record office payment** has only been dry-run: there is no booking with `payment_method: "offline"` yet. Also unconfirmed: whether a paid office booking's `payment_status` becomes `paid`, and the exact value of `payment_method` for Pay Later (the code expects `offline`). | Record Payment shows for `payment_method === "offline"` and not paid. | `bookingPaymentInfo()` in `Amenities/amenityConstants.ts` |
| 9 | All phase selects (Add Resident, Compose/Edit Notice, Notices filter) | **`/auth/me` `community.phases` for a `community_user`.** Phases come from `data.community.phases`. For `community_admin` it's there; unknown whether a `community_user`'s `/auth/me` includes `community`. | No phases → the selects show "No phases set up" (Add Resident's select is disabled). | `src/hooks/useCommunityPhases.ts` |
| 10 | Settings → Community Settings | **Does `POST /v1/communities/:id` keep the fields it isn't sent?** The body has no boundary polygon, gatehouses, contract, tier, GPS buffer, guard arming or anti-sleep values. If the API clears missing fields, saving from the community dashboard would wipe them. Also: can a `community_admin` call this endpoint (it is in the admin's Communities folder)? Not saved for real yet. | Sends only the Postman fields. | `buildCommunityFormData` in `CommunitySettings/CommunitySettingsView.tsx` |
