# Maintenance — Work Orders & Contractor Vendors

**Status:** Complete. All data comes from the API, and the page has no dummy or fallback data.

| Tab | Route |
|---|---|
| Work Orders | `/admin/maintenance/work-orders` |
| Contractor Vendors | `/admin/maintenance/contractor-vendors` |

Base URL: `VITE_PUBLIC_SERVER_URL=http://34.51.74.47/api`. Every path below starts with `/v1`. `baseQuery` adds `community_id` (from the logged-in user) to every GET automatically, and the list page size is `per_page=10`.

---

## 1. APIs

All endpoints are in [src/redux/features/maintenance/maintenanceApi.ts](../src/redux/features/maintenance/maintenanceApi.ts).

### Work Orders

| # | Action | Method & URL | Params / Body | Hook |
|---|---|---|---|---|
| 1 | List work orders | `GET /v1/work-orders` | Query: `page`, `per_page`, `search`, `category`, `status`, `community_id` (auto) | `useGetWorkOrdersQuery` |
| 2 | Work order details | `GET /v1/maintenance-requests/:id` | — | `useGetWorkOrderDetailsQuery` |
| 3 | Create work order | `POST /v1/work-orders` | form-data: `community_id`, `user_id`, `resident_id`, `vendor_id` (optional), `category`, `issue_title`, `description`, `priority`, `location_details`, `attachments[]` (files) | `useAddWorkOrderMutation` |
| 4 | Assign vendor | `POST /v1/work-orders/:id/assign-vendor` | form-data: `vendor_id` | `useAssignWorkOrderVendorMutation` |
| 5 | Complete (resolve) | `POST /v1/work-orders/:id/resolve` | no body | `useResolveWorkOrderMutation` |

- `search` matches ticket number, issue title and location.
- `status` values: `pending`, `in_progress`, `requires_action`, `submitted`, `completed`.
- `priority` values: `low`, `medium`, `high`, `critical`.
- `community_id` in the create body is the logged-in user's community. `user_id` is the logged-in user's id (the person creating the work order).

### Contractor Vendors

| # | Action | Method & URL | Params / Body | Hook |
|---|---|---|---|---|
| 6 | List vendors | `GET /v1/vendors` | Query: `page`, `per_page`, `status` (`all` / `active` / `inactive`), `search`, `community_id` (auto) | `useGetVendorsQuery` |
| 7 | Add vendor | `POST /v1/vendors` | form-data: `community_id`, `company_name`, `service_category`, `contact_person`, `phone`, `email` | `useAddVendorMutation` |
| 8 | Toggle active / inactive | `PUT /v1/vendors/:id/toggle-status` | no body | `useToggleVendorStatusMutation` |

- The Vendors tab sends `status=all` so a deactivated vendor stays on the list and can be switched back on.
- Every vendor picker (create work order, assign vendor) sends `status=active`.

### Cache tags

- Work order queries use the `maintenance` tag. Vendor queries use the new `vendor` tag.
- Creating a work order, assigning a vendor and resolving one invalidate both tags. This keeps the vendor cards' "Active Work Orders" count up to date.

---

## 2. Response shapes

Types are in [src/types/maintenance.type.ts](../src/types/maintenance.type.ts).

| Type | Source |
|---|---|
| `IWorkOrder` | One row of `GET /v1/work-orders` (includes `user` and `vendor`) |
| `IWorkOrderDetails` | `GET /v1/maintenance-requests/:id` (adds `logs`; has no `user`) |
| `IWorkOrderLog` | One activity-log entry |
| `IWorkOrderVendor` | The vendor embedded in a work order: only `id`, `company_name`, `contact_person`, `phone` |
| `IVendor` | One row of `GET /v1/vendors` |

Lists use the Laravel paginator (`ILaravelPage`): `data`, `total`, `per_page`, `last_page`, `current_page`.

Things to handle:
- `attachments` is `null`, not `[]`, when a work order has no photos.
- `vendor` / `vendor_id` is `null` until a vendor is assigned.

---

## 3. Work order status flow (observed on the backend)

```
create WITH vendor_id     → in_progress
create WITHOUT vendor_id  → submitted
assign-vendor             → in_progress   (log: "Contractor Assigned")
resolve                   → completed     (log: "Issue Completed & Tested")
```

---

## 4. UI behaviour

### Work Orders tab
- **Table columns:** Ticket ID, Issue Title & Category, Location, Priority, Assigned Contractor (shows "Unassigned" when no vendor), Status, Actions.
- **Search:** debounced (400 ms). Search, Category and Status each reset to page 1.
- **States:** a skeleton while loading, a message on error, and a message when the account has no community. The table fades while refetching.
- **"Create Work Order" modal:**
  - Fields: Issue Title, Category, Priority, Location, Resident, Contractor Vendor (optional), Description, Photos (optional, max 5, JPG/PNG/WEBP, 10 MB each).
  - **Resident:** a searchable picker over `GET /v1/resident`, with page controls.
  - **Vendor:** a searchable picker over `GET /v1/vendors?status=active`, with page controls.
  - Required-field validation runs before anything is sent.
