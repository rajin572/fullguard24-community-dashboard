import React from "react";
import { Download } from "lucide-react";
import { Column, FooterCell } from "@/Components/ui/CustomUi/ReuseableTable";
import { cn } from "@/lib/utils";
import { DUMMY_SO01_SCHEDULE, DUMMY_SO01_SUMMARY, IStatutoryHeadItem } from "../payrollDummyData";
import PayrollTableCard from "../shared/PayrollTableCard";
import { PAYROLL_CARD_CLASS, PAYROLL_CYAN_OUTLINE_BUTTON_CLASS } from "../shared/payrollStyles";
// TODO: payrollApi has no statutory endpoint yet. Add one, e.g.
//   getStatutorySo01: builder.query({ query: (params) => ({ url: "/admin/payroll/statutory/so01", method: "GET", params }) })
// and export useGetStatutorySo01Query, then uncomment below.
// import { useGetStatutorySo01Query } from "@/redux/features/payroll/payrollApi";

const money = (value: number) => `$${value.toLocaleString("en-US")}`;

/** "APPROVED" -> "Approved", as the filing status column shows it. */
const titleCase = (value: string) => value.charAt(0).toUpperCase() + value.slice(1).toLowerCase();

const StatutorySO01View: React.FC = () => {
  /*
  const { data: so01Data, isFetching } = useGetStatutorySo01Query(
    { month: "2026-10" },
    { refetchOnMountOrArgChange: true }
  );
  const schedule = so01Data?.data?.heads ?? [];
  const summary = so01Data?.data?.summary ?? DUMMY_SO01_SUMMARY;
  */
  const schedule = DUMMY_SO01_SCHEDULE;
  const summary = DUMMY_SO01_SUMMARY;

  const handleExportCsv = () => {
    // TODO: swap for the server export once it exists, e.g. GET /admin/payroll/statutory/so01/export.
    const header = ["Statutory Head", "Governing Act", "Employee Deductions", "Employer Contributions", "Total Remittance (JMD)", "Filing Status"];
    const rows = schedule.map((row) => [
      row.statutoryHead,
      row.governingAct,
      row.employeeDeductions,
      row.employerContributions,
      row.totalRemittance,
      row.status,
    ]);
    rows.push([
      "Total Statutory Remittance Liability",
      `${summary.employeesReported} Employees Reported`,
      summary.totalEmployeeDeductions,
      summary.totalEmployerContributions,
      summary.totalRemittance,
      `Due ${summary.dueDate}`,
    ]);
    const csv = [header, ...rows]
      .map((cells) => cells.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(","))
      .join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8;" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "SO01-PPV2-2026-10.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  const columns: Column<IStatutoryHeadItem>[] = [
    {
      header: "Statutory Head",
      accessorKey: "statutoryHead",
      width: 232,
      render: (value) => <span className="text-[9.9px] font-semibold text-white">{value}</span>,
    },
    {
      header: "Governing Act",
      accessorKey: "governingAct",
      render: (value) => <span className="text-[9.9px] text-[#8c99ad]">{value}</span>,
    },
    {
      header: <>Employee<br />Deductions</>,
      accessorKey: "employeeDeductions",
      width: 125,
      render: (value) => <span className="text-[9.9px] font-semibold text-white">{money(value)}</span>,
    },
    {
      header: <>Employer<br />Contributions</>,
      accessorKey: "employerContributions",
      width: 147,
      render: (value) => <span className="text-[9.9px] text-[#01c1df]">{money(value)}</span>,
    },
    {
      header: <>Total Remittance<br />(JMD)</>,
      accessorKey: "totalRemittance",
      width: 162,
      render: (value) => <span className="text-[9.9px] font-semibold text-white">{money(value)}</span>,
    },
    {
      header: "Filing Status",
      accessorKey: "status",
      width: 101,
      render: (value) => <span className="text-[9.9px] font-semibold text-[#00dca1]">{titleCase(value)}</span>,
    },
  ];

  const footer: FooterCell[] = [
    {
      content: (
        <span className="block w-[140px] whitespace-normal text-[9.9px] font-semibold leading-[11px] text-[#94a1b5]">
          Total Statutory Remittance Liability
        </span>
      ),
    },
    {
      content: (
        <span className="text-[9.9px] font-semibold text-[#94a1b5]">
          {summary.employeesReported} Employees Reported
        </span>
      ),
    },
    { content: <span className="text-[9.9px] font-semibold text-[#ff5774]">{money(summary.totalEmployeeDeductions)}</span> },
    { content: <span className="text-[9.9px] font-semibold text-[#00cceb]">{money(summary.totalEmployerContributions)}</span> },
    { content: <span className="text-[9.9px] font-bold text-[#00dca1]">{money(summary.totalRemittance)} JMD</span> },
    {
      content: (
        <span className="block w-[60px] whitespace-normal text-[9.9px] font-semibold leading-[11px] text-[#94a1b5]">
          Due {summary.dueDate}
        </span>
      ),
    },
  ];

  return (
    <div className={cn(PAYROLL_CARD_CLASS, "border-[#1e2d46] bg-[#10192c] px-[21px] pt-[26px] pb-[22px]")}>
      <div className="flex flex-col justify-between gap-4 border-b border-[#253149] pb-[15px] sm:flex-row sm:items-center">
        <div className="min-w-0">
          <p className="text-[12px] font-bold uppercase leading-4 text-[#00dfa6]">Official TAJ Monthly Remittance Schedule</p>
          <h2 className="mt-[3px] text-[22px] font-bold leading-[28px] text-[#f6f8ff]">
            Tax Administration Jamaica (TAJ) SO01 Remittance
          </h2>
          <p className="mt-[2px] text-[12px] leading-4 text-[#78859b]">
            Employer: {summary.employerName} • TRN: {summary.employerTrn}
          </p>
        </div>

        <button
          type="button"
          onClick={handleExportCsv}
          className={cn(
            PAYROLL_CYAN_OUTLINE_BUTTON_CLASS,
            "h-[29px] shrink-0 gap-[9px] self-start rounded-[7px] border-[#007a91] bg-[#073f51] px-[13px] text-[12px] font-semibold text-[#43d6ed] sm:self-auto"
          )}
        >
          <Download className="size-3.5" />
          Export SO01 CSV
        </button>
      </div>

      <PayrollTableCard
        data={schedule}
        columns={columns}
        footer={footer}
        variant="striped"
        className="mt-[17px] rounded-[10px] border-[#213049]"
        headRowClassName="h-[37px]"
        rowClassName="border-[#202c42]"
        rowHeightClassName="h-[53px]"
        footerRowClassName="h-[49px] bg-[#151f33] hover:bg-[#151f33]"
        headClassName="leading-[8px]"
      />
    </div>
  );
};

export default StatutorySO01View;
