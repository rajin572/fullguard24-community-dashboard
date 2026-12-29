# Settings → Users, Roles & Permissions

Routes: `/admin/settings/community`, `/admin/settings/users`, `/admin/settings/permissions`.

The **Audit / Activity Log** tab was removed completely (route, tab, sidebar link, types, API stub, sample data).

## 1. APIs

| Use | Method & URL | Params / body | Live check |
|---|---|---|---|
| Roles list (Roles & Permissions tab, tab count, role dropdown in Add User) | `GET /v1/roles` | — (`community_id` is added by `baseQuery`) | ✅ real data (2 roles) |
| Role details (Edit Role prefill) | `GET /v1/roles/:id` | — | ✅ |
| Create role | `POST /v1/roles` | form-data: `name`, `permissions[]` (repeated) | ✅ request shape (dry-run; not sent) |
| Update role | `POST /v1/roles/:id` | form-data: `name`, `permissions[]`, `_method=PUT` | ✅ sent unchanged for role 8 → success |
| Add user | `POST /v1/create-user` | form-data: `first_name`, `last_name`, `email`, `phone`, `user_type`, `role_id`, `password` | ✅ request shape (dry-run; not sent) |
| Users list (Users tab, tab count) | `GET /v1/role-users` | `page`, `per_page` (10), `search` | ⏳ not run in a browser yet |
| User details (View modal) | `GET /v1/role-users/:id` | — | ⏳ not run in a browser yet |
| Change a user's role | `POST /v1/role-users/:id/role` | form-data: `_method=PUT`, `role_id` | ⏳ not run in a browser yet |

- `user_type` is always `community_user` and is not a form field (`AddUserModal.tsx`).
- **Users tab:** a search box, plus a table showing avatar, name, email, role, phone, status, date added and View. **View** opens `RoleUserDetailModal`, which shows contact details, status, last login and the current role's modules. With `settings.users.manage` it also shows a **Change Role** select; **Save Role** stays off until a different role is picked.
- A delete-role request exists in Postman but was not shared, so there is no Delete button.

Code: `src/redux/features/settings/settingsApi.ts`, `src/types/settings.type.ts` (`IRole`), `src/schemas/rolePermissions.ts`, `src/schemas/createCommunityUser.ts`, `src/Components/Dashboard/Settings/RolesPermissions/*`, `src/Components/Dashboard/Settings/UsersRoles/*`.

## 2. Permission model

The catalog lives in `src/utils/permissions.ts` (`PERMISSION_MODULES`). It mirrors the sidebar: every sub-page has two permissions:

- `<module>.<page>.view` shows the page: sidebar link, route and in-page tab.
- `<module>.<page>.manage` shows its action buttons: add, edit, delete, approve, assign, block, sign-off. It only counts together with `.view`.

There are 33 pages, so 66 permissions. Examples: `finance.invoices.view`, `governance.notices.manage`, `settings.roles.manage`.

Rules:
- A `community_admin` can do everything; the checks are skipped.
- A `community_user` gets exactly their role's `permissions`.
- Permission strings outside the catalog (e.g. `user.add` from Postman) are kept untouched on save, and the Edit modal lists them as "Also kept".

Role form (`PermissionMatrixField`):
- Module rows tick or untick all of that module's pages; a partial state shows a minus.
- Ticking Manage also ticks View; unticking View also unticks Manage.

### Where it's enforced (frontend)

| Layer | File |
|---|---|
| Hook: `usePermissions()` (`can`, `canPage`, `canViewPath`) and `useCanManage(pageKey?)`, which reads the current route | `src/hooks/usePermissions.ts` |
| Sidebar: hides pages, and a module when none of its pages are left | `src/Components/Shared/nav-group.tsx` |
| Routes: a page you can't view redirects to another page of the same module, else to the first allowed page, else shows "No pages assigned" | `src/Components/Shared/PermissionGate.tsx` (wraps `<Outlet/>` in `DashboardLayout`) |
| In-page tabs | Residents, Security, Maintenance, Amenities, Finance, Payroll, Governance and Settings headers |
| Action buttons (`canManage && …`) | every create / edit / delete / approve / assign / block / sign-off button across Residents, Maintenance, Amenities, Finance, Payroll, Governance and Settings. The Overview "Approve" uses `residents.verifications.manage`. |

