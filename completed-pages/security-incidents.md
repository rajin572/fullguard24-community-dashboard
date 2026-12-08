# Security & Incidents

**Status:** Incidents and Resident SOS Alerts are read-only integrations: list, filters and details come from the API, with no dummy data. The status / assign actions are not built yet (section 4). **Security Overview** still uses dummy data because it has no API.

| Tab | Route | Main file |
|---|---|---|
| Incidents | `/admin/security-incidents` | `src/pages/Security/SecurityPage.tsx` |
| Resident SOS Alerts | `/admin/security-incidents/sos` | `src/Components/Dashboard/Security/ResidentSosAlertsView.tsx` |
| Security Overview | `/admin/security-incidents/overview` | `src/Components/Dashboard/Security/SecurityOverviewView.tsx` (dummy) |

Base URL: `VITE_PUBLIC_SERVER_URL=http://34.51.74.47/api`. `baseQuery` adds `community_id` to every GET.

---

## 1. APIs

All endpoints are in [securityApi.ts](../src/redux/features/security/securityApi.ts) and use the `security` cache tag. All were verified live on 2026-12-08.

| # | Action | Method & URL | Params | Hook |
|---|---|---|---|---|
| 1 | Incidents list | `GET /v1/admin/incident` | `page`, `per_page`, `search` (matches the classification), `status` (`pending` / `in_progress` / `completed`; omitted for all) | `useGetIncidentsQuery` |
| 2 | Incident details | `GET /v1/incident/:id` | — | `useGetIncidentDetailsQuery` |
| 3 | SOS list | `GET /v1/panic-alerts` | `page`, `per_page`, `status` (`active` / `dispatched` / `resolved` / `cancelled`) | `useGetSosAlertsQuery` |
| 4 | SOS details | `GET /v1/panic-alerts/:id` | — | `useGetSosAlertDetailsQuery` |

The incidents list returns `data.counts` (`all`, `pending`, `in_progress`, `completed`) and `data.reports` (a Laravel paginator). The counts feed the "Incidents (N)" tab label and the status filter labels ("Pending (3)").

---

## 2. UI

- **Incidents:**
  - Search, plus a status filter showing counts. The category filter was removed: the API has no param for it.
  - Table columns: ID (`INC-003`), classification + details, location, reporter + lot, reported time, status, **View Detail**.
  - The Priority column stays removed (per design); the severity (`category`) shows in the detail modal instead.
- **Incident detail modal** (`IncidentDetailModal`, loads `GET /v1/incident/:id`):
  - Classification, location, reporter (name, lot, phone), reported time, severity, status, assigned officer / unit, details.
  - Attachment thumbnails open in the shared `AttachmentViewerModal`.
  - Activity log timeline.
- **Resident SOS Alerts:**
  - Status filter and pagination.
  - **Active alerts are red** (the emergency card). Dispatched is amber, resolved green, cancelled grey.
  - Each card shows the alert code, resident + lot, triggered time, responding unit / ETA, audio stream state, and GPS with an "Open in Maps" link.
  - With no alerts under All or Active, it shows the "All Clear" state.
- **SOS detail modal** (`SosAlertDetailModal`): resident contact, timeline (triggered / dispatched / resolved / cancelled), response details, GPS link and audio state.
- **Removed:** the dummy incidents and the dummy SOS alert, the "Toggle View" demo button, and the fake local status / officer update in the incident modal.

---

## 3. Files

- Types: `IIncident`, `IIncidentDetails`, `IIncidentLog`, `IIncidentCounts`, `ISosAlert`, `IGetIncidentsArgs`, `IGetSosAlertsArgs` in `src/types/security.type.ts`. The Overview types are unchanged.
- Helpers: `src/Components/Dashboard/Security/securityConstants.ts` (status configs, `incidentCode`, `personName`, `lotLabel`, `formatReportedTime`, `sosMapUrl`).
- New components: `IncidentStatusBadge`, `SosAlertCard`, `SosAlertDetailModal`.

---

## 4. Not built yet (needs the request details)

The Postman collection also has these actions, but their URLs and bodies weren't shared, so they aren't built:

- Incidents: **assign guard** (POST) and **completed incident** (PUT). The earlier design's "Update Status + Assign Security Officer" section in the incident modal goes here, and also needs a guard list API for the officer dropdown.
- SOS: **assign patrol unit** (POST), **resolve SOS** (PUT), **cancel SOS** (PUT), and possibly **update telemetry** / **audio stream token**.
- Security Overview: no API yet; it still uses `DUMMY_SECURITY_OVERVIEW`.
