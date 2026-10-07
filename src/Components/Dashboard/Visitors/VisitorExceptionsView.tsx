import React from "react";
import ReusableTable, { Column } from "@/Components/ui/CustomUi/ReuseableTable";
import { IVisitorExceptionItem } from "@/types";

interface VisitorExceptionsViewProps {
  data: IVisitorExceptionItem[];
  onReviewAndDecide: (item: IVisitorExceptionItem) => void;
  currentPage?: number;
  setCurrentPage?: (page: number) => void;
  limit?: number;
  total?: number;
}

const VisitorExceptionsView: React.FC<VisitorExceptionsViewProps> = ({
  data,
  onReviewAndDecide,
  currentPage = 1,
  setCurrentPage = () => {},
  limit = 10,
  total = data.length,
}) => {
  const columns: Column<IVisitorExceptionItem>[] = [
    {
      header: "VISITOR / SUBJECT",
      accessorKey: "visitorSubject",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 tracking-wider uppercase py-3.5! px-3!",
      cellClassName: "py-3.5! px-3!",
      render: (_, row) => (
        <div className="flex flex-col max-w-[190px]">
          <span className="text-xs sm:text-sm font-semibold text-white tracking-tight truncate">
            {row.visitorSubject}
          </span>
          <span className="text-[11px] text-[#9fb3cf] mt-0.5 truncate">
            {row.details}
          </span>
        </div>
      ),
    },
    {
      header: "DESTINATION HOST",
      accessorKey: "destinationLot",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 tracking-wider uppercase py-3.5! px-3!",
      cellClassName: "py-3.5! px-3!",
      render: (_, row) => (
        <div className="flex flex-col">
          <span className="text-xs sm:text-sm font-semibold text-[#38bdf8]">
            {row.destinationLot}
          </span>
          <span className="text-[11px] text-[#9fb3cf] mt-0.5">
            {row.destinationHost}
          </span>
        </div>
      ),
    },
    {
      header: "EXCEPTION TYPE",
      accessorKey: "exceptionType",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 tracking-wider uppercase py-3.5! px-2.5!",
      cellClassName: "py-3.5! px-2.5!",
      render: (_, row) => (
        <span className="border border-amber-500/40 bg-amber-500/10 text-amber-400 text-[11px] px-2.5 py-0.5 rounded-full font-medium inline-block whitespace-nowrap">
          {row.exceptionType}
        </span>
      ),
    },
    {
      header: "REPORTED TIME",
      accessorKey: "reportedTime",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 tracking-wider uppercase py-3.5! px-2.5!",
      cellClassName: "py-3.5! px-2.5!",
      render: (_, row) => (
        <span className="text-xs text-white whitespace-nowrap">
          {row.reportedTime}
        </span>
      ),
    },
    {
      header: "GATE LOCATION",
      accessorKey: "gateLocation",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 tracking-wider uppercase py-3.5! px-2.5!",
      cellClassName: "py-3.5! px-2.5!",
      render: (_, row) => (
        <span className="text-xs text-[#9fb3cf] whitespace-nowrap">
          {row.gateLocation}
        </span>
      ),
    },
    {
      header: "STATUS",
      accessorKey: "status",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 tracking-wider uppercase py-3.5! px-2.5!",
      cellClassName: "py-3.5! px-2.5!",
      render: (_, row) => {
        if (row.status === "PENDING_REVIEW") {
          return (
            <span className="border border-amber-500/30 bg-amber-500/10 text-[#ffa500] text-[10px] font-bold px-2 py-0.5 rounded-full tracking-wider uppercase inline-block whitespace-nowrap">
              PENDING REVIEW
            </span>
          );
        }
        if (row.status === "RESOLVED_ALLOWED") {
          return (
            <span className="border border-[#11c186]/30 bg-[#11c186]/10 text-[#11c186] text-[10px] font-bold px-2 py-0.5 rounded-full tracking-wider uppercase inline-block whitespace-nowrap">
              RESOLVED ALLOWED
            </span>
          );
        }
        return (
          <span className="border border-red-500/30 bg-red-500/10 text-red-400 text-[10px] font-bold px-2 py-0.5 rounded-full tracking-wider uppercase inline-block whitespace-nowrap">
            RESOLVED DENIED
          </span>
        );
      },
    },
    {
      header: "ACTIONS",
      accessorKey: "_id",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 tracking-wider uppercase py-3.5! px-3! text-right",
      cellClassName: "py-3.5! px-3! text-right",
      render: (_, row) => {
        if (row.status === "PENDING_REVIEW") {
          return (
            <button
              type="button"
              onClick={() => onReviewAndDecide(row)}
              className="bg-[#2061ef] hover:bg-[#1a4ec4] text-white text-xs font-semibold px-3 py-1.5 rounded-lg cursor-pointer transition-colors shadow-sm whitespace-nowrap"
            >
              Review &amp; Decide
            </button>
          );
        }
        return <span className="text-xs text-[#9fb3cf]/70">Resolved</span>;
      },
    },
  ];

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="bg-[#0c1322] border border-white/10 rounded-2xl p-5 shadow-sm">
        <h2 className="text-sm sm:text-base font-bold text-white tracking-tight">
          Gate Exception Review Queue
        </h2>
        <p className="text-xs sm:text-sm text-[#9fb3cf] mt-0.5">
          Arrivals requiring management override, curfew extension, or authorization clarification.
        </p>
      </div>

      {/* Table */}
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
    </div>
  );
};

export default VisitorExceptionsView;
