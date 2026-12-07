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
