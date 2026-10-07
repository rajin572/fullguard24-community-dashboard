import React from "react";
import { Clock } from "lucide-react";
import ReusableTable, { Column } from "@/Components/ui/CustomUi/ReuseableTable";
import {
  ISlaPerformanceData,
  ISlaMatrixItem,
  IContractorScorecardItem,
} from "@/types";
import { DUMMY_SLA_PERFORMANCE } from "./maintenanceDummyData";
// import { useGetSlaPerformanceQuery } from "@/redux/features/maintenance/maintenanceApi";

interface SlaPerformanceViewProps {
  slaData?: ISlaPerformanceData;
}

const SlaPerformanceView: React.FC<SlaPerformanceViewProps> = ({
  slaData = DUMMY_SLA_PERFORMANCE,
}) => {
  // TODO: wire to useGetSlaPerformanceQuery once the endpoint exists.
  /*
  const { data: apiData } = useGetSlaPerformanceQuery(undefined, {
    refetchOnMountOrArgChange: true,
  });
  const data = apiData?.data ?? slaData;
  */
  const data = slaData;

  // Columns for Table 1: Mandated Estate Service Level Agreement (SLA) Matrix
  const matrixColumns: Column<ISlaMatrixItem>[] = [
    {
      header: "CLASSIFICATION & PRIORITY",
      accessorKey: "classification",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 tracking-wider uppercase py-4 px-4.5",
      cellClassName: "py-4 px-4.5",
      render: (_, row) => {
        let colorClass = "text-slate-200";
        if (row.level === "emergency") colorClass = "text-[#ef4444]";
        else if (row.level === "critical") colorClass = "text-[#eab308]";
        else if (row.level === "high") colorClass = "text-[#38bdf8]";
        return (
          <span className={`text-xs sm:text-sm font-medium ${colorClass}`}>
            {row.classification}
          </span>
        );
      },
    },
    {
      header: "CONTRACTED TRADE",
      accessorKey: "contractedTrade",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 tracking-wider uppercase py-4 px-4",
      cellClassName: "py-4 px-4",
      render: (_, row) => (
        <span className="text-xs sm:text-sm text-slate-300">
          {row.contractedTrade}
        </span>
      ),
    },
    {
      header: "ON-SITE TARGET",
      accessorKey: "onSiteTarget",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 tracking-wider uppercase py-4 px-4",
      cellClassName: "py-4 px-4",
      render: (_, row) => (
        <span className="text-xs sm:text-sm font-mono text-slate-300">
          {row.onSiteTarget}
        </span>
      ),
    },
    {
      header: "MAX RESOLUTION",
      accessorKey: "maxResolution",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 tracking-wider uppercase py-4 px-4",
      cellClassName: "py-4 px-4",
      render: (_, row) => (
        <span className="text-xs sm:text-sm font-mono text-slate-300">
          {row.maxResolution}
        </span>
      ),
    },
    {
      header: "ESCALATION TRIGGER",
      accessorKey: "escalationTrigger",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 tracking-wider uppercase py-4 px-4 text-right sm:text-left",
      cellClassName: "py-4 px-4 text-right sm:text-left",
      render: (_, row) => {
        let colorClass = "text-[#9fb3cf]";
        if (row.level === "emergency") colorClass = "text-[#ef4444]";
        else if (row.level === "critical") colorClass = "text-[#eab308]";
        return (
          <span className={`text-xs sm:text-sm font-medium ${colorClass}`}>
            {row.escalationTrigger}
          </span>
        );
      },
    },
  ];

  // Columns for Table 2: Trade Contractor Compliance & Performance Scorecard
  const scorecardColumns: Column<IContractorScorecardItem>[] = [
    {
      header: "CONTRACTOR NAME",
      accessorKey: "contractorName",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 tracking-wider uppercase py-4 px-4.5",
      cellClassName: "py-4 px-4.5",
      render: (_, row) => (
        <span className="text-xs sm:text-sm font-semibold text-white tracking-tight">
          {row.contractorName}
        </span>
      ),
    },
    {
      header: "TRADE SCOPE",
      accessorKey: "tradeScope",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 tracking-wider uppercase py-4 px-4",
      cellClassName: "py-4 px-4",
      render: (_, row) => (
        <span className="text-xs sm:text-sm text-slate-300">
          {row.tradeScope}
        </span>
      ),
    },
    {
      header: "ASSIGNED ORDERS",
      accessorKey: "assignedOrders",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 tracking-wider uppercase py-4 px-4",
      cellClassName: "py-4 px-4",
      render: (_, row) => (
        <span className="text-xs sm:text-sm text-slate-300">
          {row.assignedOrders}
        </span>
      ),
    },
    {
      header: "ON-TIME FIX",
      accessorKey: "onTimeFix",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 tracking-wider uppercase py-4 px-4",
      cellClassName: "py-4 px-4",
      render: (_, row) => (
        <span className="text-xs sm:text-sm font-semibold text-[#10b981]">
          {row.onTimeFix}
        </span>
      ),
    },
    {
      header: "COMPLIANCE RATE",
      accessorKey: "complianceRate",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 tracking-wider uppercase py-4 px-4",
      cellClassName: "py-4 px-4",
      render: (_, row) => (
        <span className="text-xs sm:text-sm font-semibold text-[#10b981]">
          {row.complianceRate}
        </span>
      ),
    },
    {
      header: "STANDING",
      accessorKey: "standing",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 tracking-wider uppercase py-4 px-4 text-right sm:text-left",
      cellClassName: "py-4 px-4 text-right sm:text-left",
      render: (_, row) => (
        <span className="bg-[#064e3b]/40 text-[#34d399] border border-[#059669]/40 text-[10px] font-bold px-2.5 py-1 rounded tracking-wider uppercase inline-block">
          {row.standing}
        </span>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Top 4 KPI Metric Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: SLA TURNAROUND RATE */}
        <div className="bg-[#0c1322] border border-white/10 rounded-2xl p-5 shadow-sm">
          <div className="text-[11px] font-bold tracking-wider text-[#9fb3cf] uppercase">
            SLA TURNAROUND RATE
          </div>
          <div className="text-2xl font-bold text-[#10b981] mt-2 tracking-tight">
            {data.complianceRate}
          </div>
          <p className="text-xs text-[#9fb3cf] mt-1">
            Resolved within mandated time windows
          </p>
        </div>

        {/* Card 2: AVERAGE ON-SITE RESPONSE */}
        <div className="bg-[#0c1322] border border-white/10 rounded-2xl p-5 shadow-sm">
          <div className="text-[11px] font-bold tracking-wider text-[#9fb3cf] uppercase">
            AVERAGE ON-SITE RESPONSE
          </div>
          <div className="text-2xl font-bold text-white mt-2 tracking-tight">
            {data.averageResolutionTime}
          </div>
          <p className="text-xs text-[#9fb3cf] mt-1">
            From ticket receipt to contractor dispatch
          </p>
        </div>

        {/* Card 3: FIRST-TIME FIX RATIO */}
        <div className="bg-[#0c1322] border border-white/10 rounded-2xl p-5 shadow-sm">
          <div className="text-[11px] font-bold tracking-wider text-[#9fb3cf] uppercase">
            FIRST-TIME FIX RATIO
          </div>
          <div className="text-2xl font-bold text-[#38bdf8] mt-2 tracking-tight">
            {data.firstTimeFixRatio}
          </div>
          <p className="text-xs text-[#9fb3cf] mt-1">
            Zero repeat callouts required
          </p>
        </div>

        {/* Card 4: OVERDUE BREACH ALERTS */}
        <div className="bg-[#0c1322] border border-white/10 rounded-2xl p-5 shadow-sm">
          <div className="text-[11px] font-bold tracking-wider text-[#9fb3cf] uppercase">
            OVERDUE BREACH ALERTS
          </div>
          <div className="text-2xl font-bold text-[#10b981] mt-2 tracking-tight">
            {data.overdueBreachesCount}
          </div>
          <p className="text-xs text-[#10b981] mt-1">
            All active tickets within compliance SLA
          </p>
        </div>
      </div>

      {/* Card 1: Mandated Estate Service Level Agreement (SLA) Matrix */}
      <div className="bg-[#0c1322] border border-white/10 rounded-2xl p-5 sm:p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
          <div>
            <div className="flex items-center gap-2">
              <Clock className="size-4 text-[#9fb3cf]" />
              <h2 className="text-base sm:text-lg font-bold text-white tracking-tight">
                Mandated Estate Service Level Agreement (SLA) Matrix
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#9fb3cf] mt-1">
              Statutory response &amp; containment timeframes contracted with estate trade vendors.
            </p>
          </div>

          <span className="bg-[#50133c]/60 text-[#f472b6] border border-[#a21caf]/40 text-xs font-semibold px-3 py-1 rounded-md self-start sm:self-auto shrink-0">
            Binding Estate By-Laws
          </span>
        </div>

        <div className="overflow-hidden rounded-xl border border-white/5 bg-[#080d19]/60">
          <ReusableTable
            data={data.matrix}
            columns={matrixColumns}
            scroll={false}
            pagination={false}
            containerClassName="border-0 shadow-none bg-transparent"
            tableClassName="bg-transparent"
            headerRowClassName="border-b border-white/10 bg-[#080d19] hover:bg-[#080d19]"
            rowClassName="border-b border-white/5 hover:bg-white/[0.02] transition-colors"
          />
        </div>
      </div>

      {/* Card 2: Trade Contractor Compliance & Performance Scorecard (30-Day Window) */}
      <div className="bg-[#0c1322] border border-white/10 rounded-2xl p-5 sm:p-6 shadow-sm">
        <div className="mb-5">
          <h2 className="text-base sm:text-lg font-bold text-white tracking-tight">
            Trade Contractor Compliance &amp; Performance Scorecard (30-Day Window)
          </h2>
          <p className="text-xs sm:text-sm text-[#9fb3cf] mt-1">
            Monthly SLA scorecard used for contract renewal and liquidated damages enforcement.
          </p>
        </div>

        <div className="overflow-hidden rounded-xl border border-white/5 bg-[#080d19]/60">
          <ReusableTable
            data={data.scorecard}
            columns={scorecardColumns}
            scroll={false}
            pagination={false}
            containerClassName="border-0 shadow-none bg-transparent"
            tableClassName="bg-transparent"
            headerRowClassName="border-b border-white/10 bg-[#080d19] hover:bg-[#080d19]"
            rowClassName="border-b border-white/5 hover:bg-white/[0.02] transition-colors"
          />
        </div>
      </div>
    </div>
  );
};

export default SlaPerformanceView;
