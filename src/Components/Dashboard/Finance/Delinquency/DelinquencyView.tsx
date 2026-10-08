import React, { useState } from "react";
import DelinquencyTable from "./DelinquencyTable";
import SetPromiseModal from "./SetPromiseModal";
import ConfirmModal from "@/Components/ui/CustomUi/Modal/ConfirmModal";
import { DUMMY_DELINQUENCY } from "../financeDummyData";
import { IDelinquencyRecord } from "@/types";
// import {
//   useGetDelinquencyListQuery,
//   useSendDelinquencyReminderMutation,
// } from "@/redux/features/finance/financeApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

const DelinquencyView: React.FC = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [isPromiseOpen, setIsPromiseOpen] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState<IDelinquencyRecord | null>(null);
  const [isReminderConfirmOpen, setIsReminderConfirmOpen] = useState(false);
  const [reminderTarget, setReminderTarget] = useState<IDelinquencyRecord | null>(null);

  // Real API integration stub (commented out per AGENTS.md §2.8)
  /*
  const { data: apiData, isFetching } = useGetDelinquencyListQuery(
    { page: currentPage, limit: 10 },
    { refetchOnMountOrArgChange: true }
  );
  const [sendReminderMutation] = useSendDelinquencyReminderMutation();
  const handleRealSendReminder = async () => {
    if (!reminderTarget) return;
    await tryCatchWrapper(
      sendReminderMutation,
      { params: { id: reminderTarget._id } },
      {
        toastLoadingMessage: "Sending formal reminder...",
        toastSuccessMessage: "Reminder dispatched via SMS and Resident Portal",
      }
    );
    setIsReminderConfirmOpen(false);
  };
  */

  // Design-only phase fallback
  const records = DUMMY_DELINQUENCY;
  const total = records.length;

  const handleSetPromise = (record: IDelinquencyRecord) => {
    setSelectedRecord(record);
    setIsPromiseOpen(true);
  };

  const handleSendReminder = (record: IDelinquencyRecord) => {
    setReminderTarget(record);
    setIsReminderConfirmOpen(true);
  };

  const handleConfirmReminder = () => {
    setIsReminderConfirmOpen(false);
  };

  return (
    <div className="space-y-4">
      {/* Section Header Card */}
      <div className="bg-[#11192e] border border-white/10 rounded-2xl p-5">
        <h2 className="text-base font-semibold text-white tracking-tight">
          Delinquency Management & Promise-to-Pay Plans
        </h2>
        <p className="text-xs text-slate-400 mt-1">
          Human-centric recovery without automatic punitive gate lockouts. Human override preserved.
        </p>
      </div>

      {/* Delinquency Table */}
      <DelinquencyTable
        records={records}
        onSetPromise={handleSetPromise}
        onSendReminder={handleSendReminder}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        total={total}
      />

      {/* Set Promise Modal */}
      <SetPromiseModal
        open={isPromiseOpen}
        onOpenChange={setIsPromiseOpen}
        record={selectedRecord}
      />

      {/* Send Reminder Confirmation Modal */}
      <ConfirmModal
        open={isReminderConfirmOpen}
        onCancel={() => setIsReminderConfirmOpen(false)}
        currentRecord={reminderTarget || ({} as IDelinquencyRecord)}
        onConfirm={handleConfirmReminder}
        title="Send Payment Reminder"
        description={`Send formal balance reminder notice to ${reminderTarget?.homeownerName} (${reminderTarget?.lotNumber}) for outstanding $${reminderTarget?.outstandingAmountJmd.toLocaleString()} JMD?`}
        confirmText="Send Reminder"
        cancelText="Cancel"
        variant="warning"
      />
    </div>
  );
};

export default DelinquencyView;