Security pages are read-only for now, so they have no buttons to gate.

### Session

`src/utils/authSession.ts`:
- `readTokenClaims()` decodes the access token. `community_id`, `user_type` and `permissions` are taken from the token when present and win over the login response. `getSessionUser()` also reads `community_id` from the token on every call.
- `updateSessionUser()` patches the saved user.

`src/hooks/useSessionSync.ts` (replaces `useCommunitySync`) calls `GET /v1/auth/me` once per dashboard load. It refreshes `role` and `permissions`, so a role change applies without signing in again, and it fills a missing community id.

**Token today:** the token in the test browser (issued 2026-12-07) only has `iss, iat, exp, nbf, jti, sub, prv, role`. The new claims need a fresh login to check (see client-pending-items.md).

## 3. Verified live (admin session, then a simulated community_user)

- The roles list, Edit prefill and the matrix behaviour work. Update was sent unchanged and succeeded.
- The create-role and create-user bodies are correct (dry-run).
- Simulated community_user with dashboard, verifications (view), invoices (view and manage), payments (view) and roles (view):
  - The sidebar showed only those pages.
  - Finance tabs: only Invoices and Payments.
  - Invoices showed Create Invoice and Batch. Payments had no Record button.
  - Verification cards had no Approve/Reject buttons.
  - Roles showed "View only" and no Create Role button.
  - Redirects: `/finance/fees` → Invoices, `/visitors` → Dashboard, `/residents` → Verification Requests, `/settings/users` → Roles & Permissions.
  - With no permissions, the "No pages assigned" screen showed.

## 4. Open

- Run the three role-users APIs in a browser (added 2026-12-12; the Chrome extension wasn't connected). Deactivate or delete user has no API yet.
- The delete-role API (URL and method).
- Confirm the access-token claim names (`community_id`, `user_type`, `permissions`?) from a fresh login.
- The backend should check these same permission strings server-side. Hiding buttons is UX only.

## Community Settings tab (added 2026-12-29)

`CommunitySettings/CommunitySettingsView.tsx` replaced the old design-only cards (entity form + policies with sample data, now deleted with their types, schema and API stubs).

- **Data:** `GET /v1/auth/me` → `data.community` plus the admin's own `first_name`, `last_name`, `phone`, `email`. No separate GET. `getMe` now provides `tagTypes.auth`, so a save refreshes it, and the phase selects everywhere too.
- **Save:** `POST /v1/communities/:id` (`community.id`) with form-data `admin_first_name`, `admin_last_name`, `admin_phone`, `community_name`, `legal_entity_name`, `classification_type`, `parish`, `city`, `street_address`, `official_email`, `office_phone`, `phases[]`, `_method=PUT` (`useUpdateCommunityMutation`). Only these fields are editable. Schema: `src/schemas/communitySettings.ts` (required texts, valid email/phones, at least one unique phase).
- **Layout:** summary card (name, legal entity · classification, subscription tier, contract dates); editable Community Profile, Community Admin (login email read-only) and Phases (chips + add); read-only Operations & Security (total/registered lots, minimum guard arming, anti-sleep, GPS buffer, boundary points, standing order version, gatehouses). Save Changes / Discard Changes are off until something changes.
- **Who can edit:** `community_admin` with `settings.community.manage`. Everyone else sees the same data read-only (the admin fields are the admin's own name, so a community user can't fill them).
- **Verified 2026-12-29 (real login):** all fields fill from `/auth/me`; adding "Phase 4" sent exactly the Postman body (save blocked, nothing sent); validation (empty name, bad email, duplicate phase) stops the save; Discard restores the values.
- **Not run for real on purpose:** the body has no boundary, gatehouses, contract, tier or security fields. If this API clears fields that aren't sent (as the admin project's guard update does), a save would wipe them. Confirm with the backend before saving for real (also in client-pending-items.md).
