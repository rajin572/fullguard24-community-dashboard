import React, { useState } from "react";
import { Plus, CheckCircle2 } from "lucide-react";
import ReusableTable, { Column } from "@/Components/ui/CustomUi/ReuseableTable";
import { ITimesheetRecord } from "@/types";
import { DUMMY_TIMESHEETS } from "../payrollDummyData";
import EnterHoursModal from "../Modals/EnterHoursModal";
// import { useGetTimesheetsQuery } from "@/redux/features/payroll/payrollApi";

const TimesheetsView: React.FC = () => {
  const [isEnterHoursOpen, setIsEnterHoursOpen] = useState(false);
  const [selectedStaff, setSelectedStaff] = useState<string | undefined>();

  // TODO: wire to useGetTimesheetsQuery once the endpoint exists.
  /*
  const { data: timesheetsData, isFetching } = useGetTimesheetsQuery(
    { page: 1, limit: 10, period: "October 2026 Monthly" },
    { refetchOnMountOrArgChange: true }
  );
  */

  const handleEditHours = (row: ITimesheetRecord) => {
    setSelectedStaff(row.employeeName ? `${row.employeeName} (${row.employeeId})` : undefined);
    setIsEnterHoursOpen(true);
  };

  const handleOpenNewHours = () => {
    setSelectedStaff(undefined);
    setIsEnterHoursOpen(true);
  };

  const columns: Column<ITimesheetRecord>[] = [
    {
      header: "EMPLOYEE",
      accessorKey: "employeeName",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 uppercase py-4 px-4",
      cellClassName: "py-4 px-4 text-xs",
      render: (_, row) => (
        <div className="flex items-center gap-3">
          <div className="size-9 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[#00c57e] font-bold text-xs flex items-center justify-center shrink-0">
            {(row.employeeName || "ST")
              .split(" ")
              .filter(Boolean)
              .map((n) => n[0])
              .join("")
              .slice(0, 2)}
          </div>
          <div className="flex flex-col">
            <span className="font-semibold text-white">{row.employeeName}</span>
            <span className="text-[11px] text-[#9fb3cf] font-normal">
              {row.shift || `${row.employeeId} • Staff`}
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
      header: "REGULAR HOURS",
      accessorKey: "regularHours",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 uppercase py-4 px-4 text-center",
      cellClassName: "py-4 px-4 text-xs text-white font-mono text-center font-medium",
      render: (_, row) => `${row.regularHours}h`,
    },
    {
      header: "OVERTIME HOURS (1.5X)",
      accessorKey: "overtime15x",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 uppercase py-4 px-4 text-center",
      cellClassName: "py-4 px-4 text-xs text-slate-200 font-mono text-center",
      render: (_, row) => (row.overtime15x && row.overtime15x > 0 ? `${row.overtime15x}h` : "0h"),
    },
    {
      header: "HOLIDAY / REST DAY (2.0X)",
      accessorKey: "holidayRest20x",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 uppercase py-4 px-4 text-center",
      cellClassName: "py-4 px-4 text-xs text-cyan-400 font-mono text-center",
      render: (_, row) =>
        row.holidayRest20x && row.holidayRest20x > 0 ? `+${row.holidayRest20x}h` : "0h",
    },
    {
      header: "LEAVE HOURS",
      accessorKey: "totalHours",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 uppercase py-4 px-4 text-center",
      cellClassName: "py-4 px-4 text-xs text-cyan-400 font-mono text-center",
      render: (_, row) => (row.employeeId === "PPV1-EMP-004" ? "+16h" : "0h"),
    },
    {
      header: "TOTAL HOURS",
      accessorKey: "totalHours",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 uppercase py-4 px-4 text-center",
      cellClassName: "py-4 px-4 text-xs text-white font-mono text-center font-bold",
      render: (_, row) => `${row.totalHours}h`,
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
      render: (_, row) => (
        <button
          type="button"
          onClick={() => handleEditHours(row)}
          className="bg-white/5 border border-white/10 hover:bg-white/10 text-white text-xs px-3 py-1.5 rounded-lg transition-colors font-medium cursor-pointer"
        >
          Edit Hours
        </button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Top Banner Card (Matches Image 1) */}
      <div className="bg-[#0c1322] border border-white/10 rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-sm">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            Community Staff Attendance &amp; Timesheets
          </h2>
          <p className="text-xs text-[#9fb3cf] mt-0.5">
            Regular hours, Jamaican statutory overtime (1.5x on normal overtime, 2.0x on gazetted public holidays &amp; rest days).
          </p>
        </div>

        <button
          type="button"
          onClick={handleOpenNewHours}
          className="bg-[#00c57e] hover:bg-[#059669] text-white px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-2 transition-all cursor-pointer shadow-md shadow-emerald-950/40 shrink-0"
        >
          <Plus className="size-4 stroke-[2.5]" />
          <span>Enter Hours</span>
        </button>
      </div>

      {/* Table Container */}
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0c1322] shadow-sm">
        <ReusableTable
          data={DUMMY_TIMESHEETS}
          columns={columns}
          scroll={false}
          pagination={false}
          containerClassName="border-0 shadow-none bg-transparent"
          tableClassName="bg-transparent"
          headerRowClassName="border-b border-white/10 bg-[#080d19]/80"
          rowClassName="border-b border-white/5 hover:bg-white/[0.02] transition-colors"
        />
      </div>

      {/* Enter Hours Modal */}
      <EnterHoursModal
        open={isEnterHoursOpen}
        onOpenChange={setIsEnterHoursOpen}
        initialEmployee={selectedStaff}
      />
    </div>
  );
};

export default TimesheetsView;
