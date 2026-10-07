import React from "react";
import ReusableTable, { Column } from "@/Components/ui/CustomUi/ReuseableTable";
import { IIncidentItem } from "@/types";

interface IncidentsTableProps {
  data: IIncidentItem[];
  currentPage?: number;
  setCurrentPage?: (page: number) => void;
  limit?: number;
  total?: number;
  onSelectIncident: (item: IIncidentItem) => void;
}

const IncidentsTable: React.FC<IncidentsTableProps> = ({
  data,
  currentPage = 1,
  setCurrentPage = () => {},
  limit = 10,
  total = data.length,
  onSelectIncident,
}) => {
  const columns: Column<IIncidentItem>[] = [
    {
      header: "INCIDENT ID",
      accessorKey: "incidentId",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 tracking-wider uppercase py-4 px-4.5",
      cellClassName: "py-4 px-4.5",
      render: (_, row) => (
        <span className="font-mono text-xs sm:text-sm text-slate-300 font-medium">
          {row.incidentId}
        </span>
      ),
    },
    {
      header: "CATEGORY",
      accessorKey: "category",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 tracking-wider uppercase py-4 px-4",
      cellClassName: "py-4 px-4",
      render: (_, row) => (
        <div className="flex flex-col max-w-xs sm:max-w-md">
          <span className="text-sm font-semibold text-white tracking-tight">
            {row.category}
          </span>
          <span className="text-xs text-[#9fb3cf] mt-0.5 line-clamp-1">
            {row.summary}
          </span>
        </div>
      ),
    },
    {
      header: "LOCATION / PHASE",
      accessorKey: "location",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 tracking-wider uppercase py-4 px-4",
      cellClassName: "py-4 px-4",
      render: (_, row) => (
        <span className="text-xs sm:text-sm text-slate-200">
          {row.location}
        </span>
      ),
    },
    {
      header: "REPORTED",
      accessorKey: "reportedTime",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 tracking-wider uppercase py-4 px-4",
      cellClassName: "py-4 px-4",
      render: (_, row) => (
        <span className="text-xs text-[#9fb3cf]">
          {row.reportedTime}
        </span>
      ),
    },
    {
      header: "PRIORITY",
      accessorKey: "priority",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 tracking-wider uppercase py-4 px-4",
      cellClassName: "py-4 px-4",
      render: (_, row) => {
        if (row.priority === "High") {
          return (
            <span className="bg-rose-500/15 text-rose-400 border border-rose-500/30 text-xs px-2.5 py-0.5 rounded-full font-medium inline-block">
              High
            </span>
          );
        }
        if (row.priority === "Low") {
          return (
            <span className="bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 text-xs px-2.5 py-0.5 rounded-full font-medium inline-block">
              Low
            </span>
          );
        }
        return (
          <span className="bg-amber-500/15 text-amber-400 border border-amber-500/30 text-xs px-2.5 py-0.5 rounded-full font-medium inline-block">
            Medium
          </span>
        );
      },
    },
    {
      header: "STATUS",
      accessorKey: "status",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 tracking-wider uppercase py-4 px-4",
      cellClassName: "py-4 px-4",
      render: (_, row) => {
        if (row.status === "INVESTIGATING") {
          return (
            <span className="bg-[#eab308]/15 text-[#facc15] border border-[#eab308]/30 px-3 py-1 rounded-md text-[10px] font-bold tracking-wider uppercase inline-block">
              INVESTIGATING
            </span>
          );
        }
        if (row.status === "PATROL DISPATCHED") {
          return (
            <span className="bg-[#2061ef]/15 text-[#60a5fa] border border-[#2061ef]/30 px-3 py-1 rounded-md text-[10px] font-bold tracking-wider uppercase inline-block">
              PATROL DISPATCHED
            </span>
          );
        }
        if (row.status === "RESOLVED") {
          return (
            <span className="bg-[#11c186]/15 text-[#11c186] border border-[#11c186]/30 px-3 py-1 rounded-md text-[10px] font-bold tracking-wider uppercase inline-block">
              RESOLVED
            </span>
          );
        }
        return (
          <span className="bg-white/5 text-[#9fb3cf] border border-white/10 px-3 py-1 rounded-md text-[10px] font-bold tracking-wider uppercase inline-block">
            {row.status}
          </span>
        );
      },
    },
    {
      header: "ACTION",
      accessorKey: "incidentId",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 tracking-wider uppercase py-4 px-4 text-right",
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

