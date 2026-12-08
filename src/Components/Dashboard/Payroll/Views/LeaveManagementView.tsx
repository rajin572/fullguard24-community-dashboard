import React, { useState } from "react";
import { Plus } from "lucide-react";
import { Column } from "@/Components/ui/CustomUi/ReuseableTable";
import { cn } from "@/lib/utils";
import { DUMMY_LEAVE_GOVERNANCE, ILeaveGovernanceRecord } from "../payrollDummyData";
import RecordLeaveModal from "../Modals/RecordLeaveModal";
import PayrollSectionHeader from "../shared/PayrollSectionHeader";
import PayrollTableCard from "../shared/PayrollTableCard";
import PayrollTag, { statusTagVariant } from "../shared/PayrollTag";
import { PAYROLL_DARK_BUTTON_CLASS, PAYROLL_PRIMARY_BUTTON_CLASS } from "../shared/payrollStyles";
import { useCanManage } from "@/hooks/usePermissions";
// import { useGetLeaveListQuery } from "@/redux/features/payroll/payrollApi";

const LeaveManagementView: React.FC = () => {
  const canManage = useCanManage();
  const [isRecordLeaveOpen, setIsRecordLeaveOpen] = useState(false);

  // TODO: replace DUMMY_LEAVE_GOVERNANCE once the leave endpoint is live.
  /*
  const { data: leaveData, isFetching } = useGetLeaveListQuery(
    { page: 1, limit: 10 },
    { refetchOnMountOrArgChange: true }
  );
  const leaveRecords = leaveData?.data?.data ?? [];
  */
  const leaveRecords = DUMMY_LEAVE_GOVERNANCE;

  // Same table look as the Timesheets tab, which the Leave design reuses.
  const columns: Column<ILeaveGovernanceRecord>[] = [
    {
      header: "Employee",
      accessorKey: "employeeName",
      cellClassName: "whitespace-normal!",
      render: (_, row) => (
        <div className="flex flex-col">
          <span className="whitespace-nowrap text-[10px] font-semibold leading-[13px] text-[#f5f7fb]">
            {row.employeeName}
          </span>
          <span className="mt-[2px] max-w-[180px] text-[7px] leading-[9px] text-[#6f7e96]">{row.role}</span>
        </div>
      ),
    },
    {
      header: "Leave Type",
      accessorKey: "leaveType",
      width: 190,
      cellClassName: "whitespace-normal!",
      render: (value) => <span className="block text-[9.6px] leading-[12px] text-[#f5f7fb]">{value}</span>,
    },
    {
      header: <>Start<br />Date</>,
      accessorKey: "startDate",
      width: 86,
      render: (value) => <span className="text-[9.6px] text-[#8c99ad]">{value}</span>,
    },
    {
      header: <>End<br />Date</>,
      accessorKey: "endDate",
      width: 86,
      render: (value) => <span className="text-[9.6px] text-[#8c99ad]">{value}</span>,
    },
    {
      header: "Days",
      accessorKey: "days",
      width: 70,
      render: (value) => <span className="text-[9.6px] font-bold text-white">{`${value} Days`}</span>,
    },
    {
      header: <>Statutory<br />Basis</>,
      accessorKey: "statutoryBasis",
      width: 150,
      cellClassName: "whitespace-normal!",
      render: (value) => <span className="block text-[9.6px] leading-[12px] text-[#03aac7]">{value}</span>,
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
      render: () => (
        <button
          type="button"
          onClick={() => setIsRecordLeaveOpen(true)}
          className={cn(PAYROLL_DARK_BUTTON_CLASS, "text-[9px]")}
        >
          Details
        </button>
      ),
    },
  ];

  return (
    <div className="space-y-[17px]">
      <PayrollSectionHeader
        title="Employee Leave Governance (Holidays with Pay Act)"
        subtitle="Tracks Annual Vacation Leave (1 day per 22 days worked), Certified Sick Leave, and Maternity Leave."
        action={
          canManage && (
            <button
              type="button"
              onClick={() => setIsRecordLeaveOpen(true)}
              className={cn(PAYROLL_PRIMARY_BUTTON_CLASS, "h-[29px] gap-[9px] bg-[#00aa7c] px-[16px] text-[12px]")}
            >
              <Plus className="size-4 stroke-[2.5]" />
              Record Leave
            </button>
          )
        }
      />

      <PayrollTableCard
        data={leaveRecords}
        columns={columns}
        variant="striped"
        headClassName="tracking-[0.05em]"
        rowHeightClassName="h-[54px]"
      />

      <RecordLeaveModal open={isRecordLeaveOpen} onOpenChange={setIsRecordLeaveOpen} />
    </div>
  );
};

export default LeaveManagementView;
