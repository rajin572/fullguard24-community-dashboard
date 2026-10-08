import Tag from "@/Components/ui/CustomUi/ReuseTag";
import { GovernanceDocumentCategory } from "@/types";
import { DOCUMENT_CATEGORY_CONFIG } from "./documentConstants";

interface DocumentCategoryTagProps {
  category: GovernanceDocumentCategory;
}

const DocumentCategoryTag: React.FC<DocumentCategoryTagProps> = ({ category }) => (
  <Tag className="rounded border border-indigo-500/60 bg-indigo-500/15 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide text-indigo-300">
    {DOCUMENT_CATEGORY_CONFIG[category].tagLabel}
  </Tag>
);

export default DocumentCategoryTag;
