# App shell: startup loader, session expired, error and 404 screens

The loader, session-expired and error screens use the same brand look as the sign-in page:
- `BrandBackdrop` and `BrandLogo` in `src/Components/Shared/BrandScreen.tsx`, also used by `AuthLayout`.
- `StatusScreen` in `src/Components/Shared/StatusScreen.tsx`: icon, label, title, text and buttons. `inline` renders it inside the dashboard, so the sidebar stays.

| Screen | When it shows | File |
|---|---|---|
| Startup loader (logo + large `ShieldLoader` + "Securing your session...") | On each dashboard load, until `GET /v1/auth/me` settles. It waits at most 5 s, then shows the dashboard anyway. Also on the `/` → `/admin/overview` redirect. | `ui/CustomUi/Loading.tsx`, gate in `Layout/DashboardLayout.tsx`, `hooks/useSessionSync.ts` |
| Session expired (`/session-expired`) | (1) Any API call returns 401: `baseApi` clears the session and redirects here. (2) A dashboard URL is opened while a user is still saved but the token cookie has expired (`ProtectedRoute` + `hasStoredSession()`). The page clears what's left of the session. Logout still goes straight to sign-in. | `pages/Auth/SessionExpired.tsx` |
| Error page | A page crashes while rendering. Inside `/admin/*` it shows inline with the sidebar; elsewhere it shows full screen. It replaces React Router's raw "Unexpected Application Error" screen. The error message is shown only in development (`import.meta.env.DEV`). | `Shared/RouteErrorPage.tsx`, wired in `Routes/Routes.tsx` (`errorElement`) |
| 404 | Unknown URL (`*` route). Keeps the original lamp design (restored at the client's request). It injects global CSS, so it is never rendered inside the dashboard. | `ui/CustomUi/NotFound/NotFound.tsx` |

**Loaders:** `ui/CustomUi/ShieldLoader.tsx` is a cyan shield with a scan line (`shield-scan` keyframes in `src/index.css`) inside a spinning blue-to-cyan ring. It is used by the startup `Loading` (size `lg`) and by `SpinLoader` (size `sm`), the in-page loader for tables, lists and modals. It replaced the old purple scissor `SpinLoader` at the client's request. Its motion stops when the OS reduced-motion setting is on.

Why the loader waits for `/auth/me`: role permissions are refreshed there, so the sidebar, routes and buttons never flash with stale permissions.

Verified 2026-12-12 with Playwright, using fake local data only (no real sign-in):
- the session-expired and sign-in screens render;
- with no saved user, a dashboard URL goes to `/sign-in`; with a saved user but no token, it goes to `/session-expired`;
- the loader shows while `/auth/me` is pending, and a 401 then lands on `/session-expired`;
- a forced crash (roles API returning a string) showed the inline error page with the sidebar.
