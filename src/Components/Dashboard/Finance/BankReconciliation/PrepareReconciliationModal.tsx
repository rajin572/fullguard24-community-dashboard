import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import ReuseableModal from "@/Components/ui/CustomUi/ReuseableModal";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import { FormInput, FormTextarea } from "@/Components/ui/CustomUi/ReuseForm/Form";
import { Button } from "@/Components/ui/button";
// import { usePrepareBankReconciliationMutation } from "@/redux/features/finance/financeApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

const prepareReconciliationSchema = z.object({
  period: z.string().min(1, "Reconciliation period is required"),
  notes: z.string().min(1, "Audit ledger notes are required"),
});

type FormValues = z.infer<typeof prepareReconciliationSchema>;

interface PrepareReconciliationModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess?: () => void;
}

const PrepareReconciliationModal: React.FC<PrepareReconciliationModalProps> = ({
  open,
  onOpenChange,
  onSuccess,
}) => {
  const form = useForm<FormValues>({
    resolver: zodResolver(prepareReconciliationSchema),
    defaultValues: {
      period: "September 2026",
      notes: "All 154 transactions reconciled against NCB statement. Zero variance.",
    },
  });

  // Real API integration stub (commented out per AGENTS.md §2.8)
  /*
  const [prepareMutation] = usePrepareBankReconciliationMutation();
  const handleRealSubmit = async (values: FormValues) => {
    const res = await tryCatchWrapper(
      prepareMutation,
      {
        body: {
          period: values.period,
          treasurerNotes: values.notes,
        },
      },
      {
        toastLoadingMessage: "Submitting bank reconciliation for review...",
        toastSuccessMessage: "Reconciliation submitted to President",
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
    form.reset();
    onOpenChange(false);
    onSuccess?.();
  };

  return (
    <ReuseableModal
      open={open}
      onOpenChange={onOpenChange}
      title="Prepare Bank Reconciliation (Treasurer)"
      headerClassName="hidden"
      className="bg-[#11192e] border border-white/10 text-white rounded-2xl max-w-lg p-0 overflow-hidden shadow-2xl"
    >
      <div className="p-6">
        {/* Modal Header */}
        <div className="flex items-center justify-between pb-4 border-b border-white/10">
          <h2 className="text-base font-semibold text-white tracking-tight">
            Prepare Bank Reconciliation (Treasurer)
          </h2>
        </div>

        {/* Modal Form */}
        <ReuseableForm
          form={form}
          onSubmit={onSubmit}
          className="mt-5 space-y-4"
        >
          {/* Reconciliation Period */}
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">
              Reconciliation Period
            </label>
            <FormInput
              control={form.control}
              name="period"
              label=""
              placeholder="September 2026"
              inputClassName="bg-[#0b1324]! border-white/10! text-white! text-xs! h-10! placeholder:text-slate-500!"
            />
          </div>

          {/* Audit Ledger Notes for President */}
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">
              Audit Ledger Notes for President
            </label>
            <FormTextarea
              control={form.control}
              name="notes"
              label=""
              placeholder="All 154 transactions reconciled against NCB statement. Zero variance."
              inputClassName="bg-[#0b1324]! border-white/10! text-white! text-xs! placeholder:text-slate-500! min-h-24"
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
              Submit for President Approval
            </Button>
          </div>
        </ReuseableForm>
      </div>
    </ReuseableModal>
  );
};

export default PrepareReconciliationModal;
