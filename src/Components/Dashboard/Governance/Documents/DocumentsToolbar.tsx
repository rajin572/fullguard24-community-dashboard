import { Plus } from "lucide-react";
import { Button } from "@/Components/ui/button";
import ReuseSearchInput from "@/Components/ui/CustomUi/ReuseForm/ReuseSearchInput";
import { INDIGO_BUTTON_CLASS } from "../shared/governanceStyles";
import { useCanManage } from "@/hooks/usePermissions";

interface DocumentsToolbarProps {
  onSearchChange: (search: string) => void;
  onPageChange: (page: number) => void;
  onUpload: () => void;
}

const DocumentsToolbar: React.FC<DocumentsToolbarProps> = ({ onSearchChange, onPageChange, onUpload }) => {
  const canManage = useCanManage();

  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-[#0c1322] p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
      <ReuseSearchInput
        className="w-full sm:max-w-80"
        placeholder="Search bylaws, minutes, covenant rules..."
        setSearch={onSearchChange}
        setPage={onPageChange}
      />

      {canManage && (
        <Button
          type="button"
          onClick={onUpload}
          className={`h-9 shrink-0 px-4 sm:h-10 ${INDIGO_BUTTON_CLASS}`}
        >
          <Plus className="size-4" />
          Upload Document
        </Button>
      )}
    </div>
  );
};

export default DocumentsToolbar;
