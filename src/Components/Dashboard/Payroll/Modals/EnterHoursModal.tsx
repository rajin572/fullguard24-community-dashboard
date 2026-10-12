import React from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { X, CheckCircle2 } from "lucide-react";
import ReuseableModal from "@/Components/ui/CustomUi/ReuseableModal";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import {
  FormInput,
  FormSelect,
} from "@/Components/ui/CustomUi/ReuseForm/Form";
import { SelectItem } from "@/Components/ui/select";
import { enterHoursSchema, EnterHoursFormValues } from "@/schemas/payrollSchemas";
// import { useCreateTimesheetMutation } from "@/redux/features/payroll/payrollApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

interface EnterHoursModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess?: () => void;
  initialEmployee?: string;
}

const EnterHoursModal: React.FC<EnterHoursModalProps> = ({
  open,
  onOpenChange,
  onSuccess,
  initialEmployee,
}) => {
  const form = useForm<EnterHoursFormValues>({
    resolver: zodResolver(enterHoursSchema),
    defaultValues: {
      targetEmployee: initialEmployee || "Marsha Campbell (PPV2-EMP-001) • Community General Manager",
      payPeriod: "October 2026 Monthly",
      regularHours: 160,
      overtimeHours: 0,
      restDayHours: 0,
      holidayHours: 0,
      approvedLeaveHours: 0,
      notes: "",
    },
  });

  const regularHours = useWatch({ control: form.control, name: "regularHours" }) || 0;
  const overtimeHours = useWatch({ control: form.control, name: "overtimeHours" }) || 0;
  const restDayHours = useWatch({ control: form.control, name: "restDayHours" }) || 0;
  const holidayHours = useWatch({ control: form.control, name: "holidayHours" }) || 0;
  const approvedLeaveHours = useWatch({ control: form.control, name: "approvedLeaveHours" }) || 0;

  const totalPeriodHours =
    Number(regularHours) +
    Number(overtimeHours) +
    Number(restDayHours) +
    Number(holidayHours) +
    Number(approvedLeaveHours);

  // TODO: wire to useCreateTimesheetMutation once the endpoint exists.
  /*
  const [createTimesheet, { isLoading }] = useCreateTimesheetMutation();

  const onSubmit = async (values: EnterHoursFormValues) => {
    const res = await tryCatchWrapper(
      createTimesheet,
      { body: values as unknown as Record<string, unknown> },
      {
        toastLoadingMessage: "Saving timesheet record...",
        toastSuccessMessage: "Timesheet saved successfully",
      }
    );
    if (res?.success) {
      form.reset();
      onOpenChange(false);
      onSuccess?.();
    }
  };
  */

  const onSubmit = (_values: EnterHoursFormValues) => {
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
              TIMESHEET &amp; ATTENDANCE LOGGING
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight">
              Enter Employee Hours
            </h2>
            <p className="text-xs text-[#9fb3cf] mt-0.5">
              Hours breakdown feeds into Jamaican minimum wage overtime formulas (1.5x regular, 2.0x holiday).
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
          {/* 2-Column: Community Employee & Pay Period */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <FormSelect
              control={form.control}
              name="targetEmployee"
              label={<span className="text-xs font-semibold text-white">Community Employee *</span>}
              triggerClassName="bg-[#080d19]! border-white/10! text-white! text-xs! h-10! py-2!"
            >
              <SelectItem value="Marsha Campbell (PPV2-EMP-001) • Community General Manager">
                Marsha Campbell (PPV2-EMP-001) • Community General Manager
              </SelectItem>
              <SelectItem value="Dwayne Richards (PPV2-EMP-002) • Head Groundsman">
                Dwayne &quot;Tallman&quot; Richards (PPV2-EMP-002) • Head Groundsman
              </SelectItem>
              <SelectItem value="Paulette Tomlinson (PPV2-EMP-003) • Senior Admin">
                Paulette Tomlinson (PPV2-EMP-003) • Senior Admin
              </SelectItem>
              <SelectItem value="Leroy Sterling (PPV2-EMP-004) • Facilities Technician">
                Leroy Sterling (PPV2-EMP-004) • Facilities Technician
              </SelectItem>
              <SelectItem value="Shanique Edwards (PPV2-EMP-005) • Clubhouse Custodian">
                Shanique Edwards (PPV2-EMP-005) • Clubhouse Custodian
              </SelectItem>
            </FormSelect>

            <FormSelect
              control={form.control}
              name="payPeriod"
              label={<span className="text-xs font-semibold text-white">Pay Period *</span>}
              triggerClassName="bg-[#080d19]! border-white/10! text-white! text-xs! h-10! py-2!"
            >
              <SelectItem value="October 2026 Monthly">October 2026 Monthly</SelectItem>
              <SelectItem value="September 2026 Monthly">September 2026 Monthly</SelectItem>
              <SelectItem value="August 2026 Monthly">August 2026 Monthly</SelectItem>
            </FormSelect>
          </div>

          {/* 4-Boxes Hours Breakdown Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {/* Regular Hours */}
            <div className="bg-[#080d19] border border-white/10 rounded-xl p-3 flex flex-col justify-between">
              <span className="text-[11px] font-semibold text-[#9fb3cf] block">Regular Hours</span>
              <FormInput
                control={form.control}
                name="regularHours"
                type="number"
                inputClassName="bg-transparent! border-white/10! text-white! text-center! font-bold! text-lg! py-1! h-9! mt-1"
              />
              <span className="text-[10px] text-[#9fb3cf]/60 text-center block mt-1">1.0x Base Rate</span>
            </div>

            {/* Overtime (1.5x) */}
            <div className="bg-[#080d19] border border-white/10 rounded-xl p-3 flex flex-col justify-between">
              <span className="text-[11px] font-semibold text-emerald-400 block">Overtime (1.5x)</span>
              <FormInput
                control={form.control}
                name="overtimeHours"
                type="number"
                inputClassName="bg-transparent! border-white/10! text-white! text-center! font-bold! text-lg! py-1! h-9! mt-1"
              />
              <span className="text-[10px] text-[#9fb3cf]/60 text-center block mt-1">Time &amp; a Half</span>
            </div>

            {/* Rest Day (2.0x) */}
            <div className="bg-[#080d19] border border-white/10 rounded-xl p-3 flex flex-col justify-between">
              <span className="text-[11px] font-semibold text-amber-400 block">Rest Day (2.0x)</span>
              <FormInput
                control={form.control}
                name="restDayHours"
                type="number"
                inputClassName="bg-transparent! border-white/10! text-white! text-center! font-bold! text-lg! py-1! h-9! mt-1"
              />
              <span className="text-[10px] text-[#9fb3cf]/60 text-center block mt-1">Double Time</span>
            </div>

            {/* Holiday (2.0x) */}
            <div className="bg-[#080d19] border border-white/10 rounded-xl p-3 flex flex-col justify-between">
              <span className="text-[11px] font-semibold text-purple-400 block">Holiday (2.0x)</span>
              <FormInput
                control={form.control}
                name="holidayHours"
                type="number"
                inputClassName="bg-transparent! border-white/10! text-white! text-center! font-bold! text-lg! py-1! h-9! mt-1"
              />
              <span className="text-[10px] text-[#9fb3cf]/60 text-center block mt-1">Gazetted Holiday</span>
            </div>
          </div>

          {/* Leave Hours and Total Period Hours Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <FormInput
                control={form.control}
                name="approvedLeaveHours"
                type="number"
                label={<span className="text-xs font-semibold text-white">Approved Leave Hours</span>}
                description={<span className="text-[11px] text-[#9fb3cf]/70">From approved annual or sick leave</span>}
                inputClassName="bg-[#080d19]! border-white/10! text-white! text-xs! h-10! py-2!"
              />
            </div>

            <div className="bg-[#080d19] border border-white/10 rounded-xl p-3.5 flex flex-col justify-center">
              <span className="text-[10px] font-semibold text-[#9fb3cf] uppercase tracking-wider block">
                TOTAL PERIOD HOURS
              </span>
              <span className="text-2xl font-extrabold text-white font-mono mt-0.5">
                {totalPeriodHours} Hours
              </span>
            </div>
          </div>

          {/* Timesheet Notes */}
          <FormInput
            control={form.control}
            name="notes"
            label={<span className="text-xs font-semibold text-white">Timesheet Notes</span>}
            placeholder="e.g. Verified against gate logs & supervisor sign-off"
            inputClassName="bg-[#080d19]! border-white/10! text-white! placeholder:text-[#9fb3cf]/40! text-xs! h-10! py-2!"
          />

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
                <span>Submit Timesheet</span>
              </button>
            </div>
          </div>
        </ReuseableForm>
      </div>
    </ReuseableModal>
  );
};

export default EnterHoursModal;
