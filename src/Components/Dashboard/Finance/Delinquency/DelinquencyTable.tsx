import React from "react";
import ReusableTable, { Column } from "@/Components/ui/CustomUi/ReuseableTable";
import Tag from "@/Components/ui/CustomUi/ReuseTag";
import { Button } from "@/Components/ui/button";
import { IDelinquencyRecord } from "@/types";
import { useCanManage } from "@/hooks/usePermissions";

interface DelinquencyTableProps {
  records: IDelinquencyRecord[];
  onSetPromise: (record: IDelinquencyRecord) => void;
  onSendReminder: (record: IDelinquencyRecord) => void;
  currentPage: number;
  setCurrentPage: (page: number) => void;
  total: number;
  limit?: number;
}

const DelinquencyTable: React.FC<DelinquencyTableProps> = ({
  records,
  onSetPromise,
  onSendReminder,
  currentPage,
  setCurrentPage,
  total,
  limit = 10,
}) => {
  const canManage = useCanManage();
  const columns: Column<IDelinquencyRecord>[] = [
    {
      header: "LOT NUMBER",
      accessorKey: "lotNumber",
      headerClassName: "text-[11px] font-semibold text-slate-400 tracking-wider uppercase py-4 px-5",
      cellClassName: "text-rose-400 font-bold text-xs py-4 px-5",
      render: (val) => String(val),
    },
    {
      header: "HOMEOWNER",
      accessorKey: "homeownerName",
      headerClassName: "text-[11px] font-semibold text-slate-400 tracking-wider uppercase py-4 px-5",
      cellClassName: "py-4 px-5",
      render: (_, row) => (
        <div className="flex flex-col">
          <span className="font-semibold text-white text-xs">{row.homeownerName}</span>
          <span className="text-[11px] text-slate-400">{row.phone}</span>
        </div>
      ),
    },
    {
      header: "OUTSTANDING AMOUNT",
      accessorKey: "outstandingAmountJmd",
      headerClassName: "text-[11px] font-semibold text-slate-400 tracking-wider uppercase py-4 px-5",
      cellClassName: "text-rose-400 font-semibold text-xs py-4 px-5",
      render: (val) => `$${Number(val).toLocaleString()} JMD`,
    },
    {
      header: "DAYS OVERDUE",
      accessorKey: "daysOverdue",
      headerClassName: "text-[11px] font-semibold text-slate-400 tracking-wider uppercase py-4 px-5",
      cellClassName: "py-4 px-5",
      render: (val) => (
        <span className="inline-block bg-rose-500/10 text-rose-400 border border-rose-500/20 rounded-full px-3 py-0.5 text-xs font-semibold">
          {Number(val)} Days
        </span>
      ),
    },
    {
      header: "LAST PAYMENT",
      accessorKey: "lastPayment",
      headerClassName: "text-[11px] font-semibold text-slate-400 tracking-wider uppercase py-4 px-5",
      cellClassName: "font-mono text-slate-300 text-xs py-4 px-5",
      render: (val) => String(val),
    },
    {
      header: "PLAN STATUS",
      accessorKey: "planStatus",
      headerClassName: "text-[11px] font-semibold text-slate-400 tracking-wider uppercase py-4 px-5",
      cellClassName: "py-4 px-5",
      render: (val) => {
        const status = String(val);
        if (status === "PROMISE TO PAY") {
          return (
            <Tag
              theme="blue"
              className="text-[10px] font-bold tracking-wider px-2.5 py-0.5 rounded-full border border-blue-500/30"
            >
              PROMISE TO PAY
            </Tag>
          );
        }
        if (status === "REMINDER SENT") {
          return (
            <Tag
              theme="warning"
              className="text-[10px] font-bold tracking-wider px-2.5 py-0.5 rounded-full border border-amber-500/30"
            >
              REMINDER SENT
            </Tag>
          );
        }
        return (
          <Tag
            theme="error"
            className="text-[10px] font-bold tracking-wider px-2.5 py-0.5 rounded-full border border-rose-500/30"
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
        <div className="flex items-center justify-end gap-2">
          {canManage && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => onSendReminder(row)}
              className="bg-[#1e293b] hover:bg-slate-700 text-slate-200 border-white/10 text-xs py-1 h-8 rounded-lg cursor-pointer"
            >
              Send Reminder
            </Button>
          )}
          {canManage && (
            <Button
              size="sm"
              onClick={() => onSetPromise(row)}
              className="bg-blue-600 hover:bg-blue-700 text-white text-xs py-1 h-8 rounded-lg cursor-pointer font-medium"
            >
              Set Promise
            </Button>
          )}
        </div>
      ),
    },
  ];

  return (
    <div className="bg-[#0c1322] border border-white/10 rounded-2xl overflow-hidden shadow-sm">
      <ReusableTable
        data={records}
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

export default DelinquencyTable;
