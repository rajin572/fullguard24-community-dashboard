import React from "react";
import { Download, CheckCircle2, Calendar, Globe, FileSpreadsheet } from "lucide-react";
import ReusableTable, { Column } from "@/Components/ui/CustomUi/ReuseableTable";
import { DUMMY_SO01_SCHEDULE, IStatutoryHeadItem } from "../payrollDummyData";

const StatutorySO01View: React.FC = () => {
  const columns: Column<IStatutoryHeadItem>[] = [
    {
      header: "STATUTORY HEAD",
      accessorKey: "statutoryHead",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 uppercase py-4 px-4",
      cellClassName: "py-4 px-4 text-xs font-semibold text-white",
      render: (_, row) => row.statutoryHead,
    },
    {
      header: "GOVERNING ACT",
      accessorKey: "governingAct",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 uppercase py-4 px-4",
      cellClassName: "py-4 px-4 text-xs text-slate-300",
      render: (_, row) => row.governingAct,
    },
    {
      header: "EMPLOYEE DEDUCTIONS",
      accessorKey: "employeeDeductions",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 uppercase py-4 px-4",
      cellClassName: "py-4 px-4 font-mono text-xs text-rose-400",
      render: (_, row) =>
        row.employeeDeductions > 0 ? `$${row.employeeDeductions.toLocaleString("en-US")}` : "$0.00",
    },
    {
      header: "EMPLOYER CONTRIBUTIONS",
      accessorKey: "employerContributions",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 uppercase py-4 px-4",
      cellClassName: "py-4 px-4 font-mono text-xs text-cyan-400",
      render: (_, row) =>
        row.employerContributions > 0 ? `$${row.employerContributions.toLocaleString("en-US")}` : "$0.00",
    },
    {
      header: "TOTAL REMITTANCE (JMD)",
      accessorKey: "totalRemittance",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 uppercase py-4 px-4",
      cellClassName: "py-4 px-4 font-mono text-xs font-bold text-white",
      render: (_, row) => `$${row.totalRemittance.toLocaleString("en-US")}`,
    },
    {
      header: "FILING STATUS",
      accessorKey: "status",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 uppercase py-4 px-4",
      cellClassName: "py-4 px-4 text-xs",
      render: () => (
        <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2.5 py-0.5 rounded text-[10px] font-semibold tracking-wider uppercase inline-flex items-center gap-1">
          <CheckCircle2 className="size-3" />
          COMPLIANT
        </span>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Top Banner Card (Matches Image 4) */}
      <div className="bg-[#0c1322] border border-white/10 rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-sm">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            Tax Administration Jamaica (TAJ) SO01 Remittance
          </h2>
          <p className="text-xs text-[#9fb3cf] mt-0.5">
            Monthly statutory deductions report required for filing on or before the 14th of each following month via the TAJ Revenue Administration Information System (RAiS).
          </p>
        </div>

        <button
          type="button"
          className="bg-white/5 border border-white/10 hover:bg-white/10 text-white px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-2 transition-all cursor-pointer shadow-sm shrink-0"
        >
          <Download className="size-4" />
          <span>Export SO01 Schedule</span>
        </button>
      </div>

      {/* Table Container */}
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0c1322] shadow-sm">
        <ReusableTable
          data={DUMMY_SO01_SCHEDULE}
          columns={columns}
          scroll={false}
          pagination={false}
          containerClassName="border-0 shadow-none bg-transparent"
          tableClassName="bg-transparent"
          headerRowClassName="border-b border-white/10 bg-[#080d19]/80"
          rowClassName="border-b border-white/5 hover:bg-white/[0.02] transition-colors"
        />

        {/* Total Remittance Footer Bar */}
        <div className="bg-[#080d19] border-t border-white/10 p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-white uppercase tracking-wider">
              TOTAL STATUTORY REMITTANCE DUE (OCTOBER 2026):
            </span>
          </div>

          <div className="flex items-center gap-6 text-xs font-mono flex-wrap">
            <div>
              <span className="text-[#9fb3cf]">Employee Withholding: </span>
              <span className="text-rose-400 font-bold">$162,049</span>
            </div>
            <div>
              <span className="text-[#9fb3cf]">Employer Contribution: </span>
              <span className="text-cyan-400 font-bold">$137,308</span>
            </div>
            <div>
              <span className="text-[#9fb3cf]">Combined Remittance: </span>
              <span className="text-2xl font-extrabold text-[#00c57e]">$299,357 JMD</span>
            </div>
          </div>
        </div>
      </div>

      {/* TAJ Filing Instructions Card */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-[#0c1322] border border-white/10 rounded-2xl p-4 flex items-center gap-3">
          <Calendar className="size-5 text-amber-400" />
          <div>
            <span className="text-[10px] text-[#9fb3cf] uppercase tracking-wider block">Monthly Filing Due Date</span>
            <span className="text-xs font-bold text-amber-400">14th of each following month</span>
          </div>
        </div>

        <div className="bg-[#0c1322] border border-white/10 rounded-2xl p-4 flex items-center gap-3">
          <Globe className="size-5 text-[#00c57e]" />
          <div>
            <span className="text-[10px] text-[#9fb3cf] uppercase tracking-wider block">Filing Portal</span>
            <span className="text-xs font-bold text-white">TAJ RAiS Portal (jamaicatax.gov.jm)</span>
          </div>
        </div>

        <div className="bg-[#0c1322] border border-white/10 rounded-2xl p-4 flex items-center gap-3">
          <FileSpreadsheet className="size-5 text-cyan-400" />
          <div>
            <span className="text-[10px] text-[#9fb3cf] uppercase tracking-wider block">SO01 Schedule Batch Ref</span>
            <span className="text-xs font-mono font-bold text-white">SO01-PPV1-2026-10</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatutorySO01View;
