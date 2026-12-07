import { useState } from "react";
import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";
import ReusablePagination from "@/Components/ui/CustomUi/ReusablePagination";
import ConfirmModal from "@/Components/ui/CustomUi/Modal/ConfirmModal";
import { apiErrorMessage } from "@/Components/Dashboard/Households/residentDisplay";
import { IGovernanceDocument } from "@/types";
import {
  useDeleteDocumentMutation,
  useGetDocumentLibraryQuery,
} from "@/redux/features/governance/governanceApi";
import useUserData from "@/hooks/useUserData";
import { MAX_PAGE_LIMIT } from "@/utils/authSession";
import tryCatchWrapper from "@/utils/tryCatchWrapper";
import DocumentCard from "./DocumentCard";
import DocumentsToolbar from "./DocumentsToolbar";
import DocumentFormModal from "./DocumentFormModal";

const DocumentsView: React.FC = () => {
  const communityId = useUserData()?.communityId ?? null;
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [deleting, setDeleting] = useState<IGovernanceDocument | null>(null);

  // GET /v1/document-library?page=&per_page=&search=
  const { data, isLoading, isFetching, isError, error } = useGetDocumentLibraryQuery(
    { page, per_page: MAX_PAGE_LIMIT, search: search.trim() || undefined },
    { skip: communityId == null, refetchOnMountOrArgChange: true }
  );
  const [deleteDocument, { isLoading: isDeleting }] = useDeleteDocumentMutation();

  const documents = data?.data?.data ?? [];
  const total = data?.data?.total ?? 0;
  const perPage = data?.data?.per_page ?? MAX_PAGE_LIMIT;
  const lastPage = data?.data?.last_page ?? 1;

  const openAdd = () => {
    setEditingId(null);
    setIsFormOpen(true);
  };

  const openEdit = (doc: IGovernanceDocument) => {
    setEditingId(doc.id);
    setIsFormOpen(true);
  };

  // DELETE /v1/document-library/:id
  const handleDelete = async (doc: IGovernanceDocument) => {
    const res = await tryCatchWrapper(
      deleteDocument,
      { params: { id: doc.id } },
      { toastLoadingMessage: "Deleting document..." }
    );
    if (res?.success) {
      setDeleting(null);
      if (documents.length === 1 && page > 1) setPage(page - 1);
    }
  };

  const renderDocuments = () => {
    if (communityId == null) {
      return (
        <div className="py-10 text-center text-sm text-secondbase-color">
          This account isn't linked to a community yet, so documents can't be loaded.
        </div>
      );
    }
    if (isLoading) {
      return (
        <div className="flex justify-center py-20">
          <SpinLoader />
        </div>
      );
    }
    if (isError) {
      return (
        <div className="py-10 text-center text-sm text-red-300">
          {apiErrorMessage(error, "Couldn't load documents.")}
        </div>
      );
    }
    if (documents.length === 0) {
      return (
        <div className="py-10 text-center text-sm text-secondbase-color">
          {search.trim() ? "No documents match your search." : "No documents yet."}
        </div>
      );
    }
    return (
      <div
        className={`grid grid-cols-1 items-start gap-5 transition-opacity md:grid-cols-2 xl:grid-cols-3 ${isFetching ? "opacity-60" : ""}`}
      >
        {documents.map((doc) => (
          <DocumentCard key={doc.id} governanceDocument={doc} onEdit={openEdit} onDelete={setDeleting} />
        ))}
      </div>
    );
  };

  return (
    <div className="space-y-5">
      <DocumentsToolbar onSearchChange={setSearch} onPageChange={setPage} onUpload={openAdd} />

      {renderDocuments()}

      {lastPage > 1 && (
        <ReusablePagination currentPage={page} setCurrentPage={setPage} limit={perPage} total={total} />
      )}

      <DocumentFormModal
        key={editingId ?? "new"}
        open={isFormOpen}
        onOpenChange={setIsFormOpen}
        documentId={editingId}
        onSuccess={() => {
          if (editingId == null) setPage(1);
        }}
      />

      <ConfirmModal<IGovernanceDocument>
        open={deleting != null}
        onCancel={() => setDeleting(null)}
        currentRecord={deleting as IGovernanceDocument}
        onConfirm={handleDelete}
        title="Delete Document"
        description={`Delete "${deleting?.document_title ?? ""}" from the library? This can't be undone.`}
        confirmText="Delete"
        cancelText="Cancel"
        variant="danger"
        iconPreset="delete"
        loading={isDeleting}
      />
    </div>
  );
};

export default DocumentsView;
