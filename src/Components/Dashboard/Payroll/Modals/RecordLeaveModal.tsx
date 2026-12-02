import React, { useEffect } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import { FormCheckbox, FormDatePicker, FormInput, FormSelect } from "@/Components/ui/CustomUi/ReuseForm/Form";
import { SelectItem } from "@/Components/ui/select";
import { cn } from "@/lib/utils";
import { recordLeaveSchema, RecordLeaveFormValues } from "@/schemas/payrollSchemas";
import { DUMMY_LEAVE_BALANCE } from "../payrollDummyData";
import PayrollModal from "../shared/PayrollModal";
import PayrollFieldLabel from "../shared/PayrollFieldLabel";
import { PAYROLL_EMPLOYEE_OPTIONS } from "../shared/payrollOptions";
import {
  PAYROLL_CHECKBOX_BOX_CLASS,
  PAYROLL_DATE_CLASS,
  PAYROLL_DATE_PLACEHOLDER_CLASS,
  PAYROLL_FIELD_CLASS,
  PAYROLL_FIELD_TONE_LG,
  PAYROLL_FORM_CLASS,
  PAYROLL_MODAL_CANCEL_CLASS,
  PAYROLL_MODAL_PRIMARY_CLASS,
  PAYROLL_SELECT_CLASS,
} from "../shared/payrollStyles";
// import { useCreateLeaveRequestMutation } from "@/redux/features/payroll/payrollApi";
// import tryCatchWrapper from "@/utils/tryCatchWrapper";

/** Leave categories under the Holidays with Pay Act and the Maternity Leave Act. */
export const LEAVE_TYPES = [
  "Annual Vacation Leave (Holidays w/ Pay Act)",
  "Certified Sick Leave (Holidays w/ Pay Act)",
  "Maternity Leave (Maternity Leave Act)",
  "Compassionate / Bereavement Leave",
  "Unpaid Personal Leave",
] as const;

const FIELD_CLASS = cn(PAYROLL_FIELD_CLASS, PAYROLL_FIELD_TONE_LG, "px-[13px]!");
const SELECT_CLASS = cn(PAYROLL_SELECT_CLASS, PAYROLL_FIELD_TONE_LG, "px-[16px]! [&_svg]:size-[15px]!");
const DATE_CLASS = cn(PAYROLL_DATE_CLASS, PAYROLL_FIELD_TONE_LG, PAYROLL_DATE_PLACEHOLDER_CLASS, "px-[13px]!");
const LABEL_CLASS = "text-[12px] leading-[14px]";

const DAY_MS = 24 * 60 * 60 * 1000;
/** Calendar days from start to end, both included (10-Oct to 12-Oct = 3). */
const inclusiveDays = (start: Date, end: Date) =>
  Math.round((Date.UTC(end.getFullYear(), end.getMonth(), end.getDate()) - Date.UTC(start.getFullYear(), start.getMonth(), start.getDate())) / DAY_MS) + 1;

const defaultValues = (employeeId?: string): RecordLeaveFormValues => ({
  targetEmployee: employeeId ?? PAYROLL_EMPLOYEE_OPTIONS[0]?.value ?? "",
  leaveType: LEAVE_TYPES[0],
  totalDays: "3",
  startDate: new Date(2026, 9, 10),
  endDate: new Date(2026, 9, 12),
  isPaidLeave: true,
  reason: "",
  supportingDocument: "",
  internalNotes: "",
});

type LeaveSubmitStatus = "DRAFT" | "SUBMITTED";

interface RecordLeaveModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Pre-selects the employee, e.g. when opened from a profile. */
  employeeId?: string;
  onSuccess?: () => void;
}

