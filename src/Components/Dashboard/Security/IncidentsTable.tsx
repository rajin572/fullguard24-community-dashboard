import React from "react";
import ReusableTable, { Column } from "@/Components/ui/CustomUi/ReuseableTable";
import { IIncident } from "@/types";
import IncidentStatusBadge from "./IncidentStatusBadge";
import { formatReportedTime, incidentCode, lotLabel, personName } from "./securityConstants";

interface IncidentsTableProps {
  data: IIncident[];
  currentPage: number;
  setCurrentPage: (page: number) => void;
  limit: number;
  total: number;
  onSelectIncident: (item: IIncident) => void;
}

const HEADER_CLASS = "text-[11px] font-semibold text-[#9fb3cf]/70 tracking-wider uppercase py-4 px-4";

const IncidentsTable: React.FC<IncidentsTableProps> = ({
  data,
  currentPage,
  setCurrentPage,
  limit,
  total,
  onSelectIncident,
}) => {
  const columns: Column<IIncident>[] = [
    {
      header: "INCIDENT ID",
      accessorKey: "id",
      headerClassName: `${HEADER_CLASS} px-4.5`,
      cellClassName: "py-4 px-4.5",
      render: (_, row) => (
        <span className="font-mono text-xs sm:text-sm text-slate-300 font-medium">{incidentCode(row.id)}</span>
      ),
    },
    {
      header: "CATEGORY",
      accessorKey: "classification",
      headerClassName: HEADER_CLASS,
      cellClassName: "py-4 px-4",
      render: (_, row) => (
        <div className="flex flex-col max-w-xs sm:max-w-md">
          <span className="text-sm font-semibold text-white tracking-tight">{row.classification}</span>
          {row.details && <span className="text-xs text-[#9fb3cf] mt-0.5 line-clamp-1">{row.details}</span>}
        </div>
      ),
    },
    {
      header: "LOCATION",
      accessorKey: "location_details",
      headerClassName: HEADER_CLASS,
      cellClassName: "py-4 px-4",
      render: (_, row) => <span className="text-xs sm:text-sm text-slate-200">{row.location_details || "—"}</span>,
    },
    {
      header: "REPORTED BY",
      accessorKey: "user",
      headerClassName: HEADER_CLASS,
      cellClassName: "py-4 px-4",
      render: (_, row) => (
        <div className="flex flex-col">
          <span className="text-xs sm:text-sm text-white">{personName(row.user) ?? "—"}</span>
          {lotLabel(row.resident?.lot_number) && (
            <span className="text-xs text-[#60a5fa] mt-0.5">{lotLabel(row.resident?.lot_number)}</span>
          )}
        </div>
      ),
    },
    {
      header: "REPORTED",
      accessorKey: "created_at",
      headerClassName: HEADER_CLASS,
      cellClassName: "py-4 px-4",
      render: (_, row) => <span className="text-xs text-[#9fb3cf]">{formatReportedTime(row.created_at)}</span>,
    },
    {
      header: "STATUS",
      accessorKey: "status",
      headerClassName: HEADER_CLASS,
      cellClassName: "py-4 px-4",
      render: (_, row) => <IncidentStatusBadge status={row.status} />,
    },
    {
      header: "ACTION",
      accessorKey: "id",
      headerClassName: `${HEADER_CLASS} text-right`,
      cellClassName: "py-4 px-4 text-right",
      render: (_, row) => (
        <button
          type="button"
          onClick={() => onSelectIncident(row)}
          className="bg-white/5 border border-white/10 hover:bg-white/10 text-white text-xs px-3.5 py-1.5 rounded-lg transition-colors font-medium cursor-pointer"
        >
          View Detail
        </button>
      ),
    },
  ];

  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0c1322] shadow-sm">
      <ReusableTable
        data={data}
        columns={columns}
        scroll={false}
        pagination={total > limit}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        limit={limit}
        total={total}
        containerClassName="border-0 shadow-none bg-transparent"
        tableClassName="bg-transparent"
        headerRowClassName="border-b border-white/10 bg-[#080d19]/80 hover:bg-[#080d19]/80"
        rowClassName="border-b border-white/5 hover:bg-white/[0.02] transition-colors"
      />
    </div>
  );
};

export default IncidentsTable;
