import React from "react";
import ReusableTable, { Column } from "@/Components/ui/CustomUi/ReuseableTable";
import Tag from "@/Components/ui/CustomUi/ReuseTag";
import { Button } from "@/Components/ui/button";
import { IExpenseVoucher } from "@/types";
import { useCanManage } from "@/hooks/usePermissions";

interface ExpensesTableProps {
  vouchers: IExpenseVoucher[];
  onViewDetails: (voucher: IExpenseVoucher) => void;
  onSignoff: (voucher: IExpenseVoucher, role: "President" | "Treasurer") => void;
  currentPage: number;
  setCurrentPage: (page: number) => void;
  total: number;
  limit?: number;
}

const ExpensesTable: React.FC<ExpensesTableProps> = ({
  vouchers,
  onViewDetails,
  onSignoff,
  currentPage,
  setCurrentPage,
  total,
  limit = 10,
}) => {
  const canManage = useCanManage();
  const columns: Column<IExpenseVoucher>[] = [
    {
      header: "VOUCHER #",
      accessorKey: "voucherNumber",
      headerClassName: "text-[11px] font-semibold text-slate-400 tracking-wider uppercase py-4 px-5",
      cellClassName: "font-mono font-medium text-amber-400 text-xs py-4 px-5",
      render: (val) => String(val),
    },
    {
      header: "CONTRACTOR / PAYEE",
      accessorKey: "contractorName",
      headerClassName: "text-[11px] font-semibold text-slate-400 tracking-wider uppercase py-4 px-5",
      cellClassName: "py-4 px-5",
      render: (_, row) => (
        <div className="flex flex-col">
          <span className="font-semibold text-white text-xs">{row.contractorName}</span>
          <span className="text-[11px] text-slate-400">{row.contractorSubtitle}</span>
        </div>
      ),
    },
    {
      header: "EXPENSE CATEGORY",
      accessorKey: "expenseCategory",
      headerClassName: "text-[11px] font-semibold text-slate-400 tracking-wider uppercase py-4 px-5",
      cellClassName: "text-slate-300 text-xs py-4 px-5",
      render: (val) => String(val),
    },
    {
      header: "AMOUNT (JMD)",
      accessorKey: "amountJmd",
      headerClassName: "text-[11px] font-semibold text-slate-400 tracking-wider uppercase py-4 px-5",
      cellClassName: "font-semibold text-white text-xs py-4 px-5",
      render: (val) => `$${Number(val).toLocaleString()}`,
    },
    {
      header: "DUE DATE",
      accessorKey: "dueDate",
      headerClassName: "text-[11px] font-semibold text-slate-400 tracking-wider uppercase py-4 px-5",
      cellClassName: "font-mono text-slate-300 text-xs py-4 px-5",
      render: (val) => String(val),
    },
    {
      header: "APPROVAL STATUS",
      accessorKey: "approvalStatus",
      headerClassName: "text-[11px] font-semibold text-slate-400 tracking-wider uppercase py-4 px-5",
      cellClassName: "py-4 px-5",
      render: (val) => {
        const status = String(val);
        if (status === "PAID & DISBURSED") {
          return (
            <Tag
              theme="success"
              className="text-[10px] font-bold tracking-wider px-2.5 py-0.5 rounded-full border border-emerald-500/30"
            >
              PAID & DISBURSED
            </Tag>
          );
        }
        if (status === "AWAITING PRESIDENT") {
          return (
            <span className="inline-block bg-[#1e293b] text-blue-300 border border-blue-500/30 rounded-full px-2.5 py-0.5 text-[10px] font-bold tracking-wider">
              AWAITING PRESIDENT
            </span>
          );
        }
        if (status === "AWAITING TREASURER") {
          return (
            <Tag
              theme="warning"
              className="text-[10px] font-bold tracking-wider px-2.5 py-0.5 rounded-full border border-amber-500/30"
            >
              AWAITING TREASURER
            </Tag>
          );
        }
        return (
          <Tag theme="error" className="text-[10px] font-bold tracking-wider px-2.5 py-0.5 rounded-full">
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
      render: (_, row) => {
        const isAwaitingPresident = row.approvalStatus === "AWAITING PRESIDENT";
        const isAwaitingTreasurer = row.approvalStatus === "AWAITING TREASURER";

        return (
          <div className="flex items-center justify-end gap-2">
            {canManage && isAwaitingPresident && (
              <Button
                size="sm"
                onClick={() => onSignoff(row, "President")}
                className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs py-1 h-8 rounded-lg cursor-pointer font-medium"
              >
                President Sign-off
              </Button>
            )}

            {canManage && isAwaitingTreasurer && (
              <Button
                size="sm"
                onClick={() => onSignoff(row, "Treasurer")}
                className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs py-1 h-8 rounded-lg cursor-pointer font-medium"
              >
                Treasurer Sign-off
              </Button>
            )}

            <Button
              variant="outline"
              size="sm"
              onClick={() => onViewDetails(row)}
              className="bg-[#1e293b] hover:bg-slate-700 text-slate-200 border-white/10 text-xs py-1 h-8 rounded-lg cursor-pointer"
            >
              Voucher Details
            </Button>
          </div>
        );
      },
    },
  ];

  return (
    <div className="bg-[#0c1322] border border-white/10 rounded-2xl overflow-hidden shadow-sm">
      <ReusableTable
        data={vouchers}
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

export default ExpensesTable;
