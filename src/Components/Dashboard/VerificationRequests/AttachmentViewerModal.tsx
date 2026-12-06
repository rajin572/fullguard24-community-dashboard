import React, { useState } from "react";
import { ChevronLeft, ChevronRight, Download, ExternalLink, FileText } from "lucide-react";
import ReuseableModal from "@/Components/ui/CustomUi/ReuseableModal";
import { getImageUrl } from "@/helpers/config/envConfig";
import { IDocumentProof } from "@/types";

interface AttachmentViewerModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Every attachment of the request, so the viewer can page through them. */
  proofs: IDocumentProof[];
  /** Attachment shown first. */
  initialIndex?: number;
}

type PreviewKind = "image" | "pdf" | "other";

const IMAGE_EXT = /\.(jpe?g|png|gif|webp|bmp|svg)(\?.*)?$/i;
const PDF_EXT = /\.pdf(\?.*)?$/i;

/**
 * Absolute / blob / data URLs as-is; API paths get the file host prefix.
 * Spaces are escaped because uploads keep their original names ("IMG (3).webp").
 */
const resolveFileUrl = (url?: string) => {
  if (!url) return undefined;
  if (/^(blob:|data:)/i.test(url)) return url;
  const absolute = /^https?:/i.test(url)
    ? url
    : `${(getImageUrl() ?? "").replace(/\/$/, "")}${url.startsWith("/") ? "" : "/"}${url}`;
  return absolute.replace(/ /g, "%20");
};

const previewKind = (proof: IDocumentProof): PreviewKind => {
  const names = [proof.url ?? "", proof.fileName];
  if (names.some((n) => IMAGE_EXT.test(n))) return "image";
  if (names.some((n) => PDF_EXT.test(n))) return "pdf";
  return "other";
};

const NoPreview = ({ message }: { message: string }) => (
  <div className="h-full flex flex-col items-center justify-center gap-3 text-center px-6">
    <div className="size-12 rounded-xl bg-[#2061ef]/15 border border-[#2061ef]/20 flex items-center justify-center text-[#2061ef]">
      <FileText className="size-6" />
    </div>
    <p className="text-sm text-[#9fb3cf] max-w-sm">{message}</p>
  </div>
);

const AttachmentViewerModal: React.FC<AttachmentViewerModalProps> = ({
  open,
  onOpenChange,
  proofs,
  initialIndex = 0,
}) => {
  const [index, setIndex] = useState(initialIndex);
  const [failed, setFailed] = useState(false);

  const proof = proofs[index];
  if (!proof) return null;

  const fileUrl = resolveFileUrl(proof.url);
  const kind = previewKind(proof);
  const hasMany = proofs.length > 1;

  const goTo = (next: number) => {
    setIndex((next + proofs.length) % proofs.length);
    setFailed(false);
  };

  const renderPreview = () => {
    if (!fileUrl) {
      return <NoPreview message="This file isn't available to preview yet." />;
    }
    if (failed) {
      return <NoPreview message="The file couldn't be loaded. Try opening it in a new tab." />;
    }
    if (kind === "image") {
      return (
        <img
          src={fileUrl}
          alt={proof.name}
          onError={() => setFailed(true)}
          className="w-full h-full object-contain"
        />
      );
    }
    if (kind === "pdf") {
      return <iframe src={fileUrl} title={proof.name} className="w-full h-full bg-white" />;
    }
    return <NoPreview message="This file type can't be previewed here. Open it in a new tab or download it." />;
  };

  const actionClass =
    "inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold px-4 py-2 rounded-xl transition-colors";

  return (
    <ReuseableModal
      open={open}
      onOpenChange={onOpenChange}
      maxWidth="sm:max-w-[860px]"
      className="bg-[#10192c] border border-white/10 text-white rounded-2xl p-6"
      title={
        <div className="flex flex-col gap-1 text-left pr-6">
          <span className="text-[10px] font-bold tracking-widest text-[#ffa500] uppercase">
            ATTACHMENT {hasMany ? `${index + 1} OF ${proofs.length}` : ""}
          </span>
          <span className="text-lg sm:text-xl font-bold text-white tracking-tight truncate">
            {proof.name}
          </span>
          <span className="text-xs font-normal text-[#9fb3cf] truncate">
            {proof.fileName}
            {proof.fileSize ? ` (${proof.fileSize})` : ""}
          </span>
        </div>
      }
      footer={
        <div className="flex items-center justify-between gap-3 w-full pt-2 flex-wrap">
          <div className="flex items-center gap-2">
            {hasMany && (
              <>
                <button
                  type="button"
                  onClick={() => goTo(index - 1)}
                  className="size-9 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 flex items-center justify-center cursor-pointer transition-colors"
                  aria-label="Previous attachment"
                >
                  <ChevronLeft className="size-4" />
                </button>
                <button
                  type="button"
                  onClick={() => goTo(index + 1)}
                  className="size-9 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 flex items-center justify-center cursor-pointer transition-colors"
                  aria-label="Next attachment"
                >
                  <ChevronRight className="size-4" />
                </button>
              </>
            )}
          </div>

          <div className="flex items-center gap-2">
            {fileUrl && (
              <>
                <a
                  href={fileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${actionClass} bg-white/5 border border-white/10 hover:bg-white/10 text-white`}
                >
                  <ExternalLink className="size-4" /> Open
                </a>
                <a
                  href={fileUrl}
                  download={proof.fileName}
                  className={`${actionClass} bg-[#2061ef] hover:bg-[#1a52cc] text-white`}
                >
                  <Download className="size-4" /> Download
                </a>
              </>
            )}
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              className="text-xs sm:text-sm font-medium text-[#9fb3cf] hover:text-white px-4 py-2 cursor-pointer transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      }
    >
      <div className="h-[60vh] rounded-xl border border-white/10 bg-[#080d19] overflow-hidden">
        {renderPreview()}
      </div>

      {hasMany && (
        <div className="flex gap-2 mt-3 overflow-x-auto pb-1">
          {proofs.map((item, i) => (
            <button
              key={item.id}
              type="button"
              onClick={() => goTo(i)}
              className={`shrink-0 max-w-[200px] truncate text-[11px] font-medium px-3 py-1.5 rounded-lg border cursor-pointer transition-colors ${
                i === index
                  ? "bg-[#2061ef]/20 border-[#2061ef]/40 text-white"
                  : "bg-white/5 border-white/10 text-[#9fb3cf] hover:text-white"
              }`}
            >
              {item.name}
            </button>
          ))}
        </div>
      )}
    </ReuseableModal>
  );
};

export default AttachmentViewerModal;
