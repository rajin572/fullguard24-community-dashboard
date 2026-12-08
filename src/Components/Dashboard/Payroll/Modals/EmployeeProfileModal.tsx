import React, { useEffect, useMemo, useState } from "react";
import { Plus, Rows4 } from "lucide-react";
import { Column } from "@/Components/ui/CustomUi/ReuseableTable";
import { IHrDocumentItem, IPayrollEmployee, IPayslipItem, ISalaryAuditTrailItem, ITimesheetRecord } from "@/types";
import { cn } from "@/lib/utils";
import {
  DUMMY_HR_DOCUMENTS,
  DUMMY_LEAVE_BALANCE,
  DUMMY_PAYSLIPS,
  DUMMY_SALARY_AUDIT_TRAIL,
  DUMMY_TIMESHEETS,
  ILeaveGovernanceRecord,
} from "../payrollDummyData";
import PayrollModal from "../shared/PayrollModal";
import PayrollPillTabs from "../shared/PayrollPillTabs";
import PayrollTableCard from "../shared/PayrollTableCard";
import PayrollTag, { statusTagVariant } from "../shared/PayrollTag";
import { getInitials } from "../shared/PayrollAvatar";
import { PAYROLL_DARK_BUTTON_CLASS, PAYROLL_PRIMARY_BUTTON_CLASS } from "../shared/payrollStyles";
import UploadDocumentModal from "./UploadDocumentModal";
import { useCanManage } from "@/hooks/usePermissions";
// import { useGetEmployeeDetailsQuery } from "@/redux/features/payroll/payrollApi";

type ProfileTab = "overview" | "employment" | "compensation" | "timesheets" | "leave" | "payslips" | "documents";

const money = (value?: number) => `$${(value ?? 0).toLocaleString("en-US")}`;

/** Bordered dark card that holds each block of the profile. */
const ProfileSection: React.FC<{
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
  headerClassName?: string;
  children: React.ReactNode;
}> = ({ title, subtitle, action, className, headerClassName, children }) => (
  <section className={cn("rounded-[12px] border border-[#213047] bg-[#050a1c]", className)}>
    {title && (
      <div className={cn("flex items-start justify-between gap-3 px-[16px] pt-[17px]", headerClassName)}>
        <div>
          <h3 className="text-[12px] font-semibold leading-[15px] text-[#f8fbff]">{title}</h3>
          {subtitle && <p className="mt-[3px] text-[10px] leading-[12px] text-[#7f91ab]">{subtitle}</p>}
        </div>
        {action}
      </div>
    )}
    {children}
  </section>
);

/** "Label:    Value" line in the Overview cards. */
const DetailRow: React.FC<{ label: string; value: React.ReactNode; valueClassName?: string }> = ({
  label,
  value,
  valueClassName,
}) => (
  <div className="flex items-baseline justify-between gap-4">
    <span className="shrink-0 text-[9.6px] leading-[12px] text-[#7f91ab]">{label}</span>
    <span className={cn("text-right text-[10px] font-semibold leading-[12px] text-white", valueClassName)}>{value}</span>
  </div>
);

/** Small labelled figure: "Position Title / Community General Manager". */
const InfoTile: React.FC<{ label: string; value: React.ReactNode; valueClassName?: string; className?: string }> = ({
  label,
  value,
  valueClassName,
  className,
}) => (
  <div className={cn("rounded-[8px] border border-[#1d2b41] bg-[#121b2e] px-[12px] pt-[11px] pb-[16px]", className)}>
    <p className="text-[9.8px] leading-[12px] text-[#7688a3]">{label}</p>
    <p className={cn("mt-[6px] text-[12px] font-semibold leading-[15px] text-[#f8fbff]", valueClassName)}>{value}</p>
  </div>
);

/** Shared look for the tables inside the profile cards. */
const PROFILE_TABLE_PROPS = {
  className: "rounded-[12px] border-[#213047] bg-[#050a1c]",
  titleBarClassName: "min-h-[48px] border-[#1d2b41] px-[14px]",
  titleClassName: "text-[12px] font-semibold",
  headRowClassName: "h-[45px] border-[#202f46] bg-[#111a2d] hover:bg-[#111a2d]",
  headClassName: "px-[14px] text-[10px] font-bold leading-[12px] text-[#8498b4]",
  rowHeightClassName: "h-[44px] px-[14px]",
  rowClassName: "border-[#1d2b41] hover:bg-white/[0.02]",
} as const;

