import React, { useState } from "react";
import { Plus } from "lucide-react";
import { Column } from "@/Components/ui/CustomUi/ReuseableTable";
import { ITimesheetRecord } from "@/types";
import { cn } from "@/lib/utils";
import { DUMMY_TIMESHEETS } from "../payrollDummyData";
import EnterHoursModal from "../Modals/EnterHoursModal";
import PayrollSectionHeader from "../shared/PayrollSectionHeader";
import PayrollTableCard from "../shared/PayrollTableCard";
import PayrollTag, { statusTagVariant } from "../shared/PayrollTag";
import { PAYROLL_DARK_BUTTON_CLASS, PAYROLL_PRIMARY_BUTTON_CLASS } from "../shared/payrollStyles";
import { useCanManage } from "@/hooks/usePermissions";
// import { useGetTimesheetsQuery } from "@/redux/features/payroll/payrollApi";

/** "0h" for nothing, "+14h" for extra hours on top of the regular ones. */
const extraHours = (hours?: number) => (hours && hours > 0 ? `+${hours}h` : "0h");

const TimesheetsView: React.FC = () => {
  const canManage = useCanManage();
  const [isEnterHoursOpen, setIsEnterHoursOpen] = useState(false);
  const [selectedStaff, setSelectedStaff] = useState<string | undefined>();

  // TODO: replace DUMMY_TIMESHEETS once the timesheets endpoint is live.
  /*
  const { data: timesheetsData, isFetching } = useGetTimesheetsQuery(
    { page: 1, limit: 10, period: "October 2026 Monthly" },
    { refetchOnMountOrArgChange: true }
  );
  const timesheets = timesheetsData?.data?.data ?? [];
  */
  const timesheets = DUMMY_TIMESHEETS;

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
      header: "Employee",
      accessorKey: "employeeName",
      cellClassName: "whitespace-normal!",
      render: (_, row) => (
        <div className="flex flex-col">
          <span className="whitespace-nowrap text-[10px] font-semibold leading-[13px] text-[#f5f7fb]">
            {row.employeeName}
          </span>
          <span className="mt-[2px] max-w-[180px] text-[7px] leading-[9px] text-[#6f7e96]">
            {row.shift || row.employeeId}
          </span>
        </div>
      ),
    },
    {
      header: "Pay Period",
      accessorKey: "payPeriod",
      width: 113,
      cellClassName: "whitespace-normal!",
      render: (value) => <span className="block w-[76px] text-[9.8px] leading-[10px] text-[#8c99ad]">{value}</span>,
    },
    {
      header: <>Regular<br />Hours</>,
      accessorKey: "regularHours",
      width: 86,
      render: (value) => <span className="text-[9.6px] font-semibold text-white">{`${value}h`}</span>,
    },
    {
      header: <>Overtime Hours<br />(1.5X)</>,
      accessorKey: "overtime15x",
      width: 131,
      render: (value) => <span className="text-[9.6px] text-[#02c492]">{extraHours(value)}</span>,
    },
    {
      header: <>Holiday / Rest<br />Day (2.0X)</>,
      accessorKey: "holidayRest20x",
      width: 120,
      render: (value) => <span className="text-[9.6px] text-[#d29908]">{extraHours(value)}</span>,
    },
    {
      header: <>Leave<br />Hours</>,
      accessorKey: "leaveHours",
      width: 73,
      render: (value) => <span className="text-[9.6px] text-[#03aac7]">{extraHours(value)}</span>,
    },
    {
      header: <>Total<br />Hours</>,
      accessorKey: "totalHours",
      width: 74,
      render: (value) => <span className="text-[9.6px] font-bold text-white">{`${value}h`}</span>,
    },
    {
      header: "Status",
      accessorKey: "status",
      width: 108,
      render: (value) => (
        <PayrollTag variant={statusTagVariant(value)} className="h-[16px] px-[6px] text-[8px]">
          {String(value).toUpperCase()}
        </PayrollTag>
      ),
    },
    {
      header: "Actions",
      accessorKey: "_id",
      width: 84,
      cellClassName: "pl-0",
      render: (_, row) => (
        canManage && (
          <button type="button" onClick={() => handleEditHours(row)} className={cn(PAYROLL_DARK_BUTTON_CLASS, "text-[9px]")}>
            Edit Hours
          </button>
        )
      ),
    },
  ];

  return (
    <div className="space-y-[17px]">
      <PayrollSectionHeader
        title="Community Staff Attendance & Timesheets"
        subtitle="Regular hours, Jamaican statutory overtime (1.5x), and rest day / holiday hours (2.0x)"
        action={
          canManage && (
            <button
              type="button"
              onClick={handleOpenNewHours}
              className={cn(PAYROLL_PRIMARY_BUTTON_CLASS, "h-[29px] gap-[9px] bg-[#00aa7c] px-[16px] text-[12px]")}
            >
              <Plus className="size-4 stroke-[2.5]" />
              Enter Hours
            </button>
          )
        }
      />

      <PayrollTableCard
        data={timesheets}
        columns={columns}
        variant="striped"
        headClassName="tracking-[0.05em]"
        rowHeightClassName="h-[54px]"
      />

      <EnterHoursModal open={isEnterHoursOpen} onOpenChange={setIsEnterHoursOpen} initialEmployee={selectedStaff} />
    </div>
  );
};

export default TimesheetsView;
