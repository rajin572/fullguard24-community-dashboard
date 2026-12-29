# Completed Pages

One file per page whose API integration is complete. Each file covers what changed, which APIs the page calls (method, URL, params / body), how the UI behaves and any backend notes still open.

General API rules (base URL, auth, `community_id`, `per_page`, response format) are in [API_INTEGRATION_RULES.md](../API_INTEGRATION_RULES.md).

| Page | Route(s) | Doc |
|---|---|---|
| Maintenance (Work Orders + Contractor Vendors) | `/admin/maintenance/work-orders`, `/admin/maintenance/contractor-vendors` | [maintenance.md](./maintenance.md) |
| Residents (Households + Verification Requests) | `/admin/residents/households`, `/admin/residents/verifications` | [residents.md](./residents.md) |
| Visitors (Visitor Activity) | `/admin/visitors` | [visitors.md](./visitors.md) |
| Governance → Document Library | `/admin/governance/documents` | [governance-document-library.md](./governance-document-library.md) |
| Governance → Notices | `/admin/governance/notices` | [governance-notices.md](./governance-notices.md) |
| Governance → Meetings & Agendas | `/admin/governance/meetings` | [governance-meetings.md](./governance-meetings.md) |
| Governance → Elections & Results | `/admin/governance/elections` | [governance-elections.md](./governance-elections.md) |
| Amenities (Directory, Bookings, Schedule) | `/admin/amenities/directory`, `/admin/amenities/bookings`, `/admin/amenities/schedule` | [amenities.md](./amenities.md) |
| Security & Incidents (Incidents, Resident SOS Alerts) | `/admin/security-incidents`, `/admin/security-incidents/sos` | [security-incidents.md](./security-incidents.md) |
| Notifications (top-bar bell) | every page | [notifications.md](./notifications.md) |
| App shell: startup loader, session expired, error page, 404 | `/session-expired`, any crash, any unknown URL | [app-shell-screens.md](./app-shell-screens.md) |
| Settings → Users, Roles & Permissions (+ dashboard permission gating) | `/admin/settings/users`, `/admin/settings/permissions` | [settings-roles-permissions.md](./settings-roles-permissions.md) |

**Open questions:** [client-pending-items.md](./client-pending-items.md) lists what still has to come from the client (and open backend issues).
