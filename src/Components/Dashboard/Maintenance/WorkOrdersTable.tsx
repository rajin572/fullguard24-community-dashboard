import React from "react";
import ReusableTable, { Column } from "@/Components/ui/CustomUi/ReuseableTable";
import { IWorkOrder } from "@/types";
import { cn } from "@/lib/utils";
import {
  isUrgentPriority,
  workOrderPriorityLabel,
  workOrderStatusBadge,
  workOrderStatusLabel,
} from "./workOrderDisplay";

interface WorkOrdersTableProps {
  data: IWorkOrder[];
  currentPage?: number;
  setCurrentPage?: (page: number) => void;
  limit?: number;
  total?: number;
  onSelectWorkOrder: (item: IWorkOrder) => void;
}

const WorkOrdersTable: React.FC<WorkOrdersTableProps> = ({
  data,
  currentPage = 1,
  setCurrentPage = () => {},
  limit = 10,
  total = data.length,
  onSelectWorkOrder,
}) => {
  const columns: Column<IWorkOrder>[] = [
    {
      header: "TICKET ID",
      accessorKey: "ticket_number",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 tracking-wider uppercase py-4 px-4.5",
      cellClassName: "py-4 px-4.5",
      render: (_, row) => (
        <span className="font-mono text-xs sm:text-sm text-slate-300 font-medium">
          {row.ticket_number}
        </span>
      ),
    },
    {
      header: "ISSUE TITLE & CATEGORY",
      accessorKey: "issue_title",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 tracking-wider uppercase py-4 px-4",
      cellClassName: "py-4 px-4",
      render: (_, row) => (
        <div className="flex flex-col max-w-xs sm:max-w-md">
          <span className="text-sm font-semibold text-white tracking-tight">
            {row.issue_title}
          </span>
          <span className="text-xs text-[#9fb3cf] mt-0.5">
            {row.category}
          </span>
        </div>
      ),
    },
    {
      header: "LOCATION",
      accessorKey: "location_details",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 tracking-wider uppercase py-4 px-4",
      cellClassName: "py-4 px-4",
      render: (_, row) => (
        <span className="text-xs sm:text-sm text-slate-200">
          {row.location_details}
        </span>
      ),
    },
    {
      header: "PRIORITY",
      accessorKey: "priority",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 tracking-wider uppercase py-4 px-4",
      cellClassName: "py-4 px-4",
      render: (_, row) => (
        <span
          className={cn(
            "text-xs px-2.5 py-0.5 rounded-full font-medium inline-block border",
            isUrgentPriority(row.priority)
              ? "bg-amber-500/15 text-amber-400 border-amber-500/30"
              : "bg-white/5 text-[#9fb3cf] border-white/10"
          )}
        >
          {workOrderPriorityLabel(row.priority)}
        </span>
      ),
    },
    {
      header: "ASSIGNED CONTRACTOR",
      accessorKey: "vendor",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 tracking-wider uppercase py-4 px-4",
      cellClassName: "py-4 px-4",
      render: (_, row) => (
        <span className={cn("text-xs sm:text-sm", row.vendor ? "text-slate-300" : "text-[#9fb3cf]/70 italic")}>
          {row.vendor?.company_name ?? "Unassigned"}
        </span>
      ),
    },
    {
      header: "STATUS",
      accessorKey: "status",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 tracking-wider uppercase py-4 px-4",
      cellClassName: "py-4 px-4",
      render: (_, row) => (
        <span
          className={cn(
            "px-3 py-1 rounded-md text-[10px] font-bold tracking-wider uppercase inline-block border whitespace-nowrap",
            workOrderStatusBadge(row.status)
          )}
        >
          {workOrderStatusLabel(row.status)}
        </span>
      ),
    },
    {
      header: "ACTIONS",
      accessorKey: "id",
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

