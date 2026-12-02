import React, { useState } from "react";
import { FileText } from "lucide-react";
import { Column } from "@/Components/ui/CustomUi/ReuseableTable";
import { IPayslipItem } from "@/types";
import { cn } from "@/lib/utils";
import { DUMMY_PAYSLIPS } from "../payrollDummyData";
import PayslipDetailModal from "../Modals/PayslipDetailModal";
import PayrollSectionHeader from "../shared/PayrollSectionHeader";
import PayrollTableCard from "../shared/PayrollTableCard";
import PayrollTag, { statusTagVariant } from "../shared/PayrollTag";
import { PAYROLL_CYAN_OUTLINE_BUTTON_CLASS, PAYROLL_DARK_BUTTON_CLASS } from "../shared/payrollStyles";
// import { useGetPayslipsQuery } from "@/redux/features/payroll/payrollApi";

const money = (value?: number) => `$${(value ?? 0).toLocaleString("en-US")}`;

/** "October 2026 Monthly" -> "Oct 2026". */
const shortPeriod = (period?: string) => {
  const [month = "", year = ""] = (period || "").split(" ");
  return month && year ? `${month.slice(0, 3)} ${year}` : period || "—";
};

interface PayslipsListViewProps {
  onViewPayslip?: (payslip: IPayslipItem) => void;
}

const PayslipsListView: React.FC<PayslipsListViewProps> = ({ onViewPayslip }) => {
  const [selectedPayslip, setSelectedPayslip] = useState<IPayslipItem | null>(null);
  const [isPayslipOpen, setIsPayslipOpen] = useState(false);

  // TODO: replace DUMMY_PAYSLIPS once the payslips endpoint is live.
  /*
  const { data: payslipsData, isFetching } = useGetPayslipsQuery(
    { page: 1, limit: 10, period: "October 2026 Monthly" },
    { refetchOnMountOrArgChange: true }
  );
  const payslips = payslipsData?.data?.data ?? [];
  */
  const payslips = DUMMY_PAYSLIPS;

  const handleOpenDetail = (row: IPayslipItem) => {
    if (onViewPayslip) {
      onViewPayslip(row);
      return;
    }
    setSelectedPayslip(row);
    setIsPayslipOpen(true);
  };

  const handleDownloadPdf = (row: IPayslipItem) => {
    // TODO: download from the API once the PDF endpoint exists, e.g.
    // GET /admin/payroll/payslips/:id/pdf -> blob -> save as `${row.payslipId}.pdf`.
    // Until then the detail modal has its own Download PDF (print) action.
    handleOpenDetail(row);
  };

  const columns: Column<IPayslipItem>[] = [
    {
      header: "Employee",
      accessorKey: "employeeName",
      cellClassName: "whitespace-normal!",
      render: (_, row) => (
        <div className="flex flex-col">
          <span className="whitespace-nowrap text-[10px] font-semibold leading-[13px] text-[#f5f7fb]">
            {row.employeeName}
          </span>
          <span className="mt-[2px] max-w-[180px] text-[7px] leading-[9px] text-[#6f7e96]">
            {row.employeeId} • {row.employeePosition || "Staff"}
          </span>
        </div>
      ),
    },
    {
      header: "Pay Period",
      accessorKey: "payPeriod",
      width: 79,
      render: (value) => <span className="text-[9.6px] text-[#8c99ad]">{shortPeriod(value)}</span>,
    },
    {
      header: "Gross Earnings",
      accessorKey: "grossEarnings",
      width: 106,
      render: (_, row) => (
        <span className="text-[10px] font-bold text-white">{money(row.grossEarnings ?? row.grossPay)}</span>
      ),
    },
    {
      header: "Employee Deductions",
      accessorKey: "employeeDeductions",
      width: 134,
      render: (_, row) => (
        <span className="text-[9.6px] text-[#ff5774]">-{money(row.employeeDeductions ?? row.totalDeductions)}</span>
      ),
    },
    {
      header: "Employer Contributions",
      accessorKey: "totalEmployerLiability",
      width: 150,
      render: (value) => <span className="text-[9.6px] text-[#00cceb]">+{money(value)}</span>,
    },
    {
      header: "Net Disbursed",
      accessorKey: "netDisbursed",
      width: 96,
      render: (_, row) => <span className="text-[9.6px] text-[#01d09a]">{money(row.netDisbursed ?? row.netPay)}</span>,
    },
    {
      header: "Payment Date",
      accessorKey: "paymentDate",
      width: 92,
      render: (value) => <span className="text-[9.6px] text-[#8c99ad]">{value || "—"}</span>,
    },
    {
      header: "Status",
      accessorKey: "status",
      width: 87,
      render: (value) => (
        <PayrollTag variant={statusTagVariant(value || "APPROVED")} className="h-[15px] text-[7.4px]">
          {String(value || "APPROVED").toUpperCase()}
        </PayrollTag>
      ),
    },
    {
      header: "Actions",
      accessorKey: "_id",
      width: 106,
      render: (_, row) => (
        <div className="flex items-center gap-[6px]">
          <button
            type="button"
            onClick={() => handleOpenDetail(row)}
            className={cn(
              PAYROLL_CYAN_OUTLINE_BUTTON_CLASS,
              "h-[28px] rounded-[7px] border-[#035c71] bg-[#073f51] px-[12px] text-[8.2px] font-semibold text-[#43d6ed]"
            )}
          >
            View
          </button>
          <button
            type="button"
            onClick={() => handleDownloadPdf(row)}
            className={cn(PAYROLL_DARK_BUTTON_CLASS, "px-[12px] text-[8.2px] font-semibold")}
          >
            PDF
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-[17px]">
      <PayrollSectionHeader
        size="md"
        title="Community Staff Payslip Repository"
        subtitle="Official payslips with statutory earnings, deductions, and employer contributions itemized."
        action={
          <button
            type="button"
            onClick={() => window.print()}
            className={cn(PAYROLL_DARK_BUTTON_CLASS, "h-[29px] gap-[8px] border-[#2b3b54] px-[14px] text-[9px] font-semibold")}
          >
            <FileText className="size-3.5" />
            Print All Payslips
          </button>
        }
      />

      <PayrollTableCard
        data={payslips}
        columns={columns}
        variant="striped"
        rowClassName="border-[#202c42]"
        rowHeightClassName="h-[53px]"
      />

      <PayslipDetailModal open={isPayslipOpen} onOpenChange={setIsPayslipOpen} payslip={selectedPayslip} />
    </div>
  );
};

export default PayslipsListView;
