# Completed Pages

One file per page whose API integration is complete. Each file covers what changed, which APIs the page calls (method, URL, params / body), how the UI behaves and any backend notes still open.

General API rules (base URL, auth, `community_id`, `per_page`, response format) are in [API_INTEGRATION_RULES.md](../API_INTEGRATION_RULES.md).

| Page | Route(s) | Doc |
|---|---|---|
| Maintenance (Work Orders + Contractor Vendors) | `/admin/maintenance/work-orders`, `/admin/maintenance/contractor-vendors` | [maintenance.md](./maintenance.md) |
| Residents (Households + Verification Requests) | `/admin/residents/households`, `/admin/residents/verifications` | [residents.md](./residents.md) |
| Visitors (Visitor Activity) | `/admin/visitors` | [visitors.md](./visitors.md) |
