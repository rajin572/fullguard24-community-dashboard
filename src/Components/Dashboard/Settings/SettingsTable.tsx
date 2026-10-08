import ReusableTable, { Column } from "@/Components/ui/CustomUi/ReuseableTable";
import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";
import { cn } from "@/lib/utils";

interface SettingsTableProps<T> {
  data: T[];
  columns: Column<T>[];
  isFetching?: boolean;
  fixedLayout?: boolean;
  currentPage?: number;
  setCurrentPage?: (page: number) => void;
  limit?: number;
  total?: number;
}

const SettingsTable = <T,>({
  data,
  columns,
  isFetching = false,
  fixedLayout = false,
  currentPage,
  setCurrentPage,
  limit = 10,
  total = data.length,
}: SettingsTableProps<T>) => {
  const paddedColumns = columns.map((column) => ({
    ...column,
    headerClassName: cn("py-3", column.headerClassName),
    cellClassName: cn("py-2.5", column.cellClassName),
  }));

  if (isFetching) {
    return (
      <div className="flex justify-center py-20">
        <SpinLoader />
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0c1322] shadow-sm">
      <ReusableTable
        data={data}
        columns={paddedColumns}
        scroll={false}
        pagination={total > limit}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        limit={limit}
        total={total}
        containerClassName="border-0 shadow-none bg-transparent"
        tableClassName={cn("bg-transparent", fixedLayout && "table-fixed")}
        headerRowClassName="border-b border-white/10 bg-[#080d19]/80 hover:bg-[#080d19]/80"
        rowClassName="border-b border-white/5 last:border-b-0 hover:bg-white/[0.02]"
      />
    </div>
  );
};

export default SettingsTable;
