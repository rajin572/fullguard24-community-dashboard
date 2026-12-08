import React, { useState } from "react";
import { Download } from "lucide-react";
import { Column } from "@/Components/ui/CustomUi/ReuseableTable";
import { IPayslipItem } from "@/types";
import { cn } from "@/lib/utils";
import { DUMMY_PAYROLL_BREAKDOWN, IPayrollLineItem, DUMMY_PAYSLIPS } from "../payrollDummyData";
import PayrollRunReviewModal from "../Modals/PayrollRunReviewModal";
import PayslipDetailModal from "../Modals/PayslipDetailModal";
import PayrollTableCard from "../shared/PayrollTableCard";
import PayrollStatCard from "../shared/PayrollStatCard";
import PayrollTag from "../shared/PayrollTag";
import {
  PAYROLL_CARD_CLASS,
  PAYROLL_PRIMARY_BUTTON_CLASS,
  PAYROLL_SECONDARY_BUTTON_CLASS,
} from "../shared/payrollStyles";
import { useCanManage } from "@/hooks/usePermissions";
// import { useGetPayrollRunsQuery } from "@/redux/features/payroll/payrollApi";

/** Summary of the payroll run on screen. The API's IPayrollRunItem maps onto these fields. */
interface IActivePayrollRun {
  periodCode: string;
  title: string;
  disbursementDate: string;
  status: string;
  employeeCount: number;
  scheduleLabel: string;
  grossWages: number;
  employeeDeductions: number;
  netSalaries: number;
  employerBurden: number;
  postedToGl: boolean;
}

const DUMMY_ACTIVE_RUN: IActivePayrollRun = {
  periodCode: "PPV2-PAY-2026-10",
  title: "October 2026 Monthly Community Staff Payroll",
  disbursementDate: "October 31, 2026",
  status: "APPROVED",
  employeeCount: 7,
  scheduleLabel: "Direct ACH Deposit Schedule",
  grossWages: 1098469,
  employeeDeductions: 157632,
  netSalaries: 940837,
  employerBurden: 137313,
  postedToGl: false,
};

const money = (value: number) => `$${value.toLocaleString("en-US")}`;

const PAYSLIP_BUTTON_CLASS =
  "inline-flex h-[28px] cursor-pointer items-center justify-center rounded-[7px] border border-[#035c71] bg-[#073f51] px-[13px] text-[8.7px] font-semibold text-[#43d6ed] transition-colors hover:bg-[#0a4a5f]";

interface PayrollRunsViewProps {
  /** Called after the run is approved, e.g. to refresh the page. */
  onNewPayrollRun?: () => void;
}

