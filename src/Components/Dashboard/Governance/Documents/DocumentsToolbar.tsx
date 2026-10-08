import { Plus } from "lucide-react";
import { Button } from "@/Components/ui/button";
import ReuseSearchInput from "@/Components/ui/CustomUi/ReuseForm/ReuseSearchInput";
import ReuseFilterSelect from "@/Components/ui/CustomUi/ReuseForm/ReuseFilterSelect";
import { INDIGO_BUTTON_CLASS } from "../shared/governanceStyles";
import { DOCUMENT_FILTER_OPTIONS } from "./documentConstants";

interface DocumentsToolbarProps {
  category: string;
  onCategoryChange: (category: string) => void;
  onSearchChange: (search: string) => void;
  onUpload: () => void;
}

const DocumentsToolbar: React.FC<DocumentsToolbarProps> = ({
  category,
  onCategoryChange,
  onSearchChange,
  onUpload,
}) => (
  <div className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-[#0c1322] p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
    <ReuseSearchInput
      className="w-full sm:max-w-80"
      placeholder="Search bylaws, minutes, covenant rules..."
      setSearch={onSearchChange}
    />

    <div className="flex items-center gap-3">
      <ReuseFilterSelect
        options={DOCUMENT_FILTER_OPTIONS}
        value={category}
        onChange={onCategoryChange}
        triggerClassName="border-white/30 bg-[#0b1324]"
      />
      <Button
        type="button"
        onClick={onUpload}
        className={`h-9 shrink-0 px-4 sm:h-10 ${INDIGO_BUTTON_CLASS}`}
      >
        <Plus className="size-4" />
        Upload Document
      </Button>
    </div>
  </div>
);

export default DocumentsToolbar;
