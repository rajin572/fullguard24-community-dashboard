import React from "react";
import ReusableTable, { Column } from "@/Components/ui/CustomUi/ReuseableTable";
import Tag from "@/Components/ui/CustomUi/ReuseTag";
import { Button } from "@/Components/ui/button";
import { IInvoice } from "@/types";

interface InvoicesTableProps {
  invoices: IInvoice[];
  onViewReceipt: (invoice: IInvoice) => void;
  currentPage: number;
  setCurrentPage: (page: number) => void;
  total: number;
  limit?: number;
}

const InvoicesTable: React.FC<InvoicesTableProps> = ({
  invoices,
  onViewReceipt,
  currentPage,
  setCurrentPage,
  total,
  limit = 10,
}) => {
  const columns: Column<IInvoice>[] = [
    {
      header: "INVOICE #",
      accessorKey: "invoiceNumber",
      headerClassName: "text-[11px] font-semibold text-slate-400 tracking-wider uppercase py-4 px-5",
      cellClassName: "font-mono font-medium text-amber-400 text-xs py-4 px-5",
      render: (val) => String(val),
    },
    {
      header: "LOT & RESIDENT",
      accessorKey: "residentName",
      headerClassName: "text-[11px] font-semibold text-slate-400 tracking-wider uppercase py-4 px-5",
      cellClassName: "py-4 px-5",
      render: (_, row) => (
        <div className="flex flex-col">
          <span className="font-semibold text-white text-xs">{row.lot}</span>
          <span className="text-[11px] text-slate-400">{row.residentName}</span>
        </div>
      ),
    },
    {
      header: "CHARGE CATEGORY",
      accessorKey: "chargeCategory",
      headerClassName: "text-[11px] font-semibold text-slate-400 tracking-wider uppercase py-4 px-5",
      cellClassName: "text-slate-300 text-xs py-4 px-5",
      render: (val) => String(val),
    },
    {
      header: "AMOUNT (JMD)",
      accessorKey: "amountJmd",
      headerClassName: "text-[11px] font-semibold text-slate-400 tracking-wider uppercase py-4 px-5",
      cellClassName: "py-4 px-5",
      render: (_, row) => (
        <div className="flex flex-col">
          <span className="font-semibold text-white text-xs">
            ${row.amountJmd.toLocaleString()}
          </span>
          <span className="text-[11px] text-slate-400">
            (${row.amountUsd.toLocaleString()} USD)
          </span>
        </div>
      ),
    },
    {
      header: "DUE DATE",
      accessorKey: "dueDate",
      headerClassName: "text-[11px] font-semibold text-slate-400 tracking-wider uppercase py-4 px-5",
      cellClassName: "font-mono text-slate-300 text-xs py-4 px-5",
      render: (val) => String(val),
    },
    {
      header: "STATUS",
      accessorKey: "status",
      headerClassName: "text-[11px] font-semibold text-slate-400 tracking-wider uppercase py-4 px-5",
      cellClassName: "py-4 px-5",
      render: (val) => {
        const status = String(val);
        if (status === "OVERDUE") {
          return (
            <Tag
              theme="error"
              className="text-[10px] font-bold tracking-wider px-2.5 py-0.5 rounded-full border border-rose-500/30"
            >
              OVERDUE
            </Tag>
          );
        }
        if (status === "PAID") {
          return (
            <Tag
              theme="success"
              className="text-[10px] font-bold tracking-wider px-2.5 py-0.5 rounded-full border border-emerald-500/30"
            >
              PAID
            </Tag>
          );
        }
        return (
          <Tag
            theme="warning"
            className="text-[10px] font-bold tracking-wider px-2.5 py-0.5 rounded-full border border-amber-500/30"
          >
            {status}
          </Tag>
        );
      },
    },
    {
      header: "ACTIONS",
      accessorKey: "_id",
      headerClassName: "text-[11px] font-semibold text-slate-400 tracking-wider uppercase py-4 px-5 text-right",
      cellClassName: "py-4 px-5 text-right",
      render: (_, row) => (
        <Button
          variant="outline"
          size="sm"
          onClick={() => onViewReceipt(row)}
          className="bg-[#1e293b] hover:bg-slate-700 text-slate-200 border-white/10 text-xs py-1 h-8 rounded-lg cursor-pointer"
        >
          View Receipt
        </Button>
      ),
    },
  ];

  return (
    <div className="bg-[#0c1322] border border-white/10 rounded-2xl overflow-hidden shadow-sm">
      <ReusableTable
        data={invoices}
        columns={columns}
        scroll={false}
        pagination={total > limit}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        limit={limit}
        total={total}
        containerClassName="border-0 shadow-none bg-transparent"
        tableClassName="bg-transparent"
        headerClassName="bg-transparent"
        headerRowClassName="border-b border-white/10 bg-[#080d19]/80 hover:bg-[#080d19]/80"
        rowClassName="border-b border-white/5 hover:bg-white/[0.02] transition-colors"
      />
    </div>
  );
};

export default InvoicesTable;
