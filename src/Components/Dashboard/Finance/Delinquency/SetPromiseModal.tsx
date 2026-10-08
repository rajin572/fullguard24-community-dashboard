import React from "react";
import dayjs from "dayjs";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import ReuseableModal from "@/Components/ui/CustomUi/ReuseableModal";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import {
  FormInput,
  FormDatePicker,
  FormTextarea,
} from "@/Components/ui/CustomUi/ReuseForm/Form";
import { Button } from "@/Components/ui/button";
import { IDelinquencyRecord } from "@/types";
import { setPromiseSchema, SetPromiseFormValues } from "@/schemas/setPromise";
// import { useSetPromiseToPayMutation } from "@/redux/features/finance/financeApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";
// import { parseMoney } from "@/schemas/common";

interface SetPromiseModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  record: IDelinquencyRecord | null;
  onSuccess?: () => void;
}

const SetPromiseModal: React.FC<SetPromiseModalProps> = ({
  open,
  onOpenChange,
  record,
  onSuccess,
}) => {
  const form = useForm<SetPromiseFormValues>({
    resolver: zodResolver(setPromiseSchema),
    defaultValues: {
      agreedDate: record?.promiseDate ? dayjs(record.promiseDate).toDate() : new Date(2026, 9, 15),
      promisedAmountJmd: record
        ? String(record.outstandingAmountJmd)
        : "29000",
      notes:
        record?.promiseNotes ||
        "Resident agreed to settle balance upon return from overseas on Oct 15.",
    },
  });

  // Re-populate when record changes
  React.useEffect(() => {
    if (record) {
      form.reset({
        agreedDate: record.promiseDate ? dayjs(record.promiseDate).toDate() : new Date(2026, 9, 15),
        promisedAmountJmd: String(record.outstandingAmountJmd),
        notes:
          record.promiseNotes ||
          "Resident agreed to settle balance upon return from overseas on Oct 15.",
      });
    }
  }, [record, form]);

  // Real API integration stub (commented out per AGENTS.md §2.8)
  /*
  const [setPromiseMutation] = useSetPromiseToPayMutation();
  const handleRealSubmit = async (values: SetPromiseFormValues) => {
    if (!record) return;
    const res = await tryCatchWrapper(
      setPromiseMutation,
      {
        params: { id: record._id },
        body: {
          agreedDate: values.agreedDate.toISOString(),
          promisedAmountJmd: parseMoney(values.promisedAmountJmd),
          notes: values.notes,
        },
      },
      {
        toastLoadingMessage: "Saving promise-to-pay plan...",
        toastSuccessMessage: "Promise agreement recorded successfully",
      }
    );
    if (res?.success) {
      form.reset();
      onOpenChange(false);
      onSuccess?.();
    }
  };
  */

  const onSubmit = (_values: SetPromiseFormValues) => {
    // Design-only phase fallback
    form.reset();
    onOpenChange(false);
    onSuccess?.();
  };

  if (!record) return null;

  return (
    <ReuseableModal
      open={open}
      onOpenChange={onOpenChange}
      title={`Set Promise-to-Pay: ${record.lotNumber}`}
      headerClassName="hidden"
      className="bg-[#11192e] border border-white/10 text-white rounded-2xl max-w-lg p-0 overflow-hidden shadow-2xl"
    >
      <div className="p-6">
        {/* Modal Header */}
        <div className="pb-4 border-b border-white/10">
          <h2 className="text-base font-semibold text-white tracking-tight">
            Set Promise-to-Pay: {record.lotNumber}
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Resident: <span className="text-white font-medium">{record.homeownerName}</span> (Total Overdue: ${record.outstandingAmountJmd.toLocaleString()} JMD)
          </p>
        </div>

        {/* Modal Form */}
        <ReuseableForm
          form={form}
          onSubmit={onSubmit}
          className="mt-5 space-y-4"
        >
          {/* Agreed Payment Date */}
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">
              Agreed Payment Date
            </label>
            <FormDatePicker
              control={form.control}
              name="agreedDate"
              label=""
              className="bg-[#0b1324]! border-white/10! text-white! text-xs! h-10! w-full justify-start text-left font-normal"
            />
          </div>

          {/* Promised Amount */}
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">
              Promised Amount (JMD)
            </label>
            <FormInput
              control={form.control}
              name="promisedAmountJmd"
              label=""
              placeholder="29000"
              inputClassName="bg-[#0b1324]! border-white/10! text-white! text-xs! h-10! placeholder:text-slate-500!"
            />
          </div>

          {/* Agreement Notes */}
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">
              Agreement Notes
            </label>
            <FormTextarea
              control={form.control}
              name="notes"
              label=""
              placeholder="e.g. Resident agreed to settle balance upon return from overseas on Oct 15."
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
              className="bg-blue-600 hover:bg-blue-700 text-white font-medium text-xs h-9 px-5 rounded-xl cursor-pointer shadow-sm transition-all"
            >
              Save Promise Agreement
            </Button>
          </div>
        </ReuseableForm>
      </div>
    </ReuseableModal>
  );
};

export default SetPromiseModal;