const PayrollRunsView: React.FC<PayrollRunsViewProps> = () => {
  const canManage = useCanManage();
  const [isReviewOpen, setIsReviewOpen] = useState(false);
  const [selectedPayslip, setSelectedPayslip] = useState<IPayslipItem | null>(null);
  const [isPayslipOpen, setIsPayslipOpen] = useState(false);

  // TODO: replace the dummy run and line items once the payroll runs endpoint is live.
  /*
  const { data: payrollRunsData, isFetching } = useGetPayrollRunsQuery(
    { page: 1, limit: 1 },
    { refetchOnMountOrArgChange: true }
  );
  const latestRun = payrollRunsData?.data?.data?.[0];
  const activeRun: IActivePayrollRun = latestRun
    ? {
        periodCode: latestRun.runNumber || latestRun.runCycle,
        title: latestRun.period,
        disbursementDate: latestRun.disbursementDate || latestRun.payDate || "—",
        status: latestRun.status,
        employeeCount: latestRun.employeeCount ?? latestRun.headcount ?? 0,
        scheduleLabel: "Direct ACH Deposit Schedule",
        grossWages: latestRun.totalGrossPay ?? latestRun.grossWagesJmd ?? 0,
        employeeDeductions: latestRun.totalDeductions ?? latestRun.statutoryDeductionsJmd ?? 0,
        netSalaries: latestRun.totalNetPay ?? latestRun.netDisbursedJmd ?? 0,
        employerBurden: 0, // not in the list response yet
        postedToGl: false,
      }
    : DUMMY_ACTIVE_RUN;
  */
  const activeRun = DUMMY_ACTIVE_RUN;
  const lineItems = DUMMY_PAYROLL_BREAKDOWN;

  const handleExportCsv = () => {
    // TODO: swap for the server export once it exists, e.g. GET /admin/payroll/runs/:id/export.
    const header = [
      "Employee ID",
      "Employee",
      "Role",
      "Pay Period",
      "Basic Pay",
      "Overtime (1.5x)",
      "Allowances",
      "Gross Pay",
      "Employee Deductions",
      "Employer Contributions",
      "Net Pay",
      "Status",
    ];
    const rows = lineItems.map((row) => [
      row.employeeId,
      row.employeeName,
      row.role,
      row.payPeriod,
      row.basicPay,
      row.overtime15x,
      row.allowances,
      row.grossPay,
      row.employeeDeductions,
      row.employerContributions,
      row.netPay,
      row.status,
    ]);
    const csv = [header, ...rows]
      .map((cells) => cells.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(","))
      .join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8;" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = `${activeRun.periodCode}-line-items.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleOpenPayslip = (row: IPayrollLineItem) => {
    const found = DUMMY_PAYSLIPS.find((p) => p.employeeId === row.employeeId);
    setSelectedPayslip(
      found ??
        ({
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
        } as IPayslipItem)
    );
    setIsPayslipOpen(true);
  };

  const columns: Column<IPayrollLineItem>[] = [
    {
      header: "Employee",
      accessorKey: "employeeName",
      cellClassName: "whitespace-normal!",
      render: (_, row) => (
        <div className="flex flex-col">
          <span className="whitespace-nowrap text-[10px] font-semibold leading-[13px] text-[#f5f7fb]">
            {row.employeeName}
          </span>
          <span className="mt-[2px] text-[8px] leading-[10px] text-[#6f7e96]">
            {row.employeeId} • {row.role}
          </span>
        </div>
      ),
    },
    {
      header: <>Pay<br />Period</>,
      accessorKey: "payPeriod",
      width: 70,
      cellClassName: "whitespace-normal!",
      render: (value) => <span className="block w-[30px] text-[8.7px] leading-[10px] text-[#8c99ad]">{value}</span>,
    },
    {
      header: <>Basic<br />Pay</>,
      accessorKey: "basicPay",
      width: 85,
      render: (value) => <span className="text-[8.7px] font-semibold text-white">{money(value)}</span>,
    },
    {
      header: <>Overtime<br />(1.5X)</>,
      accessorKey: "overtime15x",
      width: 82,
      render: (value) => <span className="text-[8.7px] text-[#01d099]">+{money(value)}</span>,
    },
    {
      header: "Allowances",
      accessorKey: "allowances",
      width: 101,
      render: (value) => <span className="text-[8.7px] font-semibold text-white">+{money(value)}</span>,
    },
    {
      header: <>Gross<br />Pay</>,
      accessorKey: "grossPay",
      width: 84,
      render: (value) => <span className="text-[8.7px] font-semibold text-white">{money(value)}</span>,
    },
    {
      header: <>Employee<br />Deductions</>,
      accessorKey: "employeeDeductions",
      width: 97,
      render: (value) => <span className="text-[8.7px] text-[#ff5774]">-{money(value)}</span>,
    },
    {
      header: <>Employer<br />Contributions</>,
      accessorKey: "employerContributions",
      width: 114,
      render: (value) => <span className="text-[8.7px] text-[#00cceb]">+{money(value)}</span>,
    },
    {
      header: "Net Pay",
      accessorKey: "netPay",
      width: 76,
      render: (value) => <span className="text-[8.7px] text-[#01d09a]">{money(value)}</span>,
    },
    {
      header: "Status",
      accessorKey: "status",
      width: 119,
      render: (value) => <PayrollTag variant="green" className="h-[15px] text-[7.4px]">{String(value).toUpperCase()}</PayrollTag>,
    },
    {
      header: "Actions",
      accessorKey: "_id",
      width: 78,
      headerClassName: "text-center",
      cellClassName: "pl-0 text-center",
      render: (_, row) => (
        <button type="button" onClick={() => handleOpenPayslip(row)} className={PAYSLIP_BUTTON_CLASS}>
          Payslip
        </button>
      ),
    },
  ];

  return (
    <div className="space-y-[17px]">
      {/* Active payroll run: period, totals and statutory note */}
      <div className={cn(PAYROLL_CARD_CLASS, "border-[#1e2d46] bg-[#10192c] p-[15px] pb-[20px]")}>
        <div className="flex flex-col justify-between gap-4 border-b border-[#253249] px-[8px] pt-[6px] pb-[13px] sm:flex-row sm:items-end">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-[11px]">
              <PayrollTag variant="cyan" size="sm" className="h-[20px] border-[#075c6e] bg-[#07333f] px-[7px] text-[10px] tracking-[0.04em] text-[#00d5f0]">
                {`Period: ${activeRun.periodCode}`}
              </PayrollTag>
              <span className="text-[10px] text-[#8795aa]">Disbursement: {activeRun.disbursementDate}</span>
              <PayrollTag variant="green" size="sm" className="h-[20px] border-[#036150] bg-[#064539] px-[6px] text-[10px] text-[#00e9ac]">
                {`Status: ${activeRun.status}`}
              </PayrollTag>
            </div>
            <h2 className="mt-[7px] text-[22px] font-bold leading-[30px] text-[#f6f8ff]">{activeRun.title}</h2>
            <p className="text-[12px] leading-4 text-[#78859b]">
              Total {activeRun.employeeCount} Community Employees • {activeRun.scheduleLabel}
            </p>
          </div>

          {canManage && (
            <button
              type="button"
              onClick={() => setIsReviewOpen(true)}
              className={cn(PAYROLL_PRIMARY_BUTTON_CLASS, "mb-[10px] h-[28px] shrink-0 self-start bg-[#00ac7d] px-[13px] text-[12px] sm:self-auto")}
            >
              Review &amp; Approve Payroll
            </button>
          )}
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <PayrollStatCard label="Gross Wages" value={money(activeRun.grossWages)} hint="Regular, OT & Allowances" />
          <PayrollStatCard
            tone="rose"
            label="Employee Deductions"
            value={`-${money(activeRun.employeeDeductions)}`}
            hint="PAYE, NIS, NHT, Ed Tax"
          />
          <PayrollStatCard
            tone="green"
            highlighted
            label="Net Salaries Disbursed"
            value={money(activeRun.netSalaries)}
            hint="ACH Direct Deposits"
          />
          <PayrollStatCard
            tone="cyan"
            label="Employer Statutory Burden"
            value={`+${money(activeRun.employerBurden)}`}
            hint="Paid by Community Corporation"
          />
        </div>

        <div className="mt-4 flex min-h-[48px] flex-col gap-3 rounded-[10px] border border-[#131e33] bg-[#03081b] px-[12px] py-[8px] sm:flex-row sm:items-center">
          <span className="size-[10px] shrink-0 rounded-full border-[1.5px] border-[#02534b]" />
          <p className="min-w-0 flex-1 text-[10px] leading-[12px] text-[#868f9f]">
            <span className="font-semibold text-[#d7dae3]">Jamaican Statutory Rules:</span> Personal allowance applies
            at J$1,500,096/yr ($125,008/mo). NIS (3%) is deducted before PAYE and Education Tax bases. Employer
            contributions do not reduce employee take-home pay.
          </p>
          <span className="shrink-0 text-[10px] font-bold text-[#ffb000]">
            {activeRun.postedToGl ? "Posted to GL" : "Unposted to GL"}
          </span>
        </div>
      </div>

      {/* Line items for every employee in the run */}
      <PayrollTableCard
        data={lineItems}
        columns={columns}
        title="Line-Item Employee Payroll Breakdown"
        variant="striped"
        headerRight={
          <button
            type="button"
            onClick={handleExportCsv}
            className={cn(
              PAYROLL_SECONDARY_BUTTON_CLASS,
              "h-[29px] gap-[9px] rounded-[7px] border-[#2b3b54] bg-[#1a263a] px-[14px] text-[9.5px] text-[#e9edf5]"
            )}
          >
            <Download className="size-3.5" />
            Export CSV
          </button>
        }
      />

      <PayrollRunReviewModal open={isReviewOpen} onOpenChange={setIsReviewOpen} />

      <PayslipDetailModal open={isPayslipOpen} onOpenChange={setIsPayslipOpen} payslip={selectedPayslip} />
    </div>
  );
};

export default PayrollRunsView;
