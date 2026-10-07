import React from "react";
import ReusableTable, { Column } from "@/Components/ui/CustomUi/ReuseableTable";
import { IVisitorActivityItem } from "@/types";

interface VisitorActivityTableProps {
  data: IVisitorActivityItem[];
  currentPage?: number;
  setCurrentPage?: (page: number) => void;
  limit?: number;
  total?: number;
}

const VisitorActivityTable: React.FC<VisitorActivityTableProps> = ({
  data,
  currentPage = 1,
  setCurrentPage = () => {},
  limit = 10,
  total = data.length,
}) => {
  const columns: Column<IVisitorActivityItem>[] = [
    {
      header: "VISITOR NAME",
      accessorKey: "visitorName",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 tracking-wider uppercase py-4 px-4.5",
      cellClassName: "py-4 px-4.5",
      render: (_, row) => (
        <div className="flex flex-col">
          <span className="text-sm font-semibold text-white tracking-tight">
            {row.visitorName}
          </span>
          <span className="text-xs text-[#9fb3cf] mt-0.5">
            {row.phone}
          </span>
        </div>
      ),
    },
    {
      header: "TYPE",
      accessorKey: "type",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 tracking-wider uppercase py-4 px-4",
      cellClassName: "py-4 px-4",
      render: (_, row) => (
        <span className="bg-white/5 border border-white/10 text-[#9fb3cf] text-xs px-3 py-1 rounded-full inline-block">
          {row.type}
        </span>
      ),
    },
    {
      header: "DESTINATION LOT",
      accessorKey: "destinationLot",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 tracking-wider uppercase py-4 px-4",
      cellClassName: "py-4 px-4",
      render: (_, row) => (
        <div className="flex flex-col">
          <span className="text-xs sm:text-sm font-semibold text-[#38bdf8]">
            {row.destinationLot}
          </span>
          <span className="text-xs text-[#9fb3cf] mt-0.5">
            {row.destinationStreet}
          </span>
        </div>
      ),
    },
    {
      header: "DATE & TIME",
      accessorKey: "date",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 tracking-wider uppercase py-4 px-4",
      cellClassName: "py-4 px-4",
      render: (_, row) => (
        <div className="flex flex-col">
          <span className="text-xs font-medium text-white">
            {row.date}
          </span>
          <span className="text-xs text-[#9fb3cf] mt-0.5">
            {row.timeRange}
          </span>
        </div>
      ),
    },
    {
      header: "VEHICLE PLATE",
      accessorKey: "vehiclePlate",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 tracking-wider uppercase py-4 px-4",
      cellClassName: "py-4 px-4",
      render: (_, row) => (
        <span className="bg-[#080d19] border border-white/10 text-white font-mono text-xs px-2.5 py-1 rounded-md inline-block">
          {row.vehiclePlate}
        </span>
      ),
    },
    {
      header: "ENTRY / EXIT",
      accessorKey: "entryTime",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 tracking-wider uppercase py-4 px-4",
      cellClassName: "py-4 px-4",
      render: (_, row) => (
        <div className="flex flex-col">
          <span className={`text-xs font-semibold ${row.entryTime === "Expected" ? "text-[#9fb3cf]" : "text-white"}`}>
            {row.entryTime}
          </span>
          {row.exitTime && (
            <span className="text-[11px] text-[#9fb3cf] mt-0.5">
              {row.exitTime}
            </span>
          )}
        </div>
      ),
    },
    {
      header: "PASS STATUS",
      accessorKey: "passStatus",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 tracking-wider uppercase py-4 px-4",
      cellClassName: "py-4 px-4",
      render: (_, row) => {
        if (row.passStatus === "ACTIVE") {
          return (
            <span className="bg-[#11c186]/15 text-[#11c186] border border-[#11c186]/30 px-3 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase inline-block">
              ACTIVE
            </span>
          );
        }
        if (row.passStatus === "UPCOMING") {
          return (
            <span className="bg-[#2061ef]/15 text-[#60a5fa] border border-[#2061ef]/30 px-3 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase inline-block">
              UPCOMING
            </span>
          );
        }
        return (
          <span className="bg-white/5 text-[#9fb3cf] border border-white/10 px-3 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase inline-block">
            COMPLETED
          </span>
        );
      },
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
