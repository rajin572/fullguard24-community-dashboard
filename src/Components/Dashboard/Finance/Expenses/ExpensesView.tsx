import React, { useState } from "react";
import { Plus } from "lucide-react";
import ReuseFilterSelect from "@/Components/ui/CustomUi/ReuseForm/ReuseFilterSelect";
import { Button } from "@/Components/ui/button";
import ConfirmModal from "@/Components/ui/CustomUi/Modal/ConfirmModal";
import ExpensesTable from "./ExpensesTable";
import CreateExpenseVoucherModal from "./CreateExpenseVoucherModal";
import ExpenseVoucherDetailModal from "./ExpenseVoucherDetailModal";
import { DUMMY_EXPENSES, DUMMY_FINANCE_STATS } from "../financeDummyData";
import { IExpenseVoucher } from "@/types";
import { useCanManage } from "@/hooks/usePermissions";
// import {
//   useGetExpensesQuery,
//   useSignoffExpenseVoucherMutation,
// } from "@/redux/features/finance/financeApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

const ExpensesView: React.FC = () => {
  const canManage = useCanManage();
  const [categoryFilter, setCategoryFilter] = useState("All Categories");
  const [currentPage, setCurrentPage] = useState(1);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [selectedVoucher, setSelectedVoucher] = useState<IExpenseVoucher | null>(null);

  const [isSignoffModalOpen, setIsSignoffModalOpen] = useState(false);
  const [signoffTarget, setSignoffTarget] = useState<{
    voucher: IExpenseVoucher;
    role: "President" | "Treasurer";
  } | null>(null);

  // Real API integration stub (commented out per AGENTS.md §2.8)
  /*
  const { data: apiData, isFetching } = useGetExpensesQuery(
    {
      page: currentPage,
      limit: 10,
      category: categoryFilter !== "All Categories" ? categoryFilter : undefined,
    },
    { refetchOnMountOrArgChange: true }
  );
  const [signoffMutation] = useSignoffExpenseVoucherMutation();
  const handleRealSignoff = async () => {
    if (!signoffTarget) return;
    await tryCatchWrapper(
      signoffMutation,
      {
        params: { id: signoffTarget.voucher._id },
        body: { role: signoffTarget.role },
      },
      {
        toastLoadingMessage: "Recording executive sign-off...",
        toastSuccessMessage: `${signoffTarget.role} sign-off recorded successfully`,
      }
    );
    setIsSignoffModalOpen(false);
  };
  */

  // Design-only phase fallback
  const vouchers = DUMMY_EXPENSES.filter(
    (v) =>
      categoryFilter === "All Categories" ||
      v.expenseCategory.toLowerCase() === categoryFilter.toLowerCase()
  );
  const stats = DUMMY_FINANCE_STATS;
  const total = vouchers.length;

  const handleViewDetails = (voucher: IExpenseVoucher) => {
    setSelectedVoucher(voucher);
    setIsDetailOpen(true);
  };

  const handleSignoffClick = (
    voucher: IExpenseVoucher,
    role: "President" | "Treasurer"
  ) => {
    setSignoffTarget({ voucher, role });
    setIsSignoffModalOpen(true);
  };

  const handleConfirmSignoff = () => {
    setIsSignoffModalOpen(false);
  };

  return (
    <div className="space-y-4">
      {/* Section Header Card */}
      <div className="bg-[#11192e] border border-white/10 rounded-2xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-base font-semibold text-white tracking-tight">
            Operational Expenses & Vendor Disbursements
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Contracted security guards, landscaping, pump maintenance, streetlighting, and dual-signoff payment vouchers.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <div className="w-52">
            <ReuseFilterSelect
              placeholder="Category"
              value={categoryFilter}
              onChange={(val) => {
                setCategoryFilter(val);
                setCurrentPage(1);
              }}
              options={[
                { label: "All Categories", value: "All Categories" },
                { label: "Security & Guarding", value: "Security & Guarding" },
                { label: "Landscaping & Grounds", value: "Landscaping & Grounds" },
                { label: "Electrical & Street Lighting", value: "Electrical & Street Lighting" },
                { label: "Gate Automation & Barriers", value: "Gate Automation & Barriers" },
                { label: "Legal & Professional", value: "Legal & Professional" },
              ]}
            />
          </div>

          {canManage && (
            <Button
              type="button"
              onClick={() => setIsCreateOpen(true)}
              className="bg-orange-500 hover:bg-orange-600 text-white font-medium text-xs h-10 px-4 rounded-xl cursor-pointer shadow-sm flex items-center gap-1.5 transition-all"
            >
              <Plus className="size-4" />
              <span>+ Record Expense Voucher</span>
            </Button>
          )}
        </div>
      </div>

      {/* 3 Mini Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Total Expenses Disbursed */}
        <div className="bg-[#11192e] border border-white/10 rounded-2xl p-5 shadow-sm">
          <span className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">
            TOTAL EXPENSES DISBURSED
          </span>
          <div className="mt-2">
            <span className="text-2xl font-bold text-white tracking-tight">
              ${stats.totalExpensesDisbursed.toLocaleString()} JMD
            </span>
          </div>
          <p className="mt-2 text-xs text-emerald-400 font-medium">
            100% matched to vendor tax receipts
          </p>
        </div>

        {/* Awaiting Sign-off */}
        <div className="bg-[#11192e] border border-white/10 rounded-2xl p-5 shadow-sm">
          <span className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">
            AWAITING SIGN-OFF
          </span>
          <div className="mt-2">
            <span className="text-2xl font-bold text-amber-400 tracking-tight">
              {stats.awaitingSignoffCount} Vouchers
            </span>
          </div>
          <p className="mt-2 text-xs text-slate-400 font-medium">
            Treasurer preparation & President sign-off
          </p>
        </div>

        {/* Operational Surplus */}
        <div className="bg-[#11192e] border border-white/10 rounded-2xl p-5 shadow-sm">
          <span className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">
            OPERATIONAL SURPLUS
          </span>
          <div className="mt-2">
            <span className="text-2xl font-bold text-emerald-400 tracking-tight">
              +${stats.operationalSurplus.toLocaleString()} JMD
            </span>
          </div>
          <p className="mt-2 text-xs text-slate-400 font-medium">
            Current month cashflow positive
          </p>
        </div>
      </div>

      {/* Expenses Table */}
      <ExpensesTable
        vouchers={vouchers}
        onViewDetails={handleViewDetails}
        onSignoff={handleSignoffClick}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        total={total}
      />

      {/* Create Voucher Modal */}
      <CreateExpenseVoucherModal
        open={isCreateOpen}
        onOpenChange={setIsCreateOpen}
      />

      {/* Voucher Detail Modal */}
      <ExpenseVoucherDetailModal
        open={isDetailOpen}
        onOpenChange={setIsDetailOpen}
        voucher={selectedVoucher}
      />

      {/* Sign-off Confirmation Modal */}
      <ConfirmModal
        open={isSignoffModalOpen}
        onCancel={() => setIsSignoffModalOpen(false)}
        currentRecord={signoffTarget || {}}
        onConfirm={handleConfirmSignoff}
        title={`${signoffTarget?.role} Sign-Off Approval`}
        description={`Execute ${signoffTarget?.role} dual-authorization sign-off for ${signoffTarget?.voucher.contractorName} (${signoffTarget?.voucher.voucherNumber}) for $${signoffTarget?.voucher.amountJmd.toLocaleString()} JMD?`}
        confirmText="Confirm & Sign-Off"
        cancelText="Cancel"
        variant="warning"
      />
    </div>
  );
};

export default ExpensesView;
