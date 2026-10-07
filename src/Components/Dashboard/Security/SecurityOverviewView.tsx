import React from "react";
import { AlertTriangle } from "lucide-react";
import ReusableTable, { Column } from "@/Components/ui/CustomUi/ReuseableTable";
import { ISecurityOverviewData, IGuardRosterItem } from "@/types";
import { DUMMY_SECURITY_OVERVIEW } from "./securityDummyData";
// import { useGetSecurityOverviewQuery } from "@/redux/features/security/securityApi";

interface SecurityOverviewViewProps {
  overviewData?: ISecurityOverviewData;
}

const SecurityOverviewView: React.FC<SecurityOverviewViewProps> = ({
  overviewData = DUMMY_SECURITY_OVERVIEW,
}) => {
  // TODO: wire to useGetSecurityOverviewQuery once the endpoint exists.
  /*
  const { data: apiData, isFetching } = useGetSecurityOverviewQuery(undefined, {
    refetchOnMountOrArgChange: true,
  });
  const data = apiData?.data ?? overviewData;
  */
  const data = overviewData;

  const guardColumns: Column<IGuardRosterItem>[] = [
    {
      header: "OFFICER NAME",
      accessorKey: "officerName",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 tracking-wider uppercase py-4 px-4.5",
      cellClassName: "py-4 px-4.5",
      render: (_, row) => (
        <span className="text-sm font-semibold text-white tracking-tight">
          {row.officerName}
        </span>
      ),
    },
    {
      header: "PSRA BADGE #",
      accessorKey: "badgeNumber",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 tracking-wider uppercase py-4 px-4",
      cellClassName: "py-4 px-4",
      render: (_, row) => (
        <span className="font-mono text-xs sm:text-sm text-[#9fb3cf]">
          {row.badgeNumber}
        </span>
      ),
    },
    {
      header: "ASSIGNED POST",
      accessorKey: "assignedPost",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 tracking-wider uppercase py-4 px-4",
      cellClassName: "py-4 px-4",
      render: (_, row) => (
        <span className="text-xs sm:text-sm text-slate-200">
          {row.assignedPost}
        </span>
      ),
    },
    {
      header: "SHIFT WINDOW",
      accessorKey: "shiftWindow",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 tracking-wider uppercase py-4 px-4",
      cellClassName: "py-4 px-4",
      render: (_, row) => (
        <span className="text-xs text-slate-300">
          {row.shiftWindow}
        </span>
      ),
    },
    {
      header: "COMMS",
      accessorKey: "comms",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 tracking-wider uppercase py-4 px-4",
      cellClassName: "py-4 px-4",
      render: (_, row) => (
        <span className="text-xs font-mono text-[#9fb3cf]">
          {row.comms}
        </span>
      ),
    },
    {
      header: "STATUS",
      accessorKey: "status",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 tracking-wider uppercase py-4 px-4 text-right sm:text-left",
      cellClassName: "py-4 px-4 text-right sm:text-left",
      render: (_, row) => {
        if (row.status === "Active On Post") {
          return (
            <span className="bg-[#11c186]/15 text-[#11c186] border border-[#11c186]/30 px-3 py-1 rounded-md text-[10px] font-bold tracking-wider uppercase inline-block">
              Active On Post
            </span>
          );
        }
        if (row.status === "Roving Patrol") {
          return (
            <span className="bg-[#2061ef]/15 text-[#60a5fa] border border-[#2061ef]/30 px-3 py-1 rounded-md text-[10px] font-bold tracking-wider uppercase inline-block">
              Roving Patrol
            </span>
          );
        }
        return (
          <span className="bg-white/5 text-[#9fb3cf] border border-white/10 px-3 py-1 rounded-md text-[10px] font-bold tracking-wider uppercase inline-block">
            {row.status}
          </span>
        );
      },
    },
  ];

  return (
    <div className="space-y-6">
      {/* Top 3 Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Card 1: Gatehouse 1 */}
        <div className="bg-[#0c1322] border border-white/10 rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-white">
              {data.gatehouses.gatehouse1.title}
            </span>
            <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-medium">
              <span className="size-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>{data.gatehouses.gatehouse1.status}</span>
            </div>
          </div>
          <div className="text-2xl font-bold text-white mt-4 tracking-tight">
            {data.gatehouses.gatehouse1.officersCount}
          </div>
          <p className="text-xs text-[#9fb3cf] mt-2 leading-relaxed">
            {data.gatehouses.gatehouse1.description}
          </p>
        </div>

        {/* Card 2: Gatehouse 2 */}
        <div className="bg-[#0c1322] border border-white/10 rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-white">
              {data.gatehouses.gatehouse2.title}
            </span>
            <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-medium">
              <span className="size-2 rounded-full bg-emerald-400" />
              <span>{data.gatehouses.gatehouse2.status}</span>
            </div>
          </div>
          <div className="text-2xl font-bold text-white mt-4 tracking-tight">
            {data.gatehouses.gatehouse2.officersCount}
          </div>
          <p className="text-xs text-[#9fb3cf] mt-2 leading-relaxed">
            {data.gatehouses.gatehouse2.description}
          </p>
        </div>

        {/* Card 3: Community Noise Curfew */}
        <div className="bg-[#0c1322] border border-white/10 rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-white">
              {data.gatehouses.noiseCurfew.title}
            </span>
            <span className="bg-white/5 border border-white/10 text-[#9fb3cf] text-xs px-2 py-0.5 rounded font-mono">
              {data.gatehouses.noiseCurfew.curfewTime}
            </span>
          </div>
          <div className="text-2xl font-bold text-emerald-400 mt-4 tracking-tight">
            {data.gatehouses.noiseCurfew.status}
          </div>
          <p className="text-xs text-[#9fb3cf] mt-2 leading-relaxed">
            {data.gatehouses.noiseCurfew.description}
          </p>
        </div>
      </div>

      {/* Middle Card: On-Duty Contract Guard Deployment Roster Table */}
      <div className="bg-[#0c1322] border border-white/10 rounded-2xl p-5 shadow-sm">
        <div className="mb-4">
          <div className="flex items-center gap-2">
            <AlertTriangle className="size-4 text-[#9fb3cf]" />
            <h2 className="text-sm sm:text-base font-bold text-white tracking-tight">
              On-Duty Contract Guard Deployment Roster
            </h2>
          </div>
          <p className="text-xs text-[#9fb3cf] mt-1">
            Private Security Regulation Authority (PSRA) certified officers deployed via Hawkeye Electronic Security.
          </p>
        </div>

        <div className="overflow-hidden rounded-xl border border-white/5 bg-[#080d19]/60">
          <ReusableTable
            data={data.guardRoster}
            columns={guardColumns}
            scroll={false}
            pagination={false}
            containerClassName="border-0 shadow-none bg-transparent"
            tableClassName="bg-transparent"
            headerRowClassName="border-b border-white/10 bg-[#080d19] hover:bg-[#080d19]"
            rowClassName="border-b border-white/5 hover:bg-white/[0.02] transition-colors"
          />
        </div>
      </div>

      {/* Bottom 4 KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* KPI 1 */}
        <div className="bg-[#0c1322] border border-white/10 rounded-2xl p-5 shadow-sm">
          <div className="text-[11px] font-bold tracking-wider text-[#9fb3cf] uppercase">
            {data.kpis.rfidClearances.label}
          </div>
          <div className="text-xl sm:text-2xl font-bold text-white mt-1.5 tracking-tight">
            {data.kpis.rfidClearances.count}
          </div>
          <div className="text-xs text-emerald-400 font-medium mt-1">
            {data.kpis.rfidClearances.subtitle}
          </div>
        </div>

        {/* KPI 2 */}
        <div className="bg-[#0c1322] border border-white/10 rounded-2xl p-5 shadow-sm">
          <div className="text-[11px] font-bold tracking-wider text-[#9fb3cf] uppercase">
            {data.kpis.visitorQrScans.label}
          </div>
          <div className="text-xl sm:text-2xl font-bold text-[#38bdf8] mt-1.5 tracking-tight">
            {data.kpis.visitorQrScans.count}
          </div>
          <div className="text-xs text-[#9fb3cf] mt-1">
            {data.kpis.visitorQrScans.subtitle}
          </div>
        </div>

        {/* KPI 3 */}
        <div className="bg-[#0c1322] border border-white/10 rounded-2xl p-5 shadow-sm">
          <div className="text-[11px] font-bold tracking-wider text-[#9fb3cf] uppercase">
            {data.kpis.deliveryCouriers.label}
          </div>
          <div className="text-xl sm:text-2xl font-bold text-[#facc15] mt-1.5 tracking-tight">
            {data.kpis.deliveryCouriers.count}
          </div>
          <div className="text-xs text-[#9fb3cf] mt-1">
            {data.kpis.deliveryCouriers.subtitle}
          </div>
        </div>

        {/* KPI 4 */}
        <div className="bg-[#0c1322] border border-white/10 rounded-2xl p-5 shadow-sm">
          <div className="text-[11px] font-bold tracking-wider text-[#9fb3cf] uppercase">
            {data.kpis.curfewViolations.label}
          </div>
          <div className="text-xl sm:text-2xl font-bold text-emerald-400 mt-1.5 tracking-tight">
            {data.kpis.curfewViolations.count}
          </div>
          <div className="text-xs text-[#9fb3cf] mt-1">
            {data.kpis.curfewViolations.subtitle}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SecurityOverviewView;

