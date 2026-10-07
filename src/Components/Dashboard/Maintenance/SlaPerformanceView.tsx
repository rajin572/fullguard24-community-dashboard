import React from "react";
import { CheckCircle2, TrendingUp, Clock, AlertCircle } from "lucide-react";
import ReusableTable, { Column } from "@/Components/ui/CustomUi/ReuseableTable";
import { ISlaPerformanceData, ISlaMetricItem } from "@/types";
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

  const columns: Column<ISlaMetricItem>[] = [
    {
      header: "SLA PERFORMANCE BENCHMARK",
      accessorKey: "metric",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 tracking-wider uppercase py-4 px-4.5",
      cellClassName: "py-4 px-4.5",
      render: (_, row) => (
        <span className="text-sm font-semibold text-white tracking-tight">
          {row.metric}
        </span>
      ),
    },
    {
      header: "ACTUAL PERFORMANCE",
      accessorKey: "value",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 tracking-wider uppercase py-4 px-4",
      cellClassName: "py-4 px-4",
      render: (_, row) => (
        <span className="text-sm font-bold text-emerald-400">
          {row.value}
        </span>
      ),
    },
    {
      header: "CONTRACT TARGET",
      accessorKey: "target",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 tracking-wider uppercase py-4 px-4",
      cellClassName: "py-4 px-4",
      render: (_, row) => (
        <span className="text-xs font-mono text-[#9fb3cf]">
          {row.target}
        </span>
      ),
    },
    {
      header: "STATUS",
      accessorKey: "status",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 tracking-wider uppercase py-4 px-4 text-right sm:text-left",
      cellClassName: "py-4 px-4 text-right sm:text-left",
      render: (_, row) => (
        <span className="bg-[#11c186]/15 text-[#11c186] border border-[#11c186]/30 px-3 py-1 rounded-md text-[10px] font-bold tracking-wider uppercase inline-block">
          {row.status}
        </span>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* 4 Summary KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1 */}
        <div className="bg-[#0c1322] border border-white/10 rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold tracking-wider text-[#9fb3cf] uppercase">
              OVERALL COMPLIANCE
            </span>
            <TrendingUp className="size-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-bold text-emerald-400 mt-2 tracking-tight">
            {data.complianceRate}
          </div>
          <p className="text-xs text-[#9fb3cf] mt-1">
            Contract target: 95.0%
          </p>
        </div>

        {/* Card 2 */}
        <div className="bg-[#0c1322] border border-white/10 rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold tracking-wider text-[#9fb3cf] uppercase">
              AVG RESOLUTION TIME
            </span>
            <Clock className="size-4 text-[#38bdf8]" />
          </div>
          <div className="text-2xl font-bold text-white mt-2 tracking-tight">
            {data.averageResolutionTime}
          </div>
          <p className="text-xs text-[#9fb3cf] mt-1">
            Routine trade tickets
          </p>
        </div>

        {/* Card 3 */}
        <div className="bg-[#0c1322] border border-white/10 rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold tracking-wider text-[#9fb3cf] uppercase">
              RESOLVED TICKETS
            </span>
            <CheckCircle2 className="size-4 text-[#a855f7]" />
          </div>
          <div className="text-2xl font-bold text-white mt-2 tracking-tight">
            {data.resolvedTicketsCount} Tickets
          </div>
          <p className="text-xs text-[#9fb3cf] mt-1">
            On-time closure rate
          </p>
        </div>

        {/* Card 4 */}
        <div className="bg-[#0c1322] border border-white/10 rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold tracking-wider text-[#9fb3cf] uppercase">
              OPEN SLA BREACHES
            </span>
            <AlertCircle className="size-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-bold text-emerald-400 mt-2 tracking-tight">
            {data.openViolationsCount} Breaches
          </div>
          <p className="text-xs text-[#9fb3cf] mt-1">
            Zero penalty incidents
          </p>
        </div>
      </div>

      {/* SLA Benchmarks Table Card */}
      <div className="bg-[#0c1322] border border-white/10 rounded-2xl p-5 sm:p-6 shadow-sm">
        <div className="mb-4">
          <h2 className="text-base sm:text-lg font-bold text-white tracking-tight">
            Contractor SLA Performance &amp; Turnaround Benchmarks
          </h2>
          <p className="text-xs sm:text-sm text-[#9fb3cf] mt-1">
            Live compliance monitoring across verified estate vendor agreements.
          </p>
        </div>

        <div className="overflow-hidden rounded-xl border border-white/5 bg-[#080d19]/60">
          <ReusableTable
            data={data.metrics}
            columns={columns}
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

