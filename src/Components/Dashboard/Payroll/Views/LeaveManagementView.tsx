import React, { useState } from "react";
import { Plus, CheckCircle2 } from "lucide-react";
import ReusableTable, { Column } from "@/Components/ui/CustomUi/ReuseableTable";
import { DUMMY_LEAVE_GOVERNANCE, ILeaveGovernanceRecord } from "../payrollDummyData";
import RecordLeaveModal from "../Modals/RecordLeaveModal";
// import { useGetLeaveListQuery } from "@/redux/features/payroll/payrollApi";

const LeaveManagementView: React.FC = () => {
  const [isRecordLeaveOpen, setIsRecordLeaveOpen] = useState(false);

  // TODO: wire to useGetLeaveListQuery once the endpoint exists.
  /*
  const { data: leaveData, isFetching } = useGetLeaveListQuery(
    { page: 1, limit: 10 },
    { refetchOnMountOrArgChange: true }
  );
  */

  const columns: Column<ILeaveGovernanceRecord>[] = [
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
            <span className="text-[11px] text-[#9fb3cf] font-normal">{row.role}</span>
          </div>
        </div>
      ),
    },
    {
      header: "LEAVE TYPE",
      accessorKey: "leaveType",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 uppercase py-4 px-4",
      cellClassName: "py-4 px-4 text-xs text-white",
      render: (_, row) => row.leaveType,
    },
    {
      header: "START DATE",
      accessorKey: "startDate",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 uppercase py-4 px-4",
      cellClassName: "py-4 px-4 font-mono text-xs text-slate-300",
      render: (_, row) => row.startDate,
    },
    {
      header: "END DATE",
      accessorKey: "endDate",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 uppercase py-4 px-4",
      cellClassName: "py-4 px-4 font-mono text-xs text-slate-300",
      render: (_, row) => row.endDate,
    },
    {
      header: "DAYS",
      accessorKey: "days",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 uppercase py-4 px-4 text-center",
      cellClassName: "py-4 px-4 font-mono text-xs text-center font-bold text-white",
      render: (_, row) => `${row.days} Days`,
    },
    {
      header: "STATUTORY BASIS",
      accessorKey: "statutoryBasis",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 uppercase py-4 px-4",
      cellClassName: "py-4 px-4 text-xs",
      render: (_, row) => (
        <span className="bg-white/5 border border-white/10 px-2.5 py-1 rounded text-[11px] text-[#9fb3cf]">
          {row.statutoryBasis}
        </span>
      ),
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
      render: () => (
        <button
          type="button"
          onClick={() => setIsRecordLeaveOpen(true)}
          className="bg-white/5 border border-white/10 hover:bg-white/10 text-white text-xs px-3 py-1.5 rounded-lg transition-colors font-medium cursor-pointer"
        >
          Details
        </button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Top Banner Card (Matches Image 2) */}
      <div className="bg-[#0c1322] border border-white/10 rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-sm">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            Employee Leave Governance (Holidays with Pay Act)
          </h2>
          <p className="text-xs text-[#9fb3cf] mt-0.5">
            Tracks Annual Vacation Leave (Holidays with Pay Act - 1 day per 22 days worked), Sick Leave (Holidays with Pay Act), and Maternity Leave.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsRecordLeaveOpen(true)}
          className="bg-[#00c57e] hover:bg-[#059669] text-white px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-2 transition-all cursor-pointer shadow-md shadow-emerald-950/40 shrink-0"
        >
          <Plus className="size-4 stroke-[2.5]" />
          <span>Record Leave</span>
        </button>
      </div>

      {/* Table Container */}
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0c1322] shadow-sm">
        <ReusableTable
          data={DUMMY_LEAVE_GOVERNANCE}
          columns={columns}
          scroll={false}
          pagination={false}
          containerClassName="border-0 shadow-none bg-transparent"
          tableClassName="bg-transparent"
          headerRowClassName="border-b border-white/10 bg-[#080d19]/80"
          rowClassName="border-b border-white/5 hover:bg-white/[0.02] transition-colors"
        />
      </div>

      {/* Record Leave Modal */}
      <RecordLeaveModal
        open={isRecordLeaveOpen}
        onOpenChange={setIsRecordLeaveOpen}
      />
    </div>
  );
};

export default LeaveManagementView;
