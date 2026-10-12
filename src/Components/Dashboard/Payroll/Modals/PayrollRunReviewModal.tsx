import React from "react";
import { X, Download, Landmark } from "lucide-react";
import ReuseableModal from "@/Components/ui/CustomUi/ReuseableModal";
import ReusableTable, { Column } from "@/Components/ui/CustomUi/ReuseableTable";
import { DUMMY_PAYROLL_BREAKDOWN, IPayrollLineItem } from "../payrollDummyData";
// import { useApprovePayrollRunMutation } from "@/redux/features/payroll/payrollApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

interface PayrollRunReviewModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess?: () => void;
}

const PayrollRunReviewModal: React.FC<PayrollRunReviewModalProps> = ({
  open,
  onOpenChange,
}) => {
  // TODO: wire to useApprovePayrollRunMutation once the endpoint exists.
  /*
  const [approveRun, { isLoading }] = useApprovePayrollRunMutation();

  const handlePostToGL = async () => {
    const res = await tryCatchWrapper(
      approveRun,
      { params: { id: "pr-1" } },
      {
        toastLoadingMessage: "Posting payroll to General Ledger...",
        toastSuccessMessage: "Payroll posted to GL successfully",
      }
    );
    if (res?.success) {
      onOpenChange(false);
    }
  };
  */

  const columns: Column<IPayrollLineItem>[] = [
    {
      header: "EMPLOYEE & ROLE",
      accessorKey: "employeeName",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 uppercase py-3.5 px-3.5",
      cellClassName: "py-3.5 px-3.5 text-xs",
      render: (_, row) => (
        <div className="flex flex-col">
          <span className="font-semibold text-white">{row.employeeName}</span>
          <span className="text-[11px] text-[#9fb3cf] font-normal">
            {row.employeeId} • {row.role}
          </span>
        </div>
      ),
    },
    {
      header: "GROSS WAGES",
      accessorKey: "grossPay",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 uppercase py-3.5 px-3.5",
      cellClassName: "py-3.5 px-3.5 font-mono text-xs font-semibold text-white",
      render: (_, row) => `$${row.grossPay.toLocaleString("en-US")}`,
    },
    {
      header: "PAYE",
      accessorKey: "paye",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 uppercase py-3.5 px-3.5",
      cellClassName: "py-3.5 px-3.5 font-mono text-xs text-rose-400",
      render: (_, row) => (row.paye > 0 ? `$${row.paye.toLocaleString("en-US")}` : "$0"),
    },
    {
      header: "NIS (3%)",
      accessorKey: "nis",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 uppercase py-3.5 px-3.5",
      cellClassName: "py-3.5 px-3.5 font-mono text-xs text-rose-400",
      render: (_, row) => `$${row.nis.toLocaleString("en-US")}`,
    },
    {
      header: "NHT (2%)",
      accessorKey: "nht",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 uppercase py-3.5 px-3.5",
      cellClassName: "py-3.5 px-3.5 font-mono text-xs text-rose-400",
      render: (_, row) => `$${row.nht.toLocaleString("en-US")}`,
    },
    {
      header: "ED TAX (2.25%)",
      accessorKey: "edTax",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 uppercase py-3.5 px-3.5",
      cellClassName: "py-3.5 px-3.5 font-mono text-xs text-rose-400",
      render: (_, row) => `$${row.edTax.toLocaleString("en-US")}`,
    },
    {
      header: "NET PAY",
      accessorKey: "netPay",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 uppercase py-3.5 px-3.5",
      cellClassName: "py-3.5 px-3.5 font-mono text-xs text-emerald-400 font-bold",
      render: (_, row) => `$${row.netPay.toLocaleString("en-US")}`,
    },
    {
      header: "EMPLOYER COST",
      accessorKey: "employerCost",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 uppercase py-3.5 px-3.5",
      cellClassName: "py-3.5 px-3.5 font-mono text-xs text-cyan-400 font-medium",
      render: (_, row) => `$${row.employerCost.toLocaleString("en-US")}`,
    },
    {
      header: "ACTIONS",
      accessorKey: "_id",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 uppercase py-3.5 px-3.5 text-right",
      cellClassName: "py-3.5 px-3.5 text-right",
      render: () => (
        <button
          type="button"
          className="bg-white/5 border border-white/10 hover:bg-white/10 text-white text-xs px-2.5 py-1 rounded-lg transition-colors font-medium cursor-pointer"
        >
          Adjust
        </button>
      ),
    },
  ];

  return (
    <ReuseableModal
      open={open}
      onOpenChange={onOpenChange}
      title=""
      className="bg-[#0c1322] border-white/10 text-white max-w-4xl sm:max-w-5xl p-6 sm:p-7 rounded-2xl max-h-[92vh]"
      showCloseButton={false}
      headerClassName="hidden"
      bodyClassName="py-0 px-0 overflow-y-auto"
    >
      <div className="flex flex-col gap-5">
        {/* Modal Top Header */}
        <div className="flex items-start justify-between border-b border-white/10 pb-4">
          <div>
            <div className="flex items-center gap-2 mb-1.5 flex-wrap">
              <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-[10px] font-bold tracking-wider uppercase">
                EXECUTIVE PAYROLL REVIEW &amp; STATUTORY CERTIFICATION
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[#00c57e] text-[10px] font-bold tracking-wider uppercase">
                STATUS: APPROVED
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              October 2026 Community Staff Payroll Run
            </h2>
            <p className="text-xs text-[#9fb3cf] mt-0.5">
              Community Corporation employees • Verified under Jamaican Income Tax Act &amp; Holidays with Pay Act.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onOpenChange(false)}
            className="p-1 rounded-lg text-[#9fb3cf] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="size-5" />
          </button>
        </div>

        {/* 4 Stat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="bg-[#080d19] border border-white/5 rounded-xl p-3.5">
            <span className="text-[11px] text-[#9fb3cf] block">Gross Wages</span>
            <span className="text-xl font-bold text-white font-mono block mt-1">
              $1,098,469
            </span>
            <span className="text-[10px] text-[#9fb3cf]/70 mt-1 block">
              Regular, OT &amp; Allowances
            </span>
          </div>

          <div className="bg-[#080d19] border border-white/5 rounded-xl p-3.5">
            <span className="text-[11px] text-rose-400 block">Employee Deductions</span>
            <span className="text-xl font-bold text-rose-400 font-mono block mt-1">
              -$157,632
            </span>
            <span className="text-[10px] text-[#9fb3cf]/70 mt-1 block">
              PAYE, NIS, NHT, Ed Tax
            </span>
          </div>

          <div className="bg-[#080d19] border border-white/5 rounded-xl p-3.5">
            <span className="text-[11px] text-emerald-400 block">Net Salaries Disbursed</span>
            <span className="text-xl font-bold text-emerald-400 font-mono block mt-1">
              $940,837
            </span>
            <span className="text-[10px] text-[#9fb3cf]/70 mt-1 block">
              ACH Direct Deposits
            </span>
          </div>

          <div className="bg-[#080d19] border border-white/5 rounded-xl p-3.5">
            <span className="text-[11px] text-cyan-400 block">Employer Statutory Burden</span>
            <span className="text-xl font-bold text-cyan-400 font-mono block mt-1">
              +$137,313
            </span>
            <span className="text-[10px] text-[#9fb3cf]/70 mt-1 block">
              Paid by Community Corporation
            </span>
          </div>
        </div>

        {/* Sub-bar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 px-3 py-2 rounded-xl bg-[#080d19] border border-white/5 text-[11px] text-[#9fb3cf]">
          <div className="flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-emerald-400" />
            <span>Simulating Role: SUPER_ADMIN.</span>
          </div>
          <div>
            <span>Tax Engine: 2026/2027 Gazetted Order</span>
          </div>
        </div>

        {/* Table Section */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider">
              Community Staff Calculation Breakdown
            </h3>
            <span className="text-xs text-[#9fb3cf] font-mono">7 Employees</span>
          </div>

          <div className="overflow-hidden rounded-xl border border-white/10 bg-[#080d19]">
            <ReusableTable
              data={DUMMY_PAYROLL_BREAKDOWN}
              columns={columns}
              scroll={false}
              pagination={false}
              containerClassName="border-0 shadow-none bg-transparent"
              tableClassName="bg-transparent"
              headerRowClassName="border-b border-white/10 bg-[#060a14]"
              rowClassName="border-b border-white/5 hover:bg-white/[0.02] transition-colors"
            />
          </div>
        </div>

        {/* GL Integration Banner */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-4 rounded-xl bg-[#080d19] border border-white/5">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-[#00c57e] shrink-0">
              <Landmark className="size-5" />
            </div>
            <div>
              <span className="text-xs font-bold text-white block">
                Community Accounting &amp; General Ledger Integration
              </span>
              <span className="text-[11px] text-[#9fb3cf] mt-0.5 block">
                Posts payroll journal vouchers to Operating Expenses (6100, 6105) and Payables (2100, 2110)
              </span>
            </div>
          </div>

          <button
            type="button"
            className="bg-white/5 border border-white/10 hover:bg-white/10 text-white text-xs px-4 py-2 rounded-xl transition-colors font-semibold shrink-0 cursor-pointer"
          >
            Post to General Ledger
          </button>
        </div>

        {/* Modal Actions */}
        <div className="flex items-center justify-between pt-3 border-t border-white/10">
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            className="bg-white/5 border border-white/10 hover:bg-white/10 text-white text-xs px-4 py-2.5 rounded-xl transition-colors font-medium cursor-pointer"
          >
            Close
          </button>
          <button
            type="button"
            className="bg-white/5 border border-white/10 hover:bg-white/10 text-white text-xs px-4 py-2.5 rounded-xl transition-colors font-semibold flex items-center gap-1.5 cursor-pointer"
          >
            <Download className="size-3.5" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>
    </ReuseableModal>
  );
};

export default PayrollRunReviewModal;
