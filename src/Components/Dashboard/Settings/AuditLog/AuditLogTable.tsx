import { Column } from "@/Components/ui/CustomUi/ReuseableTable";
import { IAuditLogEntry } from "@/types";
import { formatAuditTimestamp } from "@/utils/activityTime";
import SettingsTable from "../SettingsTable";
import AuditActionTag from "./AuditActionTag";

const COLUMNS: Column<IAuditLogEntry>[] = [
  {
    header: "Timestamp",
    accessorKey: "createdAt",
    width: "13%",
    render: (_, row) => (
      <span className="whitespace-nowrap text-[11px] text-slate-300">{formatAuditTimestamp(row.createdAt)}</span>
    ),
  },
  {
    header: "Actor & Role",
    accessorKey: "actorName",
    width: "15%",
    render: (_, row) => (
      <div className="min-w-0">
        <p className="truncate text-[11px] font-semibold text-white">{row.actorName}</p>
        <p className="truncate text-[8px] text-slate-400">{row.actorRole}</p>
      </div>
    ),
  },
  {
    header: "Action",
    accessorKey: "action",
    width: "18%",
    render: (_, row) => <AuditActionTag action={row.action} />,
  },
  {
    header: "Module & Target",
    accessorKey: "module",
    width: "17%",
    render: (_, row) => (
      <div className="min-w-0">
        <p className="truncate text-[11px] font-semibold text-white">{row.module}</p>
        <p className="truncate text-[11px] text-slate-300" title={row.target}>
          {row.target}
        </p>
      </div>
    ),
  },
  {
    header: "Diff / Value",
    accessorKey: "diff",
    width: "15%",
    render: (_, row) => (
      <span className="block truncate text-[11px] text-slate-300" title={row.diff ?? undefined}>
        {row.diff ?? "-"}
      </span>
    ),
  },
  {
    header: "Reason / Justification",
    accessorKey: "reason",
    width: "22%",
    render: (_, row) => (
      <span className="block truncate text-[11px] text-slate-300" title={row.reason}>
        {row.reason}
      </span>
    ),
  },
];

interface AuditLogTableProps {
  logs: IAuditLogEntry[];
  isFetching: boolean;
  currentPage: number;
  setCurrentPage: (page: number) => void;
  limit: number;
  total: number;
}

const AuditLogTable: React.FC<AuditLogTableProps> = ({
  logs,
  isFetching,
  currentPage,
  setCurrentPage,
  limit,
  total,
}) => (
  <SettingsTable
    data={logs}
    columns={COLUMNS}
    isFetching={isFetching}
    fixedLayout
    currentPage={currentPage}
    setCurrentPage={setCurrentPage}
    limit={limit}
    total={total}
  />
);

export default AuditLogTable;
