import React from "react";
import { Printer } from "lucide-react";
import ReuseableModal from "@/Components/ui/CustomUi/ReuseableModal";
import { Button } from "@/Components/ui/button";
import { IExpenseVoucher } from "@/types";

interface ExpenseVoucherDetailModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  voucher: IExpenseVoucher | null;
}

const ExpenseVoucherDetailModal: React.FC<ExpenseVoucherDetailModalProps> = ({
  open,
  onOpenChange,
  voucher,
}) => {
  if (!voucher) return null;

  return (
    <ReuseableModal
      open={open}
      onOpenChange={onOpenChange}
      title={`Expense Voucher: ${voucher.voucherNumber}`}
      headerClassName="hidden"
      className="bg-[#11192e] border border-white/10 text-white rounded-2xl max-w-lg p-0 overflow-hidden shadow-2xl"
    >
      <div className="p-6">
        {/* Modal Header */}
        <div className="flex items-center justify-between pb-4 border-b border-white/10">
          <h2 className="text-base font-semibold text-white tracking-tight">
            Expense Voucher: {voucher.voucherNumber}
          </h2>
        </div>

        {/* Voucher Main Details */}
        <div className="mt-5 space-y-3 text-xs">
          <div className="flex items-center justify-between py-1.5 border-b border-white/5">
            <span className="text-slate-400">Vendor / Payee:</span>
            <span className="font-semibold text-white">{voucher.contractorName}</span>
          </div>

          <div className="flex items-center justify-between py-1.5 border-b border-white/5">
            <span className="text-slate-400">Category:</span>
            <span className="font-medium text-white">{voucher.expenseCategory}</span>
          </div>

          <div className="flex items-center justify-between py-1.5 border-b border-white/5">
            <span className="text-slate-400">Amount:</span>
            <span className="font-bold text-amber-400">
              ${voucher.amountJmd.toLocaleString()} JMD
            </span>
          </div>

          <div className="flex items-center justify-between py-1.5 border-b border-white/5">
            <span className="text-slate-400">Status:</span>
            <span className="font-semibold text-emerald-400">
              {voucher.approvalStatus.replace(" & DISBURSED", "")}
            </span>
          </div>
        </div>

        {/* Description */}
        <div className="mt-4 pt-3 border-t border-white/10">
          <span className="text-slate-400 text-xs block mb-1">Description:</span>
          <p className="text-xs text-slate-200 leading-relaxed bg-[#0b1324] border border-white/5 rounded-xl p-3">
            {voucher.description}
          </p>
        </div>

        {/* Sign-off Ledger */}
        <div className="mt-4 pt-3 border-t border-white/10 space-y-1.5 text-xs text-slate-300">
          <div className="text-slate-400">
            Prepared by: {voucher.preparedBy || "Marcus Campbell (Treasurer)"}
          </div>
          <div>
            Treasurer: {voucher.treasurerSignoff || "Marcus Campbell"}
          </div>
          {voucher.presidentSignoff && (
            <div>President: {voucher.presidentSignoff}</div>
          )}
          {voucher.bankReference && (
            <div className="text-slate-400">
              Bank Reference: {voucher.bankReference}
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end gap-3 pt-5 mt-5 border-t border-white/10">
          <Button
            type="button"
            variant="outline"
            onClick={() => window.print()}
            className="bg-[#1e293b] border-white/10 text-slate-300 hover:bg-slate-700 hover:text-white text-xs h-9 px-4 rounded-xl cursor-pointer flex items-center gap-1.5"
          >
            <Printer className="size-3.5" />
            <span>Print Voucher</span>
          </Button>
          <Button
            type="button"
            onClick={() => onOpenChange(false)}
            className="bg-orange-500 hover:bg-orange-600 text-white font-medium text-xs h-9 px-5 rounded-xl cursor-pointer transition-all"
          >
            Close
          </Button>
        </div>
      </div>
    </ReuseableModal>
  );
};

export default ExpenseVoucherDetailModal;
