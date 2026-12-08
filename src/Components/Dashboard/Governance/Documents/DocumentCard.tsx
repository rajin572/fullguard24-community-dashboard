import { useState } from "react";
import { Pencil, Trash2 } from "lucide-react";
import AttachmentViewerModal from "@/Components/Dashboard/VerificationRequests/AttachmentViewerModal";
import { IGovernanceDocument } from "@/types";
import { formatDocumentDate } from "@/utils/governanceDate";
import { attachmentFileName } from "./documentConstants";
import { useCanManage } from "@/hooks/usePermissions";

const linkClassName =
  "cursor-pointer text-xs font-medium text-blue-400 transition-colors hover:text-blue-300";
const iconButtonClassName =
  "grid size-7 shrink-0 cursor-pointer place-items-center rounded-md text-slate-400 transition-colors hover:bg-white/5";

interface DocumentCardProps {
  governanceDocument: IGovernanceDocument;
  onEdit: (doc: IGovernanceDocument) => void;
  onDelete: (doc: IGovernanceDocument) => void;
}

const DocumentCard: React.FC<DocumentCardProps> = ({
  governanceDocument: doc,
  onEdit,
  onDelete,
}) => {
  const canManage = useCanManage();
  const [isViewerOpen, setIsViewerOpen] = useState(false);
  const fileName = attachmentFileName(doc.attachment);

  return (
    <article className="rounded-2xl border border-white/10 bg-[#0c1322] p-4 shadow-sm">
      <header className="flex items-start justify-between gap-3">
        <h3
          className="line-clamp-3 text-[15px] font-bold leading-tight tracking-tight text-white"
          title={doc.document_title}
        >
          {doc.document_title}
        </h3>
        <div className="-mr-1.5 -mt-1 flex items-center">
          {canManage && (
            <button
              type="button"
              aria-label="Edit document"
              onClick={() => onEdit(doc)}
              className={`${iconButtonClassName} hover:text-white`}
            >
              <Pencil className="size-3.5" />
            </button>
          )}
          {canManage && (
            <button
              type="button"
              aria-label="Delete document"
              onClick={() => onDelete(doc)}
              className={`${iconButtonClassName} hover:text-red-400`}
            >
              <Trash2 className="size-3.5" />
            </button>
          )}
        </div>
      </header>

      <p className="mt-1.5 text-[11px] text-slate-400">
        Added: {formatDocumentDate(doc.created_at)}
      </p>

      <footer className="mt-3 flex items-center justify-between border-t border-white/10 pt-2.5">
        <button
          type="button"
          onClick={() => setIsViewerOpen(true)}
          className={linkClassName}
        >
          Read Document
        </button>
        <a
          href={doc.attachment}
          target="_blank"
          rel="noreferrer"
          download
          className={linkClassName}
        >
          Download
        </a>
      </footer>

      <AttachmentViewerModal
        open={isViewerOpen}
        onOpenChange={setIsViewerOpen}
        proofs={[
          {
            id: String(doc.id),
            name: doc.document_title,
            fileName,
            url: doc.attachment,
          },
        ]}
      />
    </article>
  );
};

export default DocumentCard;
