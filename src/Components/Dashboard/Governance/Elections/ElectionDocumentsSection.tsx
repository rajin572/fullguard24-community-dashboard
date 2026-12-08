import { useState } from "react";
import { FileText, Plus, Trash2 } from "lucide-react";
import { Button } from "@/Components/ui/button";
import ConfirmModal from "@/Components/ui/CustomUi/Modal/ConfirmModal";
import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";
import AttachmentViewerModal from "@/Components/Dashboard/VerificationRequests/AttachmentViewerModal";
import { apiErrorMessage } from "@/Components/Dashboard/Households/residentDisplay";
import { IElectionDocument } from "@/types";
import {
  useDeleteElectionDocumentMutation,
  useGetElectionDocumentsQuery,
} from "@/redux/features/governance/governanceApi";
import tryCatchWrapper from "@/utils/tryCatchWrapper";
import { formatDocumentDate } from "@/utils/governanceDate";
import { INDIGO_BUTTON_CLASS } from "../shared/governanceStyles";
import { attachmentFileName } from "../Documents/documentConstants";
import UploadElectionDocumentModal from "./UploadElectionDocumentModal";
import { electionDocumentUrl } from "./electionConstants";
import { useCanManage } from "@/hooks/usePermissions";

interface ElectionDocumentsSectionProps {
  electionId: number;
}

const ElectionDocumentsSection: React.FC<ElectionDocumentsSectionProps> = ({ electionId }) => {
  const canManage = useCanManage();
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [viewing, setViewing] = useState<IElectionDocument | null>(null);
  const [deleting, setDeleting] = useState<IElectionDocument | null>(null);

  // GET /v1/community/elections/documents/:electionId
  const { data, isLoading, isError, error } = useGetElectionDocumentsQuery(electionId, {
    refetchOnMountOrArgChange: true,
  });
  const [deleteDocument, { isLoading: isDeleting }] = useDeleteElectionDocumentMutation();
  const documents = data?.data ?? [];

  // DELETE /v1/community/elections/documents/:documentId
  const handleDelete = async (doc: IElectionDocument) => {
    const res = await tryCatchWrapper(
      deleteDocument,
      { params: { id: doc.id } },
      { toastLoadingMessage: "Deleting document..." }
    );
    if (res?.success) setDeleting(null);
  };

  const renderList = () => {
    if (isLoading) {
      return (
        <div className="flex justify-center py-8">
          <SpinLoader />
        </div>
      );
    }
    if (isError) {
      return <p className="py-6 text-center text-sm text-red-300">{apiErrorMessage(error, "Couldn't load documents.")}</p>;
    }
    if (documents.length === 0) {
      return <p className="py-6 text-center text-sm text-secondbase-color">No election documents uploaded yet.</p>;
    }
    return (
      <ul className="grid grid-cols-1 gap-2 md:grid-cols-2">
        {documents.map((doc) => (
          <li key={doc.id} className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#0b1324] px-3 py-2.5">
            <FileText className="size-5 shrink-0 text-[#8b7bff]" />
            <button
              type="button"
              onClick={() => setViewing(doc)}
              className="min-w-0 flex-1 cursor-pointer text-left"
            >
              <p className="truncate text-xs font-semibold text-white hover:text-blue-300">{doc.title}</p>
              <p className="truncate text-[10px] text-slate-400">
                {electionDocumentUrl(doc)
                  ? [doc.file_size, doc.created_at && formatDocumentDate(doc.created_at)].filter(Boolean).join(" • ")
                  : "File unavailable"}
              </p>
            </button>
            {canManage && (
              <button
                type="button"
                aria-label="Delete document"
                onClick={() => setDeleting(doc)}
                className="grid size-7 shrink-0 cursor-pointer place-items-center rounded-md text-slate-400 transition-colors hover:bg-white/5 hover:text-red-400"
              >
                <Trash2 className="size-3.5" />
              </button>
            )}
          </li>
        ))}
      </ul>
    );
  };

  return (
    <section className="rounded-2xl border border-white/10 bg-[#0c1322] p-5 shadow-sm">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-tight text-white sm:text-base">Election Documents</h2>
          <p className="text-[11px] text-slate-400">Rules, notices and official results shared with residents.</p>
        </div>
        {canManage && (
          <Button type="button" onClick={() => setIsUploadOpen(true)} className={`h-8 px-3.5 ${INDIGO_BUTTON_CLASS}`}>
            <Plus className="size-4" />
            Upload Document
          </Button>
        )}
      </div>

      <div className="mt-3">{renderList()}</div>

      <UploadElectionDocumentModal electionId={electionId} open={isUploadOpen} onOpenChange={setIsUploadOpen} />

      <AttachmentViewerModal
        key={viewing?.id ?? "none"}
        open={viewing != null}
        onOpenChange={(open) => !open && setViewing(null)}
        proofs={
          viewing
            ? [
                {
                  id: String(viewing.id),
                  name: viewing.title,
                  fileName: attachmentFileName(electionDocumentUrl(viewing)) || viewing.title,
                  fileSize: viewing.file_size ?? undefined,
                  url: electionDocumentUrl(viewing) ?? undefined,
                },
              ]
            : []
        }
      />

      <ConfirmModal<IElectionDocument>
        open={deleting != null}
        onCancel={() => setDeleting(null)}
        currentRecord={deleting as IElectionDocument}
        onConfirm={handleDelete}
        title="Delete Election Document"
        description={`Delete "${deleting?.title ?? ""}"? This can't be undone.`}
        confirmText="Delete"
        cancelText="Cancel"
        variant="danger"
        iconPreset="delete"
        loading={isDeleting}
      />
    </section>
  );
};

export default ElectionDocumentsSection;
