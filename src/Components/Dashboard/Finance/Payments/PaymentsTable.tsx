import React from "react";
import ReusableTable, { Column } from "@/Components/ui/CustomUi/ReuseableTable";
import Tag from "@/Components/ui/CustomUi/ReuseTag";
import { IPaymentRecord } from "@/types";

interface PaymentsTableProps {
  payments: IPaymentRecord[];
  currentPage: number;
  setCurrentPage: (page: number) => void;
  total: number;
  limit?: number;
}

const PaymentsTable: React.FC<PaymentsTableProps> = ({
  payments,
  currentPage,
  setCurrentPage,
  total,
  limit = 10,
}) => {
  const columns: Column<IPaymentRecord>[] = [
    {
      header: "PAYMENT REF",
      accessorKey: "paymentRef",
      headerClassName: "text-[11px] font-semibold text-slate-400 tracking-wider uppercase py-4 px-5",
      cellClassName: "font-mono font-medium text-cyan-400 text-xs py-4 px-5",
      render: (val) => String(val),
    },
    {
      header: "PAYER & LOT",
      accessorKey: "payerName",
      headerClassName: "text-[11px] font-semibold text-slate-400 tracking-wider uppercase py-4 px-5",
      cellClassName: "py-4 px-5",
      render: (_, row) => (
        <div className="flex flex-col">
          <span className="font-semibold text-white text-xs">{row.payerName}</span>
          <span className="text-[11px] text-slate-400">{row.lot}</span>
        </div>
      ),
    },
    {
      header: "AMOUNT",
      accessorKey: "amountJmd",
      headerClassName: "text-[11px] font-semibold text-slate-400 tracking-wider uppercase py-4 px-5",
      cellClassName: "text-emerald-400 font-semibold text-xs py-4 px-5",
      render: (val) => `$${Number(val).toLocaleString()} JMD`,
    },
    {
      header: "PAYMENT METHOD",
      accessorKey: "paymentMethod",
      headerClassName: "text-[11px] font-semibold text-slate-400 tracking-wider uppercase py-4 px-5",
      cellClassName: "py-4 px-5",
      render: (val) => (
        <span className="inline-block bg-[#0b1324] border border-white/10 text-slate-300 px-2.5 py-1 rounded-md text-[11px] font-medium">
          {String(val)}
        </span>
      ),
    },
    {
      header: "DATE & TIME",
      accessorKey: "dateTime",
      headerClassName: "text-[11px] font-semibold text-slate-400 tracking-wider uppercase py-4 px-5",
      cellClassName: "font-mono text-slate-300 text-xs py-4 px-5",
      render: (val) => String(val),
    },
    {
      header: "REFERENCE",
      accessorKey: "reference",
      headerClassName: "text-[11px] font-semibold text-slate-400 tracking-wider uppercase py-4 px-5",
      cellClassName: "font-mono text-cyan-400 text-xs py-4 px-5",
      render: (val) => String(val),
    },
    {
      header: "SETTLEMENT STATUS",
      accessorKey: "settlementStatus",
      headerClassName: "text-[11px] font-semibold text-slate-400 tracking-wider uppercase py-4 px-5 text-right",
      cellClassName: "py-4 px-5 text-right",
      render: (val) => {
        const status = String(val);
        if (status === "Settled") {
          return (
            <Tag
              theme="success"
              className="text-[10px] font-bold tracking-wider px-2.5 py-0.5 rounded-full border border-emerald-500/30"
            >
              ✓ Settled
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
  ];

  return (
    <div className="bg-[#0c1322] border border-white/10 rounded-2xl overflow-hidden shadow-sm">
      <ReusableTable
        data={payments}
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

export default PaymentsTable;
