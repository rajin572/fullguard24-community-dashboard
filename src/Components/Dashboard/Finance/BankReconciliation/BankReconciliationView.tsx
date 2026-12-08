import React, { useState } from "react";
import { Button } from "@/Components/ui/button";
import ConfirmModal from "@/Components/ui/CustomUi/Modal/ConfirmModal";
import PrepareReconciliationModal from "./PrepareReconciliationModal";
import { DUMMY_BANK_RECONCILIATION } from "../financeDummyData";
import { IBankReconciliation } from "@/types";
import { useCanManage } from "@/hooks/usePermissions";
// import {
//   useGetBankReconciliationsQuery,
//   useSignoffBankReconciliationMutation,
// } from "@/redux/features/finance/financeApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

const BankReconciliationView: React.FC = () => {
  const canManage = useCanManage();
  const [isPrepareOpen, setIsPrepareOpen] = useState(false);
  const [isSignoffConfirmOpen, setIsSignoffConfirmOpen] = useState(false);
  const [targetReconciliation, setTargetReconciliation] =
    useState<IBankReconciliation | null>(null);

  // Real API integration stub (commented out per AGENTS.md §2.8)
  /*
  const { data: apiData, isFetching } = useGetBankReconciliationsQuery(undefined, {
    refetchOnMountOrArgChange: true,
  });
  const [signoffMutation] = useSignoffBankReconciliationMutation();
  const handleRealSignoff = async () => {
    if (!targetReconciliation) return;
    await tryCatchWrapper(
      signoffMutation,
      { params: { id: targetReconciliation._id } },
      {
        toastLoadingMessage: "Executing President sign-off...",
        toastSuccessMessage: "Reconciliation certified and closed",
      }
    );
    setIsSignoffConfirmOpen(false);
  };
  */

  // Design-only phase fallback
  const reconciliations = DUMMY_BANK_RECONCILIATION;

  const handleApproveClick = (rec: IBankReconciliation) => {
    setTargetReconciliation(rec);
    setIsSignoffConfirmOpen(true);
  };

  const handleConfirmSignoff = () => {
    setIsSignoffConfirmOpen(false);
  };

  return (
    <div className="space-y-4">
      {/* Section Header Card */}
      <div className="bg-[#11192e] border border-white/10 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-base font-semibold text-white tracking-tight flex items-center gap-2">
            <span>◊</span>
            <span>Monthly Bank Statement Reconciliation Workspace</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Segregated duties workflow: Treasurer prepares reconciliation; President conducts executive review and final sign-off.
          </p>
        </div>

        {canManage && (
          <Button
            type="button"
            onClick={() => setIsPrepareOpen(true)}
            className="bg-orange-500 hover:bg-orange-600 text-white font-medium text-xs h-10 px-5 rounded-xl cursor-pointer shadow-sm shrink-0 transition-all"
          >
            Prepare Reconciliation (Treasurer)
          </Button>
        )}
      </div>

      {/* Reconciliation Cards List */}
      <div className="space-y-4">
        {reconciliations.map((rec) => {
          const isPending = rec.status === "PENDING PRESIDENT APPROVAL";

          return (
            <div
              key={rec._id}
              className="bg-[#11192e] border border-white/10 rounded-2xl p-6 shadow-sm space-y-5"
            >
              {/* Header Row */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-[10px] font-bold tracking-wider text-slate-400 uppercase block">
                    STATEMENT PERIOD
                  </span>
                  <h3 className="text-base font-semibold text-white tracking-tight mt-0.5">
                    {rec.statementPeriod}
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {rec.bankName} • Account {rec.accountMask}
                  </p>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  {isPending ? (
                    <>
                      <span className="inline-block bg-[#1e293b] text-amber-300 border border-amber-500/30 rounded-full px-3 py-1 text-xs font-semibold">
                        PENDING PRESIDENT APPROVAL
                      </span>
                      {canManage && (
                        <Button
                          size="sm"
                          onClick={() => handleApproveClick(rec)}
                          className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs px-3.5 py-1.5 h-8 rounded-lg cursor-pointer font-medium transition-all"
                        >
                          Approve & Sign-Off (President)
                        </Button>
                      )}
                    </>
                  ) : (
                    <span className="inline-block bg-[#1e293b] text-emerald-300 border border-emerald-500/30 rounded-full px-3.5 py-1 text-xs font-semibold">
                      APPROVED & CERTIFIED
                    </span>
                  )}
                </div>
              </div>

              {/* 3 Metrics Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div className="bg-[#0b1324] border border-white/10 rounded-xl p-4">
                  <span className="text-[11px] text-slate-400 block mb-1">
                    Bank Statement Balance
                  </span>
                  <span className="text-base font-bold text-white tracking-tight">
                    ${rec.bankStatementBalance.toLocaleString()} JMD
                  </span>
                </div>

                <div className="bg-[#0b1324] border border-white/10 rounded-xl p-4">
                  <span className="text-[11px] text-slate-400 block mb-1">
                    General Ledger Book Balance
                  </span>
                  <span className="text-base font-bold text-emerald-400 tracking-tight">
                    ${rec.generalLedgerBalance.toLocaleString()} JMD
                  </span>
                </div>

                <div className="bg-[#0b1324] border border-white/10 rounded-xl p-4">
                  <span className="text-[11px] text-slate-400 block mb-1">
                    Unreconciled Variance
                  </span>
                  <span className="text-base font-bold text-white tracking-tight">
                    ${rec.unreconciledVariance} (Balanced)
                  </span>
                </div>
              </div>

              {/* Treasurer Notes Bar */}
              <div className="bg-[#0b1324] border border-white/5 rounded-xl p-3.5 text-xs text-slate-300 space-y-1">
                <p className="leading-relaxed">{rec.treasurerNotes}</p>
                <div className="text-[11px] text-slate-400">
                  Prepared by: {rec.preparedBy}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Prepare Bank Reconciliation Modal */}
      <PrepareReconciliationModal
        open={isPrepareOpen}
        onOpenChange={setIsPrepareOpen}
      />

      {/* Executive President Sign-off Confirmation Modal */}
      <ConfirmModal
        open={isSignoffConfirmOpen}
        onCancel={() => setIsSignoffConfirmOpen(false)}
        currentRecord={targetReconciliation || ({} as IBankReconciliation)}
        onConfirm={handleConfirmSignoff}
        title="Executive Sign-Off & Certification"
        description={`Conduct presidential certification and official lock for ${targetReconciliation?.statementPeriod}? This action will permanently finalize bank balances.`}
        confirmText="Certify & Sign-Off"
        cancelText="Cancel"
        variant="warning"
      />
    </div>
  );
};

export default BankReconciliationView;
