import React from "react";
import { Printer } from "lucide-react";
import ReuseableModal from "@/Components/ui/CustomUi/ReuseableModal";
import { Button } from "@/Components/ui/button";
import { IInvoice } from "@/types";

interface InvoiceReceiptModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  invoice: IInvoice | null;
}

const InvoiceReceiptModal: React.FC<InvoiceReceiptModalProps> = ({
  open,
  onOpenChange,
  invoice,
}) => {
  if (!invoice) return null;

  return (
    <ReuseableModal
      open={open}
      onOpenChange={onOpenChange}
      title={`Community Invoice: ${invoice.invoiceNumber}`}
      headerClassName="hidden"
      className="bg-[#11192e] border border-white/10 text-white rounded-2xl max-w-lg p-0 overflow-hidden shadow-2xl"
    >
      <div className="p-6">
        {/* Modal Header */}
        <div className="flex items-center justify-between pb-4 border-b border-white/10">
          <h2 className="text-base font-semibold text-white tracking-tight">
            Community Invoice: {invoice.invoiceNumber}
          </h2>
        </div>

        {/* Invoice Summary Data */}
        <div className="mt-5 space-y-3 text-xs">
          <div className="flex items-center justify-between py-1.5 border-b border-white/5">
            <span className="text-slate-400">Resident / Lot:</span>
            <span className="font-semibold text-white">
              {invoice.residentName} ({invoice.lot})
            </span>
          </div>

          <div className="flex items-center justify-between py-1.5 border-b border-white/5">
            <span className="text-slate-400">Charge Category:</span>
            <span className="font-medium text-white">{invoice.chargeCategory}</span>
          </div>

          <div className="flex items-center justify-between py-1.5 border-b border-white/5">
            <span className="text-slate-400">Due Date:</span>
            <span className="font-mono text-white">{invoice.dueDate}</span>
          </div>
        </div>

        {/* Line Item Breakdown Box */}
        <div className="mt-5 bg-[#0b1324] border border-white/10 rounded-xl p-4">
          <span className="text-[11px] font-bold tracking-wider text-slate-400 uppercase block mb-3">
            LINE ITEM BREAKDOWN
          </span>

          <div className="space-y-2.5 text-xs">
            {invoice.lineItems && invoice.lineItems.length > 0 ? (
              invoice.lineItems.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between">
                  <span className="text-slate-300">{item.description}</span>
                  <span className="font-semibold text-white">
                    ${item.amount.toLocaleString()}
                  </span>
                </div>
              ))
            ) : (
              <div className="flex items-center justify-between">
                <span className="text-slate-300">{invoice.chargeCategory}</span>
                <span className="font-semibold text-white">
                  ${invoice.amountJmd.toLocaleString()}
                </span>
              </div>
            )}
          </div>

          {/* Total Amount Due */}
          <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between">
            <span className="text-xs font-semibold text-white">Total Amount Due</span>
            <span className="text-sm font-bold text-amber-400 tracking-tight">
              ${invoice.amountJmd.toLocaleString()} JMD
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-end gap-3 pt-5 mt-5 border-t border-white/10">
          <Button
            type="button"
            variant="outline"
            onClick={() => window.print()}
            className="bg-[#1e293b] border-white/10 text-slate-300 hover:bg-slate-700 hover:text-white text-xs h-9 px-4 rounded-xl cursor-pointer flex items-center gap-1.5"
          >
            <Printer className="size-3.5" />
            <span>Print Receipt</span>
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

export default InvoiceReceiptModal;