const RecordLeaveModal: React.FC<RecordLeaveModalProps> = ({ open, onOpenChange, employeeId, onSuccess }) => {
  const form = useForm<RecordLeaveFormValues>({
    resolver: zodResolver(recordLeaveSchema),
    defaultValues: defaultValues(employeeId),
  });
  const { control, setValue, getValues } = form;

  useEffect(() => {
    if (open) form.reset(defaultValues(employeeId));
  }, [open, employeeId, form]);

  // Keep Total Days in step with the chosen dates; it can still be edited for part-days off.
  const [startDate, endDate] = useWatch({ control, name: ["startDate", "endDate"] });
  useEffect(() => {
    if (!(startDate instanceof Date) || !(endDate instanceof Date) || endDate < startDate) return;
    const days = String(inclusiveDays(startDate, endDate));
    if (getValues("totalDays") !== days) setValue("totalDays", days, { shouldValidate: true });
  }, [startDate, endDate, getValues, setValue]);

  // TODO: load the selected employee's balances once the leave balance endpoint is live.
  /*
  const selectedEmployee = useWatch({ control, name: "targetEmployee" });
  const { data: balanceData } = useGetLeaveBalanceQuery(selectedEmployee, { skip: !open || !selectedEmployee });
  const leaveBalance = balanceData?.data ?? DUMMY_LEAVE_BALANCE;
  */
  const leaveBalance = DUMMY_LEAVE_BALANCE;

  // TODO: enable once POST /admin/payroll/leave is live.
  /*
  const [createLeaveRequest] = useCreateLeaveRequestMutation();

  const saveLeave = async (values: RecordLeaveFormValues, status: LeaveSubmitStatus) => {
    const res = await tryCatchWrapper(
      createLeaveRequest,
      {
        body: {
          employeeId: values.targetEmployee,
          leaveType: values.leaveType,
          totalDays: Number(values.totalDays),
          startDate: values.startDate.toISOString(),
          endDate: values.endDate.toISOString(),
          isPaidLeave: values.isPaidLeave,
          reason: values.reason,
          supportingDocument: values.supportingDocument || undefined,
          internalNotes: values.internalNotes || undefined,
          status,
        },
      },
      {
        toastLoadingMessage: status === "DRAFT" ? "Saving leave draft..." : "Submitting leave request...",
        toastSuccessMessage: status === "DRAFT" ? "Leave draft saved" : "Leave recorded and sent for approval",
      }
    );
    return Boolean(res?.success);
  };
  */
  const saveLeave = async (values: RecordLeaveFormValues, status: LeaveSubmitStatus) => {
    // Local fallback until the leave endpoint is live.
    console.info("Leave request payload", { ...values, totalDays: Number(values.totalDays), status });
    toast.success(status === "DRAFT" ? "Leave draft saved" : "Leave recorded and sent for approval");
    return true;
  };

  const submitAs = (status: LeaveSubmitStatus) =>
    form.handleSubmit(async (values) => {
      if (!(await saveLeave(values, status))) return;
      onSuccess?.();
      onOpenChange(false);
    });

  const isSubmitting = form.formState.isSubmitting;
  const secondaryButton = "h-[29px] border border-[#2b3b54] bg-[#1a263a] px-[12px] text-[12px] text-[#e9edf5]";

  const footer = (
    <>
      <button type="button" onClick={() => onOpenChange(false)} className={cn(PAYROLL_MODAL_CANCEL_CLASS, secondaryButton, "w-[65px] px-0")}>
        Cancel
      </button>
      <div className="flex gap-[8px]">
        <button
          type="button"
          onClick={submitAs("DRAFT")}
          disabled={isSubmitting}
          className={cn(PAYROLL_MODAL_CANCEL_CLASS, secondaryButton, "w-[86px] px-0")}
        >
          Save Draft
        </button>
        <button
          type="button"
          onClick={submitAs("SUBMITTED")}
          disabled={isSubmitting}
          className={cn(PAYROLL_MODAL_PRIMARY_CLASS, "h-[29px] w-[103px] bg-[#00aa7c] px-0")}
        >
          Submit Leave
        </button>
      </div>
    </>
  );

  return (
    <PayrollModal
      open={open}
      onOpenChange={onOpenChange}
      badge="Holidays with Pay Act & Leave Governance"
      title="Record / Enter Employee Leave"
      subtitle="Approved leave automatically integrates into timesheets and Jamaican statutory payroll evaluation."
      maxWidth="sm:max-w-[576px]"
      headerClassName="pt-[32px] pb-[14px] [&_[data-slot=dialog-description]]:mt-[3px] [&_[data-slot=dialog-description]]:max-w-[495px] [&_[data-slot=dialog-description]]:text-[12px] [&_[data-slot=dialog-description]]:leading-[15px] [&_[data-slot=dialog-description]]:text-[#768399]"
      closeButtonClassName="top-[22px] right-[23px] [&_svg:not([class*='size-'])]:size-[21px]"
      footerClassName="pt-[14px] pb-[27px]"
      footer={footer}
    >
      <ReuseableForm form={form} className={cn(PAYROLL_FORM_CLASS, "space-y-[14px] pt-[18px] pb-[14px]")}>
        <FormSelect
          control={control}
          name="targetEmployee"
          label={<PayrollFieldLabel required className={LABEL_CLASS}>Target Community Employee</PayrollFieldLabel>}
          triggerClassName={SELECT_CLASS}
        >
          {PAYROLL_EMPLOYEE_OPTIONS.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </FormSelect>

        {/* Balances of the selected employee */}
        <div className="grid min-h-[78px] grid-cols-3 rounded-[10px] bg-[#070d21] px-[14px] pt-[16px] pb-[12px]">
          <div>
            <p className="text-[8px] leading-[10px] text-[#556075]">Vacation Available</p>
            <p className="mt-[7px] text-[13px] font-bold leading-[16px] text-[#00dca1]">{leaveBalance.annualVacationDaysLeft} Days</p>
            <p className="mt-[7px] text-[7px] leading-[9px] text-[#4a556b]">Total: {leaveBalance.annualVacationDaysTotal}d</p>
          </div>
          <div>
            <p className="text-[8px] leading-[10px] text-[#556075]">Sick Leave Available</p>
            <p className="mt-[7px] text-[13px] font-bold leading-[16px] text-[#00dca1]">{leaveBalance.certifiedSickDaysLeft} Days</p>
            <p className="mt-[7px] text-[7px] leading-[9px] text-[#4a556b]">Total: {leaveBalance.certifiedSickDaysTotal}d</p>
          </div>
          <div>
            <p className="text-[8px] leading-[10px] text-[#556075]">Maternity Status</p>
            <p className="mt-[7px] text-[13px] font-semibold leading-[16px] text-[#f6f8ff]">{leaveBalance.maternityStatus ?? "—"}</p>
          </div>
        </div>

        <div className="grid items-start gap-[14px] sm:grid-cols-2">
          <FormSelect
            control={control}
            name="leaveType"
            label={<PayrollFieldLabel required className={LABEL_CLASS}>Leave Type</PayrollFieldLabel>}
            triggerClassName={SELECT_CLASS}
          >
            {LEAVE_TYPES.map((type) => (
              <SelectItem key={type} value={type}>
                {type}
              </SelectItem>
            ))}
          </FormSelect>
          <FormInput
            control={control}
            name="totalDays"
            type="number"
            label={<PayrollFieldLabel className={LABEL_CLASS}>Total Days</PayrollFieldLabel>}
            inputClassName={FIELD_CLASS}
          />
        </div>

        <div className="grid items-start gap-[14px] pt-[14px] sm:grid-cols-2">
          <FormDatePicker
            control={control}
            name="startDate"
            label={<PayrollFieldLabel className={LABEL_CLASS}>Start Date</PayrollFieldLabel>}
            placeholder="dd-----yyyy"
            formatString="dd-MMM-yyyy"
            showIcon={false}
            triggerClassName={DATE_CLASS}
          />
          <FormDatePicker
            control={control}
            name="endDate"
            label={<PayrollFieldLabel className={LABEL_CLASS}>End Date</PayrollFieldLabel>}
            placeholder="dd-----yyyy"
            formatString="dd-MMM-yyyy"
            showIcon={false}
            triggerClassName={DATE_CLASS}
          />
        </div>

        <div className={cn(PAYROLL_CHECKBOX_BOX_CLASS, "min-h-[37px] border-[#223147] bg-[#050a1e] [&_[data-slot=checkbox]]:size-[16px]")}>
          <FormCheckbox
            control={control}
            name="isPaidLeave"
            label={
              <span className="text-[8.8px] font-normal leading-[11px] text-[#abb2c0]">
                <span className="font-semibold text-white">100% Paid Leave</span> (Protected statutory pay; zero salary deduction)
              </span>
            }
          />
        </div>

        <FormInput
          control={control}
          name="reason"
          label={<PayrollFieldLabel required className={LABEL_CLASS}>Reason for Leave</PayrollFieldLabel>}
          placeholder="e.g. Scheduled annual rest following facility maintenance prep"
          inputClassName={FIELD_CLASS}
        />

        <div className="grid items-start gap-[14px] sm:grid-cols-2">
          {/* TODO: swap for <FormUpload> once leave attachments are stored with the request. */}
          <FormInput
            control={control}
            name="supportingDocument"
            label={<PayrollFieldLabel className={LABEL_CLASS}>Supporting Document</PayrollFieldLabel>}
            placeholder="e.g. Medical_Cert_DrMorrison.pdf"
            inputClassName={FIELD_CLASS}
          />
          <FormInput
            control={control}
            name="internalNotes"
            label={<PayrollFieldLabel className={LABEL_CLASS}>Internal Notes</PayrollFieldLabel>}
            placeholder="e.g. Handover confirmed to assistant"
            inputClassName={FIELD_CLASS}
          />
        </div>
      </ReuseableForm>
    </PayrollModal>
  );
};

export default RecordLeaveModal;
