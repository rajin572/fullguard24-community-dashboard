import React, { useState } from "react";
import { Download, CheckCircle2 } from "lucide-react";
import ReusableTable, { Column } from "@/Components/ui/CustomUi/ReuseableTable";
import { DUMMY_PAYROLL_BREAKDOWN, IPayrollLineItem, DUMMY_PAYSLIPS } from "../payrollDummyData";
import PayrollRunReviewModal from "../Modals/PayrollRunReviewModal";
import PayslipDetailModal from "../Modals/PayslipDetailModal";
import { IPayslipItem } from "@/types";
// import { useGetPayrollRunsQuery } from "@/redux/features/payroll/payrollApi";

interface PayrollRunsViewProps {
  onNewPayrollRun?: () => void;
}

const PayrollRunsView: React.FC<PayrollRunsViewProps> = () => {
  const [isReviewOpen, setIsReviewOpen] = useState(false);
  const [selectedPayslip, setSelectedPayslip] = useState<IPayslipItem | null>(null);
  const [isPayslipOpen, setIsPayslipOpen] = useState(false);

  // TODO: wire to useGetPayrollRunsQuery once the endpoint exists.
  /*
  const { data: payrollRunsData, isFetching } = useGetPayrollRunsQuery(
    { page: 1, limit: 10 },
    { refetchOnMountOrArgChange: true }
  );
  */

  const handleOpenPayslip = (row: IPayrollLineItem) => {
    const found = DUMMY_PAYSLIPS.find((p) => p.employeeId === row.employeeId);
    if (found) {
      setSelectedPayslip(found);
    } else {
      setSelectedPayslip({
        _id: row._id,
        payslipId: `PS-2026-10-${row.employeeId}`,
        employeeId: row.employeeId,
        employeeName: row.employeeName,
        employeePosition: row.role,
        payPeriod: "October 2026 Monthly",
        grossEarnings: row.grossPay,
        basicSalary: row.basicPay,
        allowances: row.allowances,
        employeeDeductions: row.employeeDeductions,
        netDisbursed: row.netPay,
        status: row.status,
      } as IPayslipItem);
    }
    setIsPayslipOpen(true);
  };

  const columns: Column<IPayrollLineItem>[] = [
    {
      header: "EMPLOYEE",
      accessorKey: "employeeName",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 uppercase py-4 px-4",
      cellClassName: "py-4 px-4 text-xs",
      render: (_, row) => (
        <div className="flex items-center gap-3">
          <div className="size-9 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[#00c57e] font-bold text-xs flex items-center justify-center shrink-0">
            {row.employeeName
              .split(" ")
              .filter(Boolean)
              .map((n) => n[0])
              .join("")
              .slice(0, 2)}
          </div>
          <div className="flex flex-col">
            <span className="font-semibold text-white">{row.employeeName}</span>
            <span className="text-[11px] text-[#9fb3cf] font-normal">
              {row.employeeId} • {row.role}
            </span>
          </div>
        </div>
      ),
    },
    {
      header: "PAY PERIOD",
      accessorKey: "payPeriod",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 uppercase py-4 px-4",
      cellClassName: "py-4 px-4 font-mono text-xs text-slate-300",
      render: (_, row) => row.payPeriod,
    },
    {
      header: "BASIC PAY",
      accessorKey: "basicPay",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 uppercase py-4 px-4",
      cellClassName: "py-4 px-4 font-mono text-xs text-white",
      render: (_, row) => `$${row.basicPay.toLocaleString("en-US")}`,
    },
    {
      header: "OVERTIME (1.5X)",
      accessorKey: "overtime15x",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 uppercase py-4 px-4",
      cellClassName: "py-4 px-4 font-mono text-xs text-emerald-400",
      render: (_, row) => (row.overtime15x > 0 ? `+$${row.overtime15x.toLocaleString("en-US")}` : "—"),
    },
    {
      header: "ALLOWANCES",
      accessorKey: "allowances",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 uppercase py-4 px-4",
      cellClassName: "py-4 px-4 font-mono text-xs text-slate-300",
      render: (_, row) => (row.allowances > 0 ? `+$${row.allowances.toLocaleString("en-US")}` : "—"),
    },
    {
      header: "GROSS PAY",
      accessorKey: "grossPay",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 uppercase py-4 px-4",
      cellClassName: "py-4 px-4 font-mono text-xs font-semibold text-white",
      render: (_, row) => `$${row.grossPay.toLocaleString("en-US")}`,
    },
    {
      header: "EMPLOYEE DEDUCTIONS",
      accessorKey: "employeeDeductions",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 uppercase py-4 px-4",
      cellClassName: "py-4 px-4 font-mono text-xs text-rose-400",
      render: (_, row) => `-$${row.employeeDeductions.toLocaleString("en-US")}`,
    },
    {
      header: "EMPLOYER CONTRIBUTIONS",
      accessorKey: "employerContributions",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 uppercase py-4 px-4",
      cellClassName: "py-4 px-4 font-mono text-xs text-cyan-400",
      render: (_, row) => `$${row.employerContributions.toLocaleString("en-US")}`,
    },
    {
      header: "NET PAY",
      accessorKey: "netPay",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 uppercase py-4 px-4",
      cellClassName: "py-4 px-4 font-mono text-xs text-emerald-400 font-bold",
      render: (_, row) => `$${row.netPay.toLocaleString("en-US")}`,
    },
    {
      header: "STATUS",
      accessorKey: "status",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 uppercase py-4 px-4",
      cellClassName: "py-4 px-4 text-xs",
      render: (_, row) => (
        <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2.5 py-0.5 rounded text-[10px] font-semibold tracking-wider uppercase inline-flex items-center gap-1">
          <CheckCircle2 className="size-3" />
          {row.status}
        </span>
      ),
    },
    {
      header: "ACTIONS",
      accessorKey: "_id",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 uppercase py-4 px-4 text-right",
      cellClassName: "py-4 px-4 text-right",
      render: (_, row) => (
        <button
          type="button"
          onClick={() => handleOpenPayslip(row)}
          className="bg-white/5 border border-white/10 hover:bg-white/10 text-white text-xs px-3 py-1.5 rounded-lg transition-colors font-medium cursor-pointer"
        >
          Payslip
        </button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Active Run Banner Card (Matches Image 0) */}
      <div className="bg-[#0c1322] border border-white/10 rounded-2xl p-5 sm:p-6 space-y-5 shadow-sm">
        {/* Top Header of Card */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-[10px] font-bold tracking-wider uppercase mb-1.5">
              PERIOD: PPV1-PAY-2026-10
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              October 2026 Monthly Community Staff Payroll
            </h2>
            <p className="text-xs text-[#9fb3cf] mt-0.5">
              Total 7 Community Employees • Frequency: Monthly • Disbursement Date: Oct 31, 2026
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsReviewOpen(true)}
            className="bg-[#00c57e] hover:bg-[#059669] text-white px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-2 transition-all cursor-pointer shadow-md shadow-emerald-950/40 shrink-0"
          >
            Review &amp; Approve Payroll
          </button>
        </div>

        {/* 4 Stat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          <div className="bg-[#080d19] border border-white/5 rounded-xl p-4">
            <span className="text-[11px] text-[#9fb3cf] block">Gross Wages</span>
            <span className="text-2xl font-bold text-white font-mono block mt-1">
              $1,098,469
            </span>
            <span className="text-[11px] text-[#9fb3cf]/70 mt-1 block">
              Regular, OT &amp; Allowances
            </span>
          </div>

          <div className="bg-[#080d19] border border-white/5 rounded-xl p-4">
            <span className="text-[11px] text-rose-400 block">Employee Deductions</span>
            <span className="text-2xl font-bold text-rose-400 font-mono block mt-1">
              -$157,632
            </span>
            <span className="text-[11px] text-[#9fb3cf]/70 mt-1 block">
              PAYE, NIS, NHT, Ed Tax
            </span>
          </div>

          <div className="bg-[#080d19] border border-white/5 rounded-xl p-4">
            <span className="text-[11px] text-emerald-400 block">Net Salaries Disbursed</span>
            <span className="text-2xl font-bold text-emerald-400 font-mono block mt-1">
              $940,837
            </span>
            <span className="text-[11px] text-[#9fb3cf]/70 mt-1 block">
              ACH Direct Deposits
            </span>
          </div>

          <div className="bg-[#080d19] border border-white/5 rounded-xl p-4">
            <span className="text-[11px] text-cyan-400 block">Employer Statutory Burden</span>
            <span className="text-2xl font-bold text-cyan-400 font-mono block mt-1">
              +$137,313
            </span>
            <span className="text-[11px] text-[#9fb3cf]/70 mt-1 block">
              Paid by Community Corporation
            </span>
          </div>
        </div>

        {/* Sub-bar Statutory Engine */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-3.5 rounded-xl bg-[#080d19] border border-white/5">
          <div className="flex items-center gap-2 text-xs text-[#9fb3cf]">
            <span className="size-2 rounded-full bg-emerald-400 shrink-0" />
            <span>
              Jamaican Statutory Engine Active: PAYE (25%/30%), NIS (3%), NHT (2%/3%), Ed Tax (2.25%/3.5%), HEART/NTA (3%). Employer contributions do not reduce employee take-home pay.
            </span>
          </div>

          <span className="px-2.5 py-1 rounded text-[10px] font-bold tracking-wider uppercase bg-amber-500/10 border border-amber-500/20 text-amber-400 shrink-0">
            Unposted to GL
          </span>
        </div>
      </div>

      {/* Line-Item Breakdown Table Container */}
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0c1322] shadow-sm">
        {/* Table Top Header Bar */}
        <div className="p-4 sm:p-5 flex items-center justify-between border-b border-white/10">
          <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">
            Line-Item Employee Payroll Breakdown
          </h3>

          <button
            type="button"
            className="bg-white/5 border border-white/10 hover:bg-white/10 text-white text-xs px-3.5 py-2 rounded-xl transition-colors font-medium flex items-center gap-1.5 cursor-pointer"
          >
            <Download className="size-3.5" />
            <span>Export CSV</span>
          </button>
        </div>

        <ReusableTable
          data={DUMMY_PAYROLL_BREAKDOWN}
          columns={columns}
          scroll={false}
          pagination={false}
          containerClassName="border-0 shadow-none bg-transparent"
          tableClassName="bg-transparent"
          headerRowClassName="border-b border-white/10 bg-[#080d19]/80"
          rowClassName="border-b border-white/5 hover:bg-white/[0.02] transition-colors"
        />
      </div>

      {/* Review & Approve Payroll Modal */}
      <PayrollRunReviewModal
        open={isReviewOpen}
        onOpenChange={setIsReviewOpen}
      />

      {/* Payslip Detail Modal */}
      <PayslipDetailModal
        open={isPayslipOpen}
        onOpenChange={setIsPayslipOpen}
        payslip={selectedPayslip}
      />
    </div>
  );
};

export default PayrollRunsView;
