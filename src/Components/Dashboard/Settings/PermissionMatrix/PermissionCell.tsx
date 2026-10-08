import Tag from "@/Components/ui/CustomUi/ReuseTag";
import { cn } from "@/lib/utils";
import { IPermissionCell, PermissionCellStyle } from "@/types";

const CHIP_STYLES: Record<Exclude<PermissionCellStyle, "text">, string> = {
  neutral: "bg-[#1b2740] text-white",
  success: "border border-emerald-500/50 bg-emerald-500/15 text-emerald-400",
  warning: "border border-amber-500/50 bg-amber-500/15 text-amber-400",
  purple: "border border-purple-500/50 bg-purple-500/10 text-purple-300",
};

interface PermissionCellProps {
  cell: IPermissionCell | null;
}

const PermissionCell: React.FC<PermissionCellProps> = ({ cell }) => {
  if (!cell) return <span className="text-xs text-slate-600">-</span>;

  if (cell.style === "text") {
    return <span className="text-[11px] text-slate-200">{cell.label}</span>;
  }

  return (
    <Tag className={cn("rounded-md px-2.5 py-0.5 text-[11px]", CHIP_STYLES[cell.style])}>
      {cell.label}
    </Tag>
  );
};

export default PermissionCell;
