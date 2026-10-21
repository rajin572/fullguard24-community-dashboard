import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { X, CheckCircle2 } from "lucide-react";
import ReuseableModal from "@/Components/ui/CustomUi/ReuseableModal";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import {
  FormInput,
  FormSelect,
  FormDatePicker,
  FormCheckbox,
} from "@/Components/ui/CustomUi/ReuseForm/Form";
import { SelectItem } from "@/Components/ui/select";
import { recordLeaveSchema, RecordLeaveFormValues } from "@/schemas/payrollSchemas";
// import { useCreateLeaveRequestMutation } from "@/redux/features/payroll/payrollApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

interface RecordLeaveModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess?: () => void;
}

const RecordLeaveModal: React.FC<RecordLeaveModalProps> = ({
  open,
  onOpenChange,
  onSuccess,
}) => {
  const form = useForm<RecordLeaveFormValues>({
    resolver: zodResolver(recordLeaveSchema),
    defaultValues: {
      targetEmployee: "Marsha Campbell (PPV1-EMP-001) • Community General Manager",
      leaveType: "Annual Vacation Leave (Holidays w/ Pay Act)",
      totalDays: 3,
      startDate: new Date("2026-10-10"),
      endDate: new Date("2026-10-12"),
      isPaidLeave: true,
      reason: "",
      supportingDocument: "",
      internalNotes: "",
    },
  });

  // TODO: wire to useCreateLeaveRequestMutation once the endpoint exists.
  /*
  const [createLeave, { isLoading }] = useCreateLeaveRequestMutation();

  const onSubmit = async (values: RecordLeaveFormValues) => {
    const res = await tryCatchWrapper(
      createLeave,
      { body: values as unknown as Record<string, unknown> },
      {
        toastLoadingMessage: "Submitting leave request...",
        toastSuccessMessage: "Leave recorded successfully",
      }
    );
    if (res?.success) {
      form.reset();
      onOpenChange(false);
      onSuccess?.();
    }
  };
  */

  const onSubmit = (_values: RecordLeaveFormValues) => {
    // Design phase local fallback
    form.reset();
    onOpenChange(false);
    onSuccess?.();
  };

  return (
    <ReuseableModal
      open={open}
      onOpenChange={onOpenChange}
      title=""
      className="bg-[#0c1322] border-white/10 text-white max-w-xl sm:max-w-2xl p-6 sm:p-7 rounded-2xl max-h-[92vh]"
      showCloseButton={false}
      headerClassName="hidden"
      bodyClassName="py-0 px-0 overflow-y-auto"
    >
      <div className="flex flex-col gap-5">
        {/* Modal Header */}
        <div className="flex items-start justify-between border-b border-white/10 pb-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[#00c57e] text-[10px] font-bold tracking-wider uppercase mb-1.5">
              HOLIDAYS WITH PAY ACT &amp; LEAVE GOVERNANCE
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight">
              Record / Enter Employee Leave
            </h2>
            <p className="text-xs text-[#9fb3cf] mt-0.5">
              Approved leave automatically integrates into timesheets and Jamaican statutory payroll evaluation.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            className="p-1 rounded-lg text-[#9fb3cf] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="size-5" />
          </button>
        </div>

        {/* Reuseable Form */}
        <ReuseableForm form={form as any} onSubmit={onSubmit} className="space-y-4">
          {/* Target Community Employee */}
          <FormSelect
            control={form.control}
            name="targetEmployee"
            label={<span className="text-xs font-semibold text-white">Target Community Employee *</span>}
            triggerClassName="bg-[#080d19]! border-white/10! text-white! text-xs! h-10! py-2!"
          >
            <SelectItem value="Marsha Campbell (PPV1-EMP-001) • Community General Manager">
              Marsha Campbell (PPV1-EMP-001) • Community General Manager
            </SelectItem>
            <SelectItem value="Dwayne Richards (PPV1-EMP-002) • Head Groundsman">
              Dwayne &quot;Tallman&quot; Richards (PPV1-EMP-002) • Head Groundsman
            </SelectItem>
            <SelectItem value="Paulette Tomlinson (PPV1-EMP-003) • Senior Admin">
              Paulette Tomlinson (PPV1-EMP-003) • Senior Admin
            </SelectItem>
            <SelectItem value="Leroy Sterling (PPV1-EMP-004) • Facilities Technician">
              Leroy Sterling (PPV1-EMP-004) • Facilities Technician
            </SelectItem>
            <SelectItem value="Shanique Edwards (PPV1-EMP-005) • Clubhouse Custodian">
              Shanique Edwards (PPV1-EMP-005) • Clubhouse Custodian
            </SelectItem>
          </FormSelect>

          {/* Employee Balance Card (3 metrics) */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-[#080d19] p-3.5 rounded-xl border border-white/5">
            <div>
              <span className="text-[10px] text-[#9fb3cf] uppercase tracking-wider block">Vacation Available</span>
              <div className="flex items-baseline gap-1.5 mt-0.5">
                <span className="text-base font-bold text-emerald-400 font-mono">10 Days</span>
                <span className="text-[11px] text-[#9fb3cf]/70">Total: 14d</span>
              </div>
            </div>
            <div>
              <span className="text-[10px] text-[#9fb3cf] uppercase tracking-wider block">Sick Leave Available</span>
              <div className="flex items-baseline gap-1.5 mt-0.5">
                <span className="text-base font-bold text-cyan-400 font-mono">9 Days</span>
                <span className="text-[11px] text-[#9fb3cf]/70">Total: 10d</span>
              </div>
            </div>
            <div>
              <span className="text-[10px] text-[#9fb3cf] uppercase tracking-wider block">Maternity Status</span>
              <div className="mt-0.5">
                <span className="text-xs font-semibold text-white">Eligible (8 wks)</span>
              </div>
            </div>
          </div>

          {/* 2-Column: Leave Type & Total Days */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            <div className="sm:col-span-2">
              <FormSelect
                control={form.control}
                name="leaveType"
                label={<span className="text-xs font-semibold text-white">Leave Type *</span>}
                triggerClassName="bg-[#080d19]! border-white/10! text-white! text-xs! h-10! py-2!"
              >
                <SelectItem value="Annual Vacation Leave (Holidays w/ Pay Act)">
                  Annual Vacation Leave (Holidays w/ Pay Act)
                </SelectItem>
                <SelectItem value="Sick Leave (Holidays w/ Pay Act)">
                  Sick Leave (Holidays w/ Pay Act)
                </SelectItem>
                <SelectItem value="Compassionate Leave">
                  Compassionate Leave
                </SelectItem>
                <SelectItem value="Maternity Leave">
                  Maternity Leave
                </SelectItem>
                <SelectItem value="Unpaid Leave">
                  Unpaid Leave
                </SelectItem>
              </FormSelect>
            </div>

            <div>
              <FormInput
                control={form.control}
                name="totalDays"
                type="number"
                label={<span className="text-xs font-semibold text-white">Total Days</span>}
                inputClassName="bg-[#080d19]! border-white/10! text-white! text-xs! h-10! py-2!"
              />
            </div>
          </div>

          {/* 2-Column: Start Date & End Date */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <FormDatePicker
              control={form.control}
              name="startDate"
              label={<span className="text-xs font-semibold text-white">Start Date</span>}
              triggerClassName="bg-[#080d19]! border-white/10! text-white! text-xs! h-10! py-2!"
            />
            <FormDatePicker
              control={form.control}
              name="endDate"
              label={<span className="text-xs font-semibold text-white">End Date</span>}
              triggerClassName="bg-[#080d19]! border-white/10! text-white! text-xs! h-10! py-2!"
            />
          </div>

          {/* Checkbox: 100% Paid Leave */}
          <div className="p-3 rounded-xl bg-[#080d19] border border-white/5">
            <FormCheckbox
              control={form.control}
              name="isPaidLeave"
              label={
                <span className="text-xs text-slate-200">
                  <strong className="text-white">100% Paid Leave</strong> (Protected statutory pay; zero salary deduction)
                </span>
              }
            />
          </div>

          {/* Reason for Leave */}
          <FormInput
            control={form.control}
            name="reason"
            label={<span className="text-xs font-semibold text-white">Reason for Leave *</span>}
            placeholder="e.g. Scheduled annual rest following facility maintenance prep"
            inputClassName="bg-[#080d19]! border-white/10! text-white! placeholder:text-[#9fb3cf]/40! text-xs! h-10! py-2!"
          />

          {/* 2-Column: Supporting Document & Internal Notes */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <FormInput
              control={form.control}
              name="supportingDocument"
              label={<span className="text-xs font-semibold text-[#9fb3cf]">Supporting Document</span>}
              placeholder="e.g. Medical_Cert_DrMorrison.pdf"
              inputClassName="bg-[#080d19]! border-white/10! text-white! placeholder:text-[#9fb3cf]/40! text-xs! h-10! py-2!"
            />
            <FormInput
              control={form.control}
              name="internalNotes"
              label={<span className="text-xs font-semibold text-[#9fb3cf]">Internal Notes</span>}
              placeholder="e.g. Handover confirmed to assistant"
              inputClassName="bg-[#080d19]! border-white/10! text-white! placeholder:text-[#9fb3cf]/40! text-xs! h-10! py-2!"
            />
          </div>

          {/* Modal Actions */}
          <div className="flex items-center justify-between pt-3 border-t border-white/10">
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              className="bg-white/5 border border-white/10 hover:bg-white/10 text-white text-xs px-4 py-2.5 rounded-xl transition-colors font-medium cursor-pointer"
            >
              Cancel
            </button>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onOpenChange(false)}
                className="bg-white/5 border border-white/10 hover:bg-white/10 text-slate-200 text-xs px-4 py-2.5 rounded-xl transition-colors font-medium cursor-pointer"
              >
                Save Draft
              </button>
              <button
                type="submit"
                className="bg-[#00c57e] hover:bg-[#059669] text-white text-xs px-5 py-2.5 rounded-xl transition-all font-semibold flex items-center gap-1.5 cursor-pointer shadow-md shadow-emerald-950/40"
              >
                <CheckCircle2 className="size-3.5 stroke-[2.5]" />
                <span>Submit Leave</span>
              </button>
            </div>
          </div>
        </ReuseableForm>
      </div>
    </ReuseableModal>
  );
};

export default RecordLeaveModal;
