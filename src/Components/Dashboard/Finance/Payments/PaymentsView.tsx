import React, { useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/Components/ui/button";
import PaymentsTable from "./PaymentsTable";
import RecordPaymentModal from "./RecordPaymentModal";
import { DUMMY_PAYMENTS } from "../financeDummyData";
import { useCanManage } from "@/hooks/usePermissions";
// import { useGetPaymentsQuery } from "@/redux/features/finance/financeApi";

const PaymentsView: React.FC = () => {
  const canManage = useCanManage();
  const [currentPage, setCurrentPage] = useState(1);
  const [isRecordOpen, setIsRecordOpen] = useState(false);

  // Real API integration stub (commented out per AGENTS.md §2.8)
  /*
  const { data: apiData, isFetching } = useGetPaymentsQuery(
    { page: currentPage, limit: 10 },
    { refetchOnMountOrArgChange: true }
  );
  */

  // Design-only phase fallback
  const payments = DUMMY_PAYMENTS;
  const total = payments.length;

  return (
    <div className="space-y-4">
      {/* Section Header Card */}
      <div className="bg-[#11192e] border border-white/10 rounded-2xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-base font-semibold text-white tracking-tight">
            Verified Collections Stream
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Multi-gateway settlements: Lynk, NCB PayExpress, WiPay, eZeePayments, and manual bank wires.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          {canManage && (
            <Button
              type="button"
              onClick={() => setIsRecordOpen(true)}
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-xs h-9 px-4 rounded-xl cursor-pointer shadow-sm flex items-center gap-1.5 transition-all"
            >
              <Plus className="size-4" />
              <span>+ Record Payment</span>
            </Button>
          )}

          <div className="bg-[#0b1324] border border-white/10 text-slate-300 text-xs font-medium px-3.5 py-2 rounded-xl select-none">
            JMD Currency Primary
          </div>
        </div>
      </div>

      {/* Payments Table */}
      <PaymentsTable
        payments={payments}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        total={total}
      />

      {/* Record Payment Modal */}
      <RecordPaymentModal
        open={isRecordOpen}
        onOpenChange={setIsRecordOpen}
      />
    </div>
  );
};

export default PaymentsView;

