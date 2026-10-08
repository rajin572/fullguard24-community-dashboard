import { getImageUrl } from "@/helpers/config/envConfig";
import { IGovernanceDocument } from "@/types";
import { formatDocumentDate } from "@/utils/governanceDate";
import DocumentCategoryTag from "./DocumentCategoryTag";

const linkClassName =
  "cursor-pointer text-xs font-medium text-blue-400 transition-colors hover:text-blue-300";

interface DocumentCardProps {
  governanceDocument: IGovernanceDocument;
}

const DocumentCard: React.FC<DocumentCardProps> = ({ governanceDocument: doc }) => {
  const fileHref = doc.fileUrl ? `${getImageUrl()}${doc.fileUrl}` : undefined;

  return (
    <article className="rounded-2xl border border-white/10 bg-[#0c1322] p-4 shadow-sm">
      <header className="flex items-center justify-between">
        <DocumentCategoryTag category={doc.category} />
        <span className="text-[11px] text-slate-300">
          {doc.fileFormat} • {doc.fileSize}
        </span>
      </header>

      <h3 className="mt-3 text-[15px] font-bold leading-tight tracking-tight text-white">
        {doc.title}
      </h3>
      <p className="mt-1.5 text-[11px] text-slate-400">
        Added: {formatDocumentDate(doc.addedAt)}
        {doc.isVerified && " · Verified Official Document"}
      </p>

      <footer className="mt-3 flex items-center justify-between border-t border-white/10 pt-2.5">
        <a href={fileHref} target="_blank" rel="noreferrer" className={linkClassName}>
          Read Document
        </a>
        <a href={fileHref} download className={linkClassName}>
          Download
        </a>
      </footer>
    </article>
  );
};

export default DocumentCard;