interface EmployeeProfileModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  employee: IPayrollEmployee | null;
  onViewPayslip: (payslip: IPayslipItem) => void;
  onEditEmployee: (employee: IPayrollEmployee) => void;
}

const EmployeeProfileModal: React.FC<EmployeeProfileModalProps> = ({
  open,
  onOpenChange,
  employee,
  onViewPayslip,
  onEditEmployee,
}) => {
  const canManage = useCanManage();
  const [activeTab, setActiveTab] = useState<ProfileTab>("overview");
  const [isUploadOpen, setIsUploadOpen] = useState(false);

  useEffect(() => {
    if (open) setActiveTab("overview");
  }, [open, employee?._id]);

  // TODO: load the full record (and its timesheets, leave, payslips, documents) once the endpoint is live.
  /*
  const { data: employeeDetailsData } = useGetEmployeeDetailsQuery(employee?._id ?? "", {
    skip: !open || !employee?._id,
    refetchOnMountOrArgChange: true,
  });
  const details = employeeDetailsData?.data;
  const profile = details?.employee ?? employee;
  const timesheets = details?.timesheets ?? [];
  const leaveActivity = details?.leaveRequests ?? [];
  const leaveBalance = details?.leaveBalance;
  const payslips = details?.payslips ?? [];
  const documents = details?.documents ?? [];
  const salaryHistory = details?.salaryHistory ?? [];
  */
  const profile = employee;
  const employeeId = profile?.employeeId;
  const timesheets = useMemo(() => DUMMY_TIMESHEETS.filter((row) => row.employeeId === employeeId), [employeeId]);
  const payslips = useMemo(() => DUMMY_PAYSLIPS.filter((row) => row.employeeId === employeeId), [employeeId]);
  const documents = useMemo(() => DUMMY_HR_DOCUMENTS.filter((row) => row.employeeId === employeeId), [employeeId]);
  const salaryHistory = DUMMY_SALARY_AUDIT_TRAIL;
  const leaveActivity: ILeaveGovernanceRecord[] = [];
  const leaveBalance = DUMMY_LEAVE_BALANCE;

  if (!profile) return null;

  const fullName = profile.name || `${profile.firstName ?? ""} ${profile.lastName ?? ""}`.trim() || "Community Employee";
  const position = profile.position || profile.jobTitle || "Staff";
  const monthlyRate = profile.basePayRate ?? profile.payRate ?? 0;
  const isHourly = profile.payType === "Hourly";
  const employmentType = profile.employmentType
    ? profile.employmentType.charAt(0) + profile.employmentType.slice(1).toLowerCase()
    : "—";

  const tabs: { id: ProfileTab; label: string }[] = [
    { id: "overview", label: "Overview" },
    { id: "employment", label: "Employment" },
    { id: "compensation", label: "Compensation & Salary History" },
    { id: "timesheets", label: `Timesheets (${timesheets.length})` },
    { id: "leave", label: `Leave (${leaveActivity.length})` },
    // The design shows the payslip count only while the tab is open.
    { id: "payslips", label: activeTab === "payslips" ? `Payslips (${payslips.length})` : "Payslips" },
    { id: "documents", label: `Documents (${documents.length})` },
  ];

  const salaryColumns: Column<ISalaryAuditTrailItem>[] = [
    {
      header: "Effective Date",
      accessorKey: "effectiveDate",
      width: 113,
      render: (value) => <span className="text-[8px] font-semibold text-[#f8fbff]">{value}</span>,
    },
    {
      header: "Previous Rate",
      accessorKey: "previousRate",
      width: 113,
      render: (value) => <span className="text-[8px] text-[#ff7582]">{String(value)}</span>,
    },
    {
      header: "New Committed Rate",
      accessorKey: "newCommittedRate",
      width: 150,
      render: (_, row) => <span className="text-[8px] text-[#00dda5]">{row.newCommittedRate ?? String(row.newRate ?? "—")}</span>,
    },
    {
      header: "Authorized By",
      accessorKey: "authorizedBy",
      width: 164,
      cellClassName: "whitespace-normal!",
      render: (_, row) => (
        <span className="block max-w-[80px] text-[8px] leading-[12px] text-[#e9ecf1]">{row.authorizedBy ?? row.approvedBy}</span>
      ),
    },
    {
      header: "Legal / Board Justification",
      accessorKey: "justification",
      cellClassName: "whitespace-normal!",
      render: (_, row) => (
        <span className="block max-w-[270px] text-[8px] leading-[12px] text-[#e9ecf1]">{row.justification ?? row.reason}</span>
      ),
    },
  ];

  const timesheetColumns: Column<ITimesheetRecord>[] = [
    {
      header: "Pay Period",
      accessorKey: "payPeriod",
      width: 215,
      render: (value) => <span className="text-[8.5px] font-semibold text-[#f8fbff]">{value}</span>,
    },
    {
      header: "Regular",
      accessorKey: "regularHours",
      width: 99,
      render: (value) => <span className="text-[8.5px] text-[#e9ecf1]">{`${value}h`}</span>,
    },
    {
      header: "Overtime (1.5X)",
      accessorKey: "overtime15x",
      width: 139,
      render: (value) => <span className="text-[8.5px] text-[#02c492]">{`${value ?? 0}h`}</span>,
    },
    {
      header: "Holiday / Rest (2.0X)",
      accessorKey: "holidayRest20x",
      width: 174,
      render: (value) => <span className="text-[8.5px] text-[#d29908]">{`${value ?? 0}h`}</span>,
    },
    {
      header: "Total",
      accessorKey: "totalHours",
      width: 86,
      render: (value) => <span className="text-[8.5px] font-semibold text-[#f8fbff]">{`${value}h`}</span>,
    },
    {
      header: "Status",
      accessorKey: "status",
      render: (value) => (
        <PayrollTag variant={statusTagVariant(value)} className="h-[20px] rounded-[3px] px-[7px] text-[7.4px]">
          {String(value).toUpperCase()}
        </PayrollTag>
      ),
    },
  ];

  const payslipColumns: Column<IPayslipItem>[] = [
    {
      header: "Period",
      accessorKey: "periodLabel",
      width: 260,
      render: (_, row) => <span className="text-[8.5px] font-semibold text-[#f8fbff]">{row.periodLabel ?? row.payPeriod}</span>,
    },
    {
      header: "Gross Earnings",
      accessorKey: "grossEarnings",
      width: 111,
      render: (value) => <span className="text-[8.5px] font-semibold text-[#f8fbff]">{money(value)}</span>,
    },
    {
      header: <>Employee<br />Deductions</>,
      accessorKey: "employeeDeductions",
      width: 131,
      render: (value) => <span className="text-[8.5px] text-[#ff5774]">-{money(value)}</span>,
    },
    {
      header: "Net Disbursed",
      accessorKey: "netDisbursed",
      width: 104,
      render: (value) => <span className="text-[8.5px] text-[#00dda5]">{money(value)}</span>,
    },
    {
      header: "Employer Burden",
      accessorKey: "employerBurden",
      width: 119,
      render: (value) => <span className="text-[8.5px] text-[#00cceb]">{money(value)}</span>,
    },
    {
      header: "Action",
      accessorKey: "_id",
      render: (_, row) => (
        <button
          type="button"
          onClick={() => onViewPayslip(row)}
          className="inline-flex h-[39px] w-[86px] cursor-pointer flex-col items-center justify-center rounded-[8px] border border-[#0b6a86] bg-[#073f51] text-[8.5px] font-semibold leading-[13px] text-[#43d6ed] transition-colors hover:bg-[#0a4a5f]"
        >
          <span>View</span>
          <span>Payslip</span>
        </button>
      ),
    },
  ];

  const customHeader = (
    <div className="flex items-start gap-[15px] border-b border-[#202e45] pt-[26px] pb-[11px] pr-[38px]">
      <span className="flex size-[56px] shrink-0 items-center justify-center rounded-[12px] bg-[#05b795] text-[16px] font-bold text-white">
        {profile.avatarInitials || getInitials(fullName)}
      </span>
      <div className="min-w-0 flex-1 pt-[7px]">
        <div className="flex flex-wrap items-center gap-[10px]">
          <h2 className="text-[22px] font-bold leading-[26px] text-[#f8fbff]">{fullName}</h2>
          <PayrollTag variant={statusTagVariant(profile.status)} className="h-[21px] rounded-[3px] border-[#0a5a4f] bg-[#073b33] px-[5px] text-[10px] font-medium">
            {profile.status?.toUpperCase()}
          </PayrollTag>
        </div>
        <p className="mt-[3px] text-[12px] leading-[15px]">
          <span className="text-[#00c7ef]">{profile.employeeId}</span>
          <span className="text-[#d9e2ee]"> • {position} • </span>
          <span className="text-[#8296b2]">{profile.department}</span>
        </p>
      </div>
      {canManage && (
        <button
          type="button"
          onClick={() => onEditEmployee(profile)}
          className="mt-[10px] inline-flex h-[29px] shrink-0 cursor-pointer items-center rounded-[8px] border border-[#2a3b52] bg-[#1d2b3f] px-[15px] text-[12px] font-semibold text-white transition-colors hover:bg-[#24354d]"
        >
          Edit Profile
        </button>
      )}
    </div>
  );

  return (
    <>
      <PayrollModal
        open={open}
        onOpenChange={onOpenChange}
        title={`${fullName} profile`}
        customHeader={customHeader}
        maxWidth="sm:max-w-[897px]"
        bodyClassName="pb-[25px]"
        closeButtonClassName="top-[47px] right-[30px]"
      >
        <PayrollPillTabs
          tabs={tabs}
          active={activeTab}
          onChange={setActiveTab}
          className="gap-[4px] border-b border-[#202e45] py-[13px]"
          tabClassName="h-[30px] px-[12px]"
        />

        <div className="pt-[21px]">
          {activeTab === "overview" && (
            <div className="grid gap-[17px] md:grid-cols-2">
              <ProfileSection className="px-[17px] pt-[17px] pb-[17px]">
                <h3 className="text-[10px] font-bold uppercase leading-[12px] tracking-[0.04em] text-[#93a6c0]">
                  Personal &amp; Contact Details
                </h3>
                <div className="mt-[16px] space-y-[10.5px]">
                  <DetailRow label="Date of Birth:" value={profile.dateOfBirth ?? "—"} />
                  <DetailRow label="Gender:" value={profile.gender ?? "—"} />
                  <DetailRow label="Phone:" value={profile.phone || "—"} />
                  <DetailRow label="Email:" value={profile.email || "—"} valueClassName="text-[#00c8ee]" />
                  <DetailRow label="Address:" value={profile.residentialAddress ?? "—"} />
                </div>
              </ProfileSection>
              <ProfileSection className="px-[17px] pt-[17px] pb-[17px]">
                <h3 className="text-[10px] font-bold uppercase leading-[12px] tracking-[0.04em] text-[#93a6c0]">
                  Banking &amp; Statutory Credentials
                </h3>
                <div className="mt-[16px] space-y-[10.5px]">
                  <DetailRow label="Bank:" value={profile.bankName ?? profile.bankDetails?.bankName ?? "—"} />
                  <DetailRow label="Account No:" value={profile.accountNumberMasked ?? "—"} />
                  <DetailRow label="Disbursement:" value={profile.paymentMethod ?? "—"} valueClassName="text-[#00e4aa]" />
                  <DetailRow label="TRN Number:" value={profile.trnNumber ?? profile.trn ?? "—"} />
                  <DetailRow label="NIS Number:" value={profile.nisNumber ?? profile.nis ?? "—"} />
                </div>
              </ProfileSection>
            </div>
          )}

          {activeTab === "employment" && (
            <ProfileSection title="Employment Terms & Hierarchy" className="pb-[17px]">
              <div className="mt-[19px] grid gap-[12px] px-[16px] sm:grid-cols-3">
                <InfoTile label="Position Title" value={position} />
                <InfoTile label="Department" value={profile.department} valueClassName="text-[#00c8ee]" />
                <InfoTile label="Contract Type" value={(profile.contractType ?? "—").split(" ")[0]} />
                <InfoTile label="Hire Date" value={profile.hireDate ?? "—"} />
                <InfoTile label="Direct Supervisor" value={profile.supervisor ?? "—"} />
                <InfoTile label="Employment Type" value={employmentType} valueClassName="text-[#00dda5]" />
              </div>
            </ProfileSection>
          )}

          {activeTab === "compensation" && (
            <div className="space-y-[17px]">
              <ProfileSection
                title="Active Compensation Package"
                subtitle="Configured Jamaican payroll compensation schedule."
                className="pb-[15px]"
                headerClassName="min-h-[60px] border-b border-[#1d2b41] px-[14px] pt-[15px] pb-[10px]"
                action={
                  canManage && (
                    <button
                      type="button"
                      onClick={() => onEditEmployee(profile)}
                      className={cn(PAYROLL_PRIMARY_BUTTON_CLASS, "h-[28px] rounded-[8px] px-[13px] text-[8.2px]")}
                    >
                      Adjust Salary / Rate
                    </button>
                  )
                }
              >
                <div className="mt-[14px] grid gap-[11px] px-[14px] sm:grid-cols-4">
                  <InfoTile
                    label="Base Compensation"
                    value={`${money(monthlyRate)} JMD/${isHourly ? "hr" : "mo"}`}
                    className="pt-[9px] pb-[10px] [&>p+p]:mt-[5px]"
                  />
                  <InfoTile
                    label="Frequency"
                    value={profile.payFrequency ?? profile.payType ?? "Monthly"}
                    valueClassName="text-[#00c8ee]"
                    className="pt-[9px] pb-[10px] [&>p+p]:mt-[5px]"
                  />
                  <InfoTile label="Allowances" value={`${money(profile.allowances)} JMD`} className="pt-[9px] pb-[10px] [&>p+p]:mt-[5px]" />
                  <InfoTile
                    label="Overtime Status"
                    value={profile.overtimeEligible ? "Eligible (1.5x / 2.0x)" : "Exempt / Not Eligible"}
                    className="pt-[9px] pb-[10px] [&>p+p]:mt-[5px]"
                  />
                </div>
              </ProfileSection>

              <PayrollTableCard
                data={salaryHistory}
                columns={salaryColumns}
                title="Historical Salary Audit Trail"
                subtitle="Historical records are permanently retained and never overwritten"
                {...PROFILE_TABLE_PROPS}
                titleBarClassName="min-h-[59px] border-[#1d2b41] px-[14px]"
                rowHeightClassName="h-[53px] px-[14px]"
              />
            </div>
          )}

          {activeTab === "timesheets" && (
            <PayrollTableCard
              data={timesheets}
              columns={timesheetColumns}
              title="Employee Recorded Timesheets"
              headerRight={<span className="text-[7.5px] text-[#8498b4]">{timesheets.length} records</span>}
              {...PROFILE_TABLE_PROPS}
              headRowClassName="h-[39px] border-[#202f46] bg-[#111a2d] hover:bg-[#111a2d]"
              rowHeightClassName="h-[42px] px-[14px]"
            />
          )}

          {activeTab === "leave" && (
            <div className="space-y-[17px]">
              <div className="grid gap-[14px] sm:grid-cols-3">
                <ProfileSection className="min-h-[95px] px-[17px] pt-[16px] pb-[14px]">
                  <p className="text-[12px] font-semibold uppercase leading-[15px] text-[#d9e2ee]">Annual Vacation Leave</p>
                  <p className="mt-[5px] text-[18px] font-bold leading-[22px] text-[#00dda5]">
                    {leaveBalance.annualVacationDaysLeft} Days Left
                  </p>
                  <p className="mt-[6px] text-[9.8px] leading-[12px] text-[#c4cfdd]">
                    Used: {leaveBalance.annualVacationDaysUsed} of {leaveBalance.annualVacationDaysTotal} Days
                  </p>
                </ProfileSection>
                <ProfileSection className="min-h-[95px] px-[17px] pt-[16px] pb-[14px]">
                  <p className="text-[12px] font-semibold uppercase leading-[15px] text-[#d9e2ee]">Certified Sick Leave</p>
                  <p className="mt-[5px] text-[18px] font-bold leading-[22px] text-[#00dda5]">
                    {leaveBalance.certifiedSickDaysLeft} Days Left
                  </p>
                  <p className="mt-[6px] text-[9.8px] leading-[12px] text-[#c4cfdd]">
                    Used: {leaveBalance.certifiedSickDaysUsed} of {leaveBalance.certifiedSickDaysTotal} Days
                  </p>
                </ProfileSection>
                <ProfileSection className="min-h-[95px] px-[17px] pt-[16px] pb-[14px]">
                  <p className="text-[12px] font-semibold uppercase leading-[15px] text-[#d9e2ee]">Maternity Leave</p>
                  <p className="mt-[5px] text-[18px] font-bold leading-[22px] text-[#f8fbff]">Eligible (Maternity Act)</p>
                  <p className="mt-[6px] text-[9.8px] leading-[12px] text-[#c4cfdd]">
                    {leaveBalance.maternityDetails ?? "8 weeks paid statutory"}
                  </p>
                </ProfileSection>
              </div>

              <ProfileSection>
                <div className="flex min-h-[48px] items-center border-b border-[#1d2b41] px-[16px]">
                  <h3 className="text-[12px] font-semibold leading-[15px] text-[#f8fbff]">Leave Requests &amp; Activity</h3>
                </div>
                {leaveActivity.length === 0 ? (
                  <p className="py-[29px] text-center text-[10px] leading-[12px] text-[#93a6c0]">No leave taken yet.</p>
                ) : (
                  <ul className="divide-y divide-[#1d2b41]">
                    {leaveActivity.map((leave) => (
                      <li key={leave._id} className="flex items-center justify-between gap-3 px-[16px] py-[12px]">
                        <div>
                          <p className="text-[9.4px] font-semibold text-white">{leave.leaveType}</p>
                          <p className="mt-[3px] text-[8px] text-[#93a6c0]">
                            {leave.startDate} – {leave.endDate} • {leave.days} Days
                          </p>
                        </div>
                        <PayrollTag variant={statusTagVariant(leave.status)}>{leave.status}</PayrollTag>
                      </li>
                    ))}
                  </ul>
                )}
              </ProfileSection>
            </div>
          )}

          {activeTab === "payslips" && (
            <PayrollTableCard
              data={payslips}
              columns={payslipColumns}
              title="Processed Payroll & Payslips"
              {...PROFILE_TABLE_PROPS}
              headRowClassName="h-[51px] border-[#202f46] bg-[#111a2d] hover:bg-[#111a2d]"
              headClassName="pr-[4px] pl-[14px] text-[10px] font-bold leading-[11px] text-[#8498b4]"
              rowHeightClassName="h-[66px] px-[16px]"
            />
          )}

          {activeTab === "documents" && (
            <ProfileSection>
              <div className="mx-[16px] flex min-h-[49px] items-center justify-between gap-3 border-b border-[#1d2b41]">
                <h3 className="text-[12px] font-semibold leading-[15px] text-[#f8fbff]">HR &amp; Statutory Records</h3>
                {canManage && (
                  <button
                    type="button"
                    onClick={() => setIsUploadOpen(true)}
                    className={cn(PAYROLL_PRIMARY_BUTTON_CLASS, "h-[27px] gap-[5px] rounded-[7px] px-[12px] text-[11.5px]")}
                  >
                    <Plus className="size-3.5 stroke-[2.5]" />
                    Upload Document
                  </button>
                )}
              </div>
              {documents.length === 0 ? (
                <p className="py-[28px] text-center text-[8.5px] text-[#93a6c0]">No documents uploaded yet.</p>
              ) : (
                <ul className="divide-y divide-[#1d2b41] px-[16px]">
                  {documents.map((doc: IHrDocumentItem) => (
                    <li key={doc._id} className="flex min-h-[69px] items-center gap-[15px]">
                      <Rows4 className="size-[16px] shrink-0 text-[#00c8ee]" />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[12px] font-semibold leading-[15px] text-[#f8fbff]">{doc.title}</p>
                        <p className="mt-[2px] text-[9.9px] leading-[12px] text-[#93a6c0]">
                          {doc.category} • {doc.fileSize} • Uploaded {doc.uploadDate ?? doc.uploadedDate}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => doc.downloadUrl && doc.downloadUrl !== "#" && window.open(doc.downloadUrl, "_blank", "noopener,noreferrer")}
                        className={cn(PAYROLL_DARK_BUTTON_CLASS, "h-[26px] w-[75px] justify-center border-[#2b3b54] px-0 text-[9.6px] font-semibold")}
                      >
                        Download
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </ProfileSection>
          )}
        </div>
      </PayrollModal>

      <UploadDocumentModal open={isUploadOpen} onOpenChange={setIsUploadOpen} employeeId={profile.employeeId} />
    </>
  );
};

export default EmployeeProfileModal;
