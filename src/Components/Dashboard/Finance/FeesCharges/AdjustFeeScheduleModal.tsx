import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import ReuseableModal from "@/Components/ui/CustomUi/ReuseableModal";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import { FormInput } from "@/Components/ui/CustomUi/ReuseForm/Form";
import { Button } from "@/Components/ui/button";
import { IFeeSchedule } from "@/types";
// import { useUpdateFeeScheduleMutation } from "@/redux/features/finance/financeApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

const feeScheduleSchema = z.object({
  standardResidentialMonthlyFee: z.string().min(1, "Monthly dues amount is required"),
  latePaymentAdminFee: z.string().min(1, "Late payment surcharge is required"),
});

type FormValues = z.infer<typeof feeScheduleSchema>;

interface AdjustFeeScheduleModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  feeSchedule: IFeeSchedule;
  onSuccess?: () => void;
}

const AdjustFeeScheduleModal: React.FC<AdjustFeeScheduleModalProps> = ({
  open,
  onOpenChange,
  feeSchedule,
  onSuccess,
}) => {
  const form = useForm<FormValues>({
    resolver: zodResolver(feeScheduleSchema),
    defaultValues: {
      standardResidentialMonthlyFee: String(
        feeSchedule.standardResidentialMonthlyFee || 6000
      ),
      latePaymentAdminFee: String(feeSchedule.latePaymentAdminFee || 1500),
    },
  });

  React.useEffect(() => {
    form.reset({
      standardResidentialMonthlyFee: String(
        feeSchedule.standardResidentialMonthlyFee || 6000
      ),
      latePaymentAdminFee: String(feeSchedule.latePaymentAdminFee || 1500),
    });
  }, [feeSchedule, form]);

  // Real API integration stub (commented out per AGENTS.md §2.8)
  /*
  const [updateFeeScheduleMutation] = useUpdateFeeScheduleMutation();
  const handleRealSubmit = async (values: FormValues) => {
    const res = await tryCatchWrapper(
      updateFeeScheduleMutation,
      {
        body: {
          standardResidentialMonthlyFee: Number(values.standardResidentialMonthlyFee),
          latePaymentAdminFee: Number(values.latePaymentAdminFee),
        },
      },
      {
        toastLoadingMessage: "Updating statutory fee schedule...",
        toastSuccessMessage: "Fee schedule bylaws updated successfully",
      }
    );
    if (res?.success) {
      form.reset();
      onOpenChange(false);
      onSuccess?.();
    }
  };
  */

  const onSubmit = (_values: FormValues) => {
    // Design-only phase fallback
    onOpenChange(false);
    onSuccess?.();
  };

  return (
    <ReuseableModal
      open={open}
      onOpenChange={onOpenChange}
      title="Adjust Community Community Assessment Schedule"
      headerClassName="hidden"
      className="bg-[#11192e] border border-white/10 text-white rounded-2xl max-w-lg p-0 overflow-hidden shadow-2xl"
    >
      <div className="p-6">
        {/* Modal Header */}
        <div className="flex items-center justify-between pb-4 border-b border-white/10">
          <h2 className="text-base font-semibold text-white tracking-tight">
            Adjust Community Community Assessment Schedule
          </h2>
        </div>

        {/* Modal Form */}
        <ReuseableForm
          form={form}
          onSubmit={onSubmit}
          className="mt-5 space-y-4"
        >
          {/* Standard Residential Monthly Dues (JMD) */}
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">
              Standard Residential Monthly Dues (JMD)
            </label>
            <FormInput
              control={form.control}
              name="standardResidentialMonthlyFee"
              label=""
              placeholder="6000"
              inputClassName="bg-[#0b1324]! border-white/10! text-white! text-xs! h-10! placeholder:text-slate-500!"
            />
          </div>

          {/* Late Payment Administration Surcharge (JMD) */}
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">
              Late Payment Administration Surcharge (JMD)
            </label>
            <FormInput
              control={form.control}
              name="latePaymentAdminFee"
              label=""
              placeholder="1500"
              inputClassName="bg-[#0b1324]! border-white/10! text-white! text-xs! h-10! placeholder:text-slate-500!"
            />
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/10">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="bg-[#1e293b] border-white/10 text-slate-300 hover:bg-slate-700 hover:text-white text-xs h-9 px-4 rounded-xl cursor-pointer"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="bg-orange-500 hover:bg-orange-600 text-white font-medium text-xs h-9 px-5 rounded-xl cursor-pointer shadow-sm transition-all"
            >
              Save Fee Changes
            </Button>
          </div>
        </ReuseableForm>
      </div>
    </ReuseableModal>
  );
};

export default AdjustFeeScheduleModal;
