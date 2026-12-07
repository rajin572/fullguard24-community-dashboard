import { useState } from "react";
import { FileText } from "lucide-react";
import AttachmentViewerModal from "@/Components/Dashboard/VerificationRequests/AttachmentViewerModal";
import { cn } from "@/lib/utils";
import { attachmentFileName } from "../Documents/documentConstants";

interface AttachmentPreviewLinkProps {
  url: string;
  /** Viewer heading, e.g. "Notice Attachment". */
  title: string;
  /** Text before the file name, e.g. "Current attachment:". */
  label?: string;
  iconClassName?: string;
}

/** Attachment row that previews the file in a modal (images and PDFs inline). */
const AttachmentPreviewLink: React.FC<AttachmentPreviewLinkProps> = ({ url, title, label, iconClassName }) => {
  const [isOpen, setIsOpen] = useState(false);
  const fileName = attachmentFileName(url);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="flex w-full cursor-pointer items-center gap-2 rounded-lg border border-white/15 bg-[#0b1324] px-3 py-2 text-left text-[11px] text-slate-300 transition-colors hover:border-white/30 hover:text-white"
      >
        <FileText className={cn("size-4 shrink-0 text-amber-400", iconClassName)} />
        <span className="min-w-0 flex-1 truncate">
          {label ? `${label} ` : ""}
          {fileName}
        </span>
        <span className="shrink-0 text-blue-400">View</span>
      </button>

      <AttachmentViewerModal
        open={isOpen}
        onOpenChange={setIsOpen}
        proofs={[{ id: url, name: title, fileName, url }]}
      />
    </>
  );
};

export default AttachmentPreviewLink;
