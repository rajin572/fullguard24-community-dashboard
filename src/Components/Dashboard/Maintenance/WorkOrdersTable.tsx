import React from "react";
import ReusableTable, { Column } from "@/Components/ui/CustomUi/ReuseableTable";
import { IWorkOrderItem } from "@/types";

interface WorkOrdersTableProps {
  data: IWorkOrderItem[];
  currentPage?: number;
  setCurrentPage?: (page: number) => void;
  limit?: number;
  total?: number;
  onSelectWorkOrder: (item: IWorkOrderItem) => void;
}

const WorkOrdersTable: React.FC<WorkOrdersTableProps> = ({
  data,
  currentPage = 1,
  setCurrentPage = () => {},
  limit = 10,
  total = data.length,
  onSelectWorkOrder,
}) => {
  const columns: Column<IWorkOrderItem>[] = [
    {
      header: "TICKET ID",
      accessorKey: "ticketId",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 tracking-wider uppercase py-4 px-4.5",
      cellClassName: "py-4 px-4.5",
      render: (_, row) => (
        <span className="font-mono text-xs sm:text-sm text-slate-300 font-medium">
          {row.ticketId}
        </span>
      ),
    },
    {
      header: "ISSUE TITLE & CATEGORY",
      accessorKey: "issueTitle",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 tracking-wider uppercase py-4 px-4",
      cellClassName: "py-4 px-4",
      render: (_, row) => (
        <div className="flex flex-col max-w-xs sm:max-w-md">
          <span className="text-sm font-semibold text-white tracking-tight">
            {row.issueTitle}
          </span>
          <span className="text-xs text-[#9fb3cf] mt-0.5">
            {row.category}
          </span>
        </div>
      ),
    },
    {
      header: "LOCATION",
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
      header: "PRIORITY",
      accessorKey: "priority",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 tracking-wider uppercase py-4 px-4",
      cellClassName: "py-4 px-4",
      render: (_, row) => {
        if (row.priority === "high" || row.priority === "critical") {
          return (
            <span className="bg-amber-500/15 text-amber-400 border border-amber-500/30 text-xs px-2.5 py-0.5 rounded-full font-medium inline-block">
              {row.priority}
            </span>
          );
        }
        return (
          <span className="bg-white/5 text-[#9fb3cf] border border-white/10 text-xs px-2.5 py-0.5 rounded-full font-medium inline-block">
            {row.priority}
          </span>
        );
      },
    },
    {
      header: "ASSIGNED CONTRACTOR",
      accessorKey: "assignedContractor",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 tracking-wider uppercase py-4 px-4",
      cellClassName: "py-4 px-4",
      render: (_, row) => (
        <span className="text-xs sm:text-sm text-slate-300">
          {row.assignedContractor}
        </span>
      ),
    },
    {
      header: "STATUS",
      accessorKey: "status",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 tracking-wider uppercase py-4 px-4",
      cellClassName: "py-4 px-4",
      render: (_, row) => {
        if (row.status === "IN PROGRESS") {
          return (
            <span className="bg-[#2061ef]/15 text-[#60a5fa] border border-[#2061ef]/30 px-3 py-1 rounded-md text-[10px] font-bold tracking-wider uppercase inline-block">
              IN PROGRESS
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
        if (row.status === "SUBMITTED") {
          return (
            <span className="bg-[#eab308]/15 text-[#facc15] border border-[#eab308]/30 px-3 py-1 rounded-md text-[10px] font-bold tracking-wider uppercase inline-block">
              SUBMITTED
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
      header: "ACTIONS",
      accessorKey: "ticketId",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 tracking-wider uppercase py-4 px-4 text-right",
      cellClassName: "py-4 px-4 text-right",
      render: (_, row) => (
        <button
          type="button"
          onClick={() => onSelectWorkOrder(row)}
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

export default WorkOrdersTable;

