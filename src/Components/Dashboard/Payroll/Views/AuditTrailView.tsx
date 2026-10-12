import React, { useState } from "react";
import { Search, History } from "lucide-react";
import ReusableTable, { Column } from "@/Components/ui/CustomUi/ReuseableTable";
import { ISalaryAuditTrailItem } from "@/types";
import { DUMMY_SALARY_AUDIT_TRAIL } from "../payrollDummyData";

const AuditTrailView: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredAudit = DUMMY_SALARY_AUDIT_TRAIL.filter((item) => {
    const name = item.employeeName || "";
    const change = item.changeType || "";
    const approver = item.approvedBy || item.authorizedBy || "";
    const reason = item.reason || item.justification || "";

    return (
      name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      change.toLowerCase().includes(searchTerm.toLowerCase()) ||
      approver.toLowerCase().includes(searchTerm.toLowerCase()) ||
      reason.toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  const columns: Column<ISalaryAuditTrailItem>[] = [
    {
      header: "STAFF MEMBER",
      accessorKey: "effectiveDate",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 uppercase py-4 px-4",
      cellClassName: "py-4 px-4 text-xs font-semibold text-white",
      render: (_, row) => row.employeeName || "Marsha Campbell",
    },
    {
      header: "EFFECTIVE DATE",
      accessorKey: "effectiveDate",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 uppercase py-4 px-4",
      cellClassName: "py-4 px-4 font-mono text-xs text-slate-300",
      render: (_, row) => row.effectiveDate,
    },
    {
      header: "PREVIOUS RATE",
      accessorKey: "previousRate",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 uppercase py-4 px-4",
      cellClassName: "py-4 px-4 font-mono text-xs text-[#9fb3cf]",
      render: (_, row) =>
        typeof row.previousRate === "number"
          ? `$${row.previousRate.toLocaleString()} ${row.rateType === "Hourly" ? "/ hr" : "/ mo"}`
          : String(row.previousRate),
    },
    {
      header: "NEW RATE",
      accessorKey: "effectiveDate",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 uppercase py-4 px-4",
      cellClassName: "py-4 px-4 font-mono text-xs text-emerald-400 font-bold",
      render: (_, row) =>
        row.newRate
          ? `$${Number(row.newRate).toLocaleString()} ${row.rateType === "Hourly" ? "/ hr" : "/ mo"}`
          : row.newCommittedRate || "—",
    },
    {
      header: "CHANGE REASON",
      accessorKey: "effectiveDate",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 uppercase py-4 px-4",
      cellClassName: "py-4 px-4 text-xs text-slate-200",
      render: (_, row) => (
        <div className="flex flex-col">
          <span className="font-medium text-white">{row.changeType || "Contract Rate"}</span>
          <span className="text-[11px] text-[#9fb3cf]">{row.reason || row.justification || "—"}</span>
        </div>
      ),
    },
    {
      header: "AUTHORIZING OFFICIAL",
      accessorKey: "effectiveDate",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 uppercase py-4 px-4",
      cellClassName: "py-4 px-4 text-xs text-purple-300 font-medium",
      render: (_, row) => row.approvedBy || row.authorizedBy || "Board of Directors",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Top Banner & Search */}
      <div className="bg-[#0c1322] border border-white/10 rounded-2xl p-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 shadow-sm">
        <div className="relative w-full sm:max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-[#9fb3cf]/70" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search audit trail by staff, approver, or change type..."
            className="w-full bg-[#080d19] border border-white/10 rounded-xl pl-10 pr-4 py-2 text-xs sm:text-sm text-white placeholder:text-[#9fb3cf]/50 focus:outline-none focus:border-[#2061ef] transition-colors"
          />
        </div>

        <div className="flex items-center gap-2 text-xs text-[#9fb3cf]">
          <History className="size-4 text-purple-400" />
          <span>Immutable Compensation &amp; Employment History</span>
        </div>
      </div>

      {/* Table Container */}
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0c1322] shadow-sm">
        <ReusableTable
          data={filteredAudit}
          columns={columns}
          scroll={false}
          pagination={false}
          containerClassName="border-0 shadow-none bg-transparent"
          tableClassName="bg-transparent"
          headerRowClassName="border-b border-white/10 bg-[#080d19]/80"
          rowClassName="border-b border-white/5 hover:bg-white/[0.02] transition-colors"
        />
      </div>
    </div>
  );
};

export default AuditTrailView;

