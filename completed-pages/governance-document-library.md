# Governance — Document Library

**Status:** Complete. All data comes from the API, and the page has no dummy or fallback data.

| Page | Route | Main file |
|---|---|---|
| Governance → Document Library | `/admin/governance/documents` | `src/Components/Dashboard/Governance/Documents/DocumentsView.tsx` |

Base URL: `VITE_PUBLIC_SERVER_URL=http://34.51.74.47/api`. `baseQuery` adds `community_id` (from the logged-in user) to the GET calls automatically. The list page size is `per_page=10`.

---

## 1. APIs

All endpoints are in [governanceApi.ts](../src/redux/features/governance/governanceApi.ts) and use the `documentLibrary` cache tag.

| # | Action | Method & URL | Params / Body | Hook |
|---|---|---|---|---|
| 1 | List | `GET /v1/document-library` | Query: `page`, `per_page`, `search`, `community_id` (auto) | `useGetDocumentLibraryQuery` |
| 2 | Details | `GET /v1/document-library/:id` | — | `useGetDocumentLibraryDetailsQuery` |
| 3 | Add | `POST /v1/document-library` | form-data: `document_title`, `attachment` (file) | `useAddDocumentMutation` |
| 4 | Update | `POST /v1/document-library/:id` | form-data: `document_title`, `attachment` (optional file), `_method=PUT` | `useUpdateDocumentMutation` |
| 5 | Delete | `DELETE /v1/document-library/:id` | — | `useDeleteDocumentMutation` |

- `search` matches the document title.
- An unknown id returns `404` "Document not found.".
- Update uses Laravel's `_method=PUT` on a POST, because a real PUT cannot carry a multipart file. Without a new `attachment`, the current file stays.

## 2. Response shape

Type `IGovernanceDocument` in [governance.type.ts](../src/types/governance.type.ts):

| Field | Meaning |
|---|---|
| `id`, `community_id` | Ids |
| `document_title` | Title, can be long |
| `attachment` | Absolute file URL |
| `created_at`, `updated_at` | Timestamps |

The list uses the Laravel paginator (`ILaravelPage`), wrapped in `IApiResponse`.

---

## 3. UI behaviour

- **Header:** the "Document Library (n)" tab count is the list `total`. It shares one request with the tab's first page.
- **Toolbar:**
  - The search box is debounced and goes back to page 1 when you type.
  - The Category filter was removed, as the design asked.
- **Document cards:**
  - Title (up to 3 lines) and the added date
  - **Edit** and **Delete** icons at the top right
  - "Read Document" opens the file in a preview modal (`AttachmentViewerModal`: images and PDFs inline; Word/Excel show Open / Download), and "Download" sends the file
  - The category tag and the file size were removed, as the design asked
- **Upload / Edit modal** (`DocumentFormModal.tsx`):
  - **Add:** Document Title and Document File, both required. One file: PDF, Word, Excel or image, up to 20 MB.
  - **Edit:** loads the details API (#2), prefills the title, and shows the current file; clicking it opens the same preview modal. A new file is optional and replaces the current one.
- **Delete:** a confirmation modal opens first. If deleting the last item on a page, the list moves back one page.
- **Pagination:** appears when there is more than one page.
- **States:** a spinner while loading, a message on error, an empty state ("No documents yet." / "No documents match your search."), and a message when the account has no community.

## 4. Verified

Tested end to end in the browser against the live API, using a test document created and then deleted. The existing data was not changed.

| Check | Result |
|---|---|
| List | Loads, and the header count matches `total` |
| Search | `search=Reprehenderit` returns 1 |
| Add | Returns 200 |
| Edit, title only | Returns 200 |
| Edit, with a new file | Returns 200, and the attachment URL changed |
| Delete | Returns 200, and the count went back |

## 5. Files

| File | Change |
|---|---|
| `src/Components/Dashboard/Governance/Documents/DocumentsView.tsx` | List query, search, pagination, delete confirm, add/edit modal |
| `src/Components/Dashboard/Governance/Documents/DocumentCard.tsx` | API fields, Edit and Delete icons, Read Document opens the preview modal; tag and file size removed |
| `src/Components/Dashboard/Governance/Documents/DocumentsToolbar.tsx` | Search and Upload only; category filter removed |
| `src/Components/Dashboard/Governance/Documents/DocumentFormModal.tsx` | **New:** add and edit in one modal |
| `src/Components/Dashboard/Governance/Documents/documentConstants.ts` | Form defaults and `attachmentFileName` |
| `src/pages/Governance/GovernancePage.tsx` | Document Library tab count from the API |
| `src/redux/features/governance/governanceApi.ts` | The 5 endpoints above |
| `src/redux/tagTypes.ts` | New `documentLibrary` tag |
| `src/types/governance.type.ts` | `IGovernanceDocument`, `IGetGovernanceDocumentsArgs` |
| `src/schemas/uploadDocument.ts` | `uploadDocumentSchema` (file required), `editDocumentSchema` (file optional) |
| `UploadDocumentModal.tsx`, `DocumentCategoryTag.tsx`, `documentDummyData.ts` | **Deleted** |

## 6. Notes

- **Download:** the files are on another server (`34.51.74.47`), so browsers ignore the `download` attribute and open the file in a new tab instead. A true "save as" needs the backend to send a `Content-Disposition: attachment` header, or a download endpoint.
- **Other tabs:** Notices and Meetings are integrated too (see [governance-notices.md](./governance-notices.md), [governance-meetings.md](./governance-meetings.md)). All three tab counts come from the API.
