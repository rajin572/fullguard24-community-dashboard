import React, { useState } from "react";
import { Printer, Eye, Download, CheckCircle2 } from "lucide-react";
import ReusableTable, { Column } from "@/Components/ui/CustomUi/ReuseableTable";
import { IPayslipItem } from "@/types";
import { DUMMY_PAYSLIPS } from "../payrollDummyData";
import PayslipDetailModal from "../Modals/PayslipDetailModal";
// import { useGetPayslipsQuery } from "@/redux/features/payroll/payrollApi";

interface PayslipsListViewProps {
  onViewPayslip?: (payslip: IPayslipItem) => void;
}

const PayslipsListView: React.FC<PayslipsListViewProps> = ({ onViewPayslip }) => {
  const [selectedPayslip, setSelectedPayslip] = useState<IPayslipItem | null>(null);
  const [isPayslipOpen, setIsPayslipOpen] = useState(false);

  // TODO: wire to useGetPayslipsQuery once the endpoint exists.
  /*
  const { data: payslipsData, isFetching } = useGetPayslipsQuery(
    { page: 1, limit: 10, period: "October 2026 Monthly" },
    { refetchOnMountOrArgChange: true }
  );
  */

  const handleOpenDetail = (row: IPayslipItem) => {
    if (onViewPayslip) {
      onViewPayslip(row);
    } else {
      setSelectedPayslip(row);
      setIsPayslipOpen(true);
    }
  };

  const columns: Column<IPayslipItem>[] = [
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
              {row.employeeId} • {row.employeePosition || "Staff"}
            </span>
          </div>
        </div>
      ),
    },
    {
      header: "PAY PERIOD",
      accessorKey: "payPeriod",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 uppercase py-4 px-4",
      cellClassName: "py-4 px-4 text-xs text-slate-300",
      render: (_, row) => row.payPeriod,
    },
    {
      header: "GROSS EARNINGS",
      accessorKey: "grossEarnings",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 uppercase py-4 px-4",
      cellClassName: "py-4 px-4 font-mono text-xs text-white",
      render: (_, row) =>
        `$${(row.grossEarnings ?? row.grossPay ?? 0).toLocaleString("en-US")}`,
    },
    {
      header: "STATUTORY DEDUCTIONS",
      accessorKey: "employeeDeductions",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 uppercase py-4 px-4",
      cellClassName: "py-4 px-4 font-mono text-xs text-rose-400",
      render: (_, row) =>
        `-$${(row.employeeDeductions ?? row.totalDeductions ?? 0).toLocaleString("en-US")}`,
    },
    {
      header: "NET DISBURSED",
      accessorKey: "netDisbursed",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 uppercase py-4 px-4",
      cellClassName: "py-4 px-4 font-mono text-xs text-emerald-400 font-bold",
      render: (_, row) =>
        `$${(row.netDisbursed ?? row.netPay ?? 0).toLocaleString("en-US")}`,
    },
    {
      header: "PAYMENT DATE",
      accessorKey: "paymentDate",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 uppercase py-4 px-4",
      cellClassName: "py-4 px-4 font-mono text-xs text-[#9fb3cf]",
      render: (_, row) => row.paymentDate || "2026-10-31",
    },
    {
      header: "STATUS",
      accessorKey: "status",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 uppercase py-4 px-4",
      cellClassName: "py-4 px-4 text-xs",
      render: () => (
        <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2.5 py-0.5 rounded text-[10px] font-semibold tracking-wider uppercase inline-flex items-center gap-1">
          <CheckCircle2 className="size-3" />
          APPROVED
        </span>
      ),
    },
    {
      header: "ACTIONS",
      accessorKey: "_id",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 uppercase py-4 px-4 text-right",
      cellClassName: "py-4 px-4 text-right",
      render: (_, row) => (
        <div className="flex items-center justify-end gap-1.5">
          <button
            type="button"
            onClick={() => handleOpenDetail(row)}
            className="bg-white/5 border border-white/10 hover:bg-white/10 text-white text-xs px-2.5 py-1 rounded-lg transition-colors font-medium flex items-center gap-1 cursor-pointer"
          >
            <Eye className="size-3 text-[#9fb3cf]" />
            <span>View</span>
          </button>
          <button
            type="button"
            className="bg-white/5 border border-white/10 hover:bg-white/10 text-white text-xs px-2.5 py-1 rounded-lg transition-colors font-medium flex items-center gap-1 cursor-pointer"
          >
            <Download className="size-3 text-[#9fb3cf]" />
            <span>PDF</span>
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Top Banner Card (Matches Image 3) */}
      <div className="bg-[#0c1322] border border-white/10 rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-sm">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            Community Staff Payslip Repository
          </h2>
          <p className="text-xs text-[#9fb3cf] mt-0.5">
            Official payslips with statutory deduction schedules compliant with Jamaican Tax Administration Jamaica (TAJ) audits.
          </p>
        </div>

        <button
          type="button"
          onClick={() => window.print()}
          className="bg-white/5 border border-white/10 hover:bg-white/10 text-white px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-2 transition-all cursor-pointer shadow-sm shrink-0"
        >
          <Printer className="size-4" />
          <span>Print All Payslips</span>
        </button>
      </div>

      {/* Table Container */}
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0c1322] shadow-sm">
        <ReusableTable
          data={DUMMY_PAYSLIPS}
          columns={columns}
          scroll={false}
          pagination={false}
          containerClassName="border-0 shadow-none bg-transparent"
          tableClassName="bg-transparent"
          headerRowClassName="border-b border-white/10 bg-[#080d19]/80"
          rowClassName="border-b border-white/5 hover:bg-white/[0.02] transition-colors"
        />
      </div>

      {/* Detail Modal */}
      <PayslipDetailModal
        open={isPayslipOpen}
        onOpenChange={setIsPayslipOpen}
        payslip={selectedPayslip}
      />
    </div>
  );
};

export default PayslipsListView;