- **Detail sheet ("View Detail"):** loads `GET /v1/maintenance-requests/:id` and shows:
  - Ticket overview: ID, status, priority, reported date, reported by, assigned contractor with contact and phone
  - Description
  - Photo attachments (click to open)
  - Activity log
- **"Assign Vendor" button:** shows when the ticket has no vendor and is not completed. It opens the **Assign Contractor Vendor** modal, a new design that matches the other maintenance modals. The modal has a searchable, paged picker of active vendors.
- **"Complete" button:** shows only when the status is `in_progress`. A confirmation modal opens first, then the resolve API is called.
- **Header tab counts:** come from the API `total`. No number shows until the data loads.

### Contractor Vendors tab
- **Vendor cards:** company, service category, contact person, phone, email, active work orders count.
- **Status:** a badge ("On-Contract Active" / "Inactive") with a switch that calls the toggle API.
- **"Add New Vendor" modal:** Company / Vendor Name, Service Category, Contact Person, Phone, **Email** (new field, required).
- **Pagination:** appears when there are more than 10 vendors.

---

## 5. Files changed

| File | Change |
|---|---|
| `src/pages/Maintenance/MaintenancePage.tsx` | Work order and vendor queries, filters, pagination, toggle handler. Dummy data removed. |
| `src/redux/features/maintenance/maintenanceApi.ts` | Rewritten with the 8 endpoints above |
| `src/redux/tagTypes.ts` | New `vendor` tag |
| `src/types/maintenance.type.ts` | Backend shapes: `IWorkOrder`, `IWorkOrderDetails`, `IWorkOrderLog`, `IWorkOrderVendor`, `IVendor`, args types |
| `src/schemas/createWorkOrder.ts` | Priority enum, `vendorId`, `attachments`. New `assignVendorSchema`. |
| `src/schemas/addVendor.ts` | `email` added |
| `src/Components/Dashboard/Maintenance/WorkOrdersTable.tsx` | Columns mapped to API fields |
| `src/Components/Dashboard/Maintenance/WorkOrderFilters.tsx` | Category and status options from shared constants |
| `src/Components/Dashboard/Maintenance/CreateWorkOrderModal.tsx` | Real submit, vendor picker, photo upload |
| `src/Components/Dashboard/Maintenance/WorkOrderDetailSheet.tsx` | Loads details. Attachments, activity log, Assign Vendor and Complete actions. |
| `src/Components/Dashboard/Maintenance/AssignVendorModal.tsx` | **New** — assign vendor modal |
| `src/Components/Dashboard/Maintenance/VendorSelectField.tsx` | **New** — active vendor picker |
| `src/Components/Dashboard/Maintenance/ResidentSelectField.tsx` | Now built on the shared picker, with page controls |
| `src/Components/Dashboard/Maintenance/workOrderDisplay.ts` | **New** — categories, priority and status labels, badge styles |
| `src/Components/Dashboard/Maintenance/ContractorVendorsView.tsx` | API fields, status switch, loading / error / empty states |
| `src/Components/Dashboard/Maintenance/AddContractorModal.tsx` | Real submit, Email field, no pre-filled category |
| `src/Components/Dashboard/Maintenance/MaintenanceHeader.tsx` | Hardcoded tab counts removed |
| `src/Components/ui/CustomUi/ReuseForm/FormSearchSelect.tsx` | **New** — reusable searchable, paged form picker for API lists |
| `src/Components/Dashboard/Maintenance/maintenanceDummyData.ts` | **Deleted** |

---

## 6. Open backend notes

- **Vendor search is not supported.** `GET /v1/vendors` ignores `search` (also `searchTerm`, `keyword`, `q`, `company_name`, `name`); it always returns every vendor. The frontend already sends `search`, so the vendor pickers will filter as soon as the backend supports it.
- **No delete API for vendors or work orders.** Test records can only be removed on the backend.
- **Category is free text in the API.** The dashboard offers a fixed list in `workOrderDisplay.ts`: Street Lighting, Gate & Access Barrier, Plumbing, Electrical, Grounds & Landscaping. Update that list if the backend adds a category endpoint or a fixed set.

## 7. Test records created during verification

| Record | State |
|---|---|
| Vendor "Test Electrical Services" | Created through Add Vendor |
| Work order `#MT-4887` "TEST - Flickering lamp post near gate" | Created with Demo Company, then completed |
| Work order `#MT-4421` "TEST - Leaking pipe at clubhouse" | Created without a vendor, then D&D assigned (in progress) |

## Later fixes (2026-12-07)

- **Resident and Vendor pickers didn't scroll with the mouse wheel.** The picker list is portaled outside the modal, and the modal's scroll lock cancelled wheel scrolling for it. `FormSearchSelect` now scrolls its list by hand through the new `src/hooks/useWheelScroll.ts`, which works with or without a modal. Same fix applies to the Resident picker in Governance → Elections → Add Candidate.
- `FormSearchSelect` / `ResidentSelectField` gained an optional `onSelectOption` callback (used by Add Candidate to fill name and lot). Work Orders behave as before.
