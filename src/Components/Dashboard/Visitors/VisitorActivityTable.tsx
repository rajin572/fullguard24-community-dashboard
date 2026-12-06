import React from "react";
import ReusableTable, { Column } from "@/Components/ui/CustomUi/ReuseableTable";
import { IVisitorActivity } from "@/types";
import {
  categoryLabel,
  gateTime,
  statusBadgeClass,
  statusLabel,
  visitDateLabel,
  visitTimeRange,
  visitorLot,
} from "./visitorDisplay";

interface VisitorActivityTableProps {
  data: IVisitorActivity[];
  currentPage: number;
  setCurrentPage: (page: number) => void;
  limit: number;
  total: number;
}

const HEADER_CLASS = "text-[11px] font-semibold text-[#9fb3cf]/70 tracking-wider uppercase py-4 px-4";

const VisitorActivityTable: React.FC<VisitorActivityTableProps> = ({
  data,
  currentPage,
  setCurrentPage,
  limit,
  total,
}) => {
  const columns: Column<IVisitorActivity>[] = [
    {
      header: "VISITOR NAME",
      accessorKey: "full_name",
      headerClassName: `${HEADER_CLASS} px-4.5`,
      cellClassName: "py-4 px-4.5",
      render: (_, row) => (
        <div className="flex flex-col">
          <span className="text-sm font-semibold text-white tracking-tight">{row.full_name}</span>
          <span className="text-xs text-[#9fb3cf] mt-0.5">
            {row.phone || "—"} • Pass {row.pass_number}
          </span>
        </div>
      ),
    },
    {
      header: "TYPE",
      accessorKey: "category",
      headerClassName: HEADER_CLASS,
      cellClassName: "py-4 px-4",
      render: (_, row) => (
        <span className="bg-white/5 border border-white/10 text-[#9fb3cf] text-xs px-3 py-1 rounded-full inline-block">
          {categoryLabel(row.category)}
        </span>
      ),
    },
    {
      header: "DESTINATION LOT",
      accessorKey: "resident",
      headerClassName: HEADER_CLASS,
      cellClassName: "py-4 px-4",
      render: (_, row) => (
        <div className="flex flex-col">
          <span className="text-xs sm:text-sm font-semibold text-[#38bdf8]">{visitorLot(row)}</span>
          <span className="text-xs text-[#9fb3cf] mt-0.5">{row.resident?.street ?? ""}</span>
        </div>
      ),
    },
    {
      header: "DATE & TIME",
      accessorKey: "visit_date",
      headerClassName: HEADER_CLASS,
      cellClassName: "py-4 px-4",
      render: (_, row) => (
        <div className="flex flex-col">
          <span className="text-xs font-medium text-white">{visitDateLabel(row)}</span>
          <span className="text-xs text-[#9fb3cf] mt-0.5">{visitTimeRange(row)}</span>
        </div>
      ),
    },
    {
      header: "VEHICLE PLATE",
      accessorKey: "vehicle_license_plate",
      headerClassName: HEADER_CLASS,
      cellClassName: "py-4 px-4",
      render: (_, row) =>
        row.vehicle_license_plate ? (
          <span className="bg-[#080d19] border border-white/10 text-white font-mono text-xs px-2.5 py-1 rounded-md inline-block">
            {row.vehicle_license_plate}
          </span>
        ) : (
          <span className="text-xs text-[#9fb3cf]">—</span>
        ),
    },
    {
      header: "ENTRY / EXIT",
      accessorKey: "checked_in_at",
      headerClassName: HEADER_CLASS,
      cellClassName: "py-4 px-4",
      render: (_, row) => {
        const entry = gateTime(row.checked_in_at);
        const exit = gateTime(row.checked_out_at);
        if (!entry) {
          return (
            <span className="text-xs font-semibold text-[#9fb3cf]">
              {row.status === "upcoming" ? "Expected" : "—"}
            </span>
          );
        }
        return (
          <div className="flex flex-col">
            <span className="text-xs font-semibold text-white">In: {entry}</span>
            {exit && <span className="text-[11px] text-[#9fb3cf] mt-0.5">Out: {exit}</span>}
          </div>
        );
      },
    },
    {
      header: "PASS STATUS",
      accessorKey: "status",
      headerClassName: HEADER_CLASS,
      cellClassName: "py-4 px-4",
      render: (_, row) => (
        <span
          className={`border px-3 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase inline-block whitespace-nowrap ${statusBadgeClass(row.status)}`}
        >
          {statusLabel(row.status)}
        </span>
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

export default VisitorActivityTable;
