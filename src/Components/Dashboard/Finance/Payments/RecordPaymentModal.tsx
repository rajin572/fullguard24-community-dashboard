import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import ReuseableModal from "@/Components/ui/CustomUi/ReuseableModal";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import {
  FormInput,
  FormSelect,
} from "@/Components/ui/CustomUi/ReuseForm/Form";
import { SelectItem } from "@/Components/ui/select";
import { Button } from "@/Components/ui/button";
// import { useRecordPaymentMutation } from "@/redux/features/finance/financeApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

const recordPaymentSchema = z.object({
  lotNumber: z.string().min(1, "Lot number is required"),
  residentName: z.string().min(1, "Resident name is required"),
  amountJmd: z.string().min(1, "Amount is required"),
  paymentMethod: z.string().min(1, "Payment method is required"),
  referenceNumber: z.string().optional(),
});

type FormValues = z.infer<typeof recordPaymentSchema>;

interface RecordPaymentModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess?: () => void;
}

const RecordPaymentModal: React.FC<RecordPaymentModalProps> = ({
  open,
  onOpenChange,
  onSuccess,
}) => {
  const form = useForm<FormValues>({
    resolver: zodResolver(recordPaymentSchema),
    defaultValues: {
      lotNumber: "Lot 142",
      residentName: "Marcus Campbell",
      amountJmd: "15000",
      paymentMethod: "NCB PayExpress",
      referenceNumber: "NCB-WIRE-99201",
    },
  });

  // Real API integration stub (commented out per AGENTS.md §2.8)
  /*
  const [recordPaymentMutation] = useRecordPaymentMutation();
  const handleRealSubmit = async (values: FormValues) => {
    const res = await tryCatchWrapper(
      recordPaymentMutation,
      {
        body: {
          lot: values.lotNumber,
          payerName: values.residentName,
          amountJmd: Number(values.amountJmd),
          paymentMethod: values.paymentMethod,
          bankReference: values.referenceNumber,
        },
      },
      {
        toastLoadingMessage: "Recording payment...",
        toastSuccessMessage: "Payment registered and receipt issued",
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
      title="Record Manual Payment Collection"
      headerClassName="hidden"
      className="bg-[#11192e] border border-white/10 text-white rounded-2xl max-w-lg p-0 overflow-hidden shadow-2xl"
    >
      <div className="p-6">
        {/* Modal Header */}
        <div className="flex items-center justify-between pb-4 border-b border-white/10">
          <h2 className="text-base font-semibold text-white tracking-tight">
            Record Manual Payment Collection
          </h2>
        </div>

        {/* Modal Form */}
        <ReuseableForm
          form={form}
          onSubmit={onSubmit}
          className="mt-5 space-y-4"
        >
          {/* Row 1: Lot Number & Resident Name */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">
                Lot Number <span className="text-rose-400">*</span>
              </label>
              <FormInput
                control={form.control}
                name="lotNumber"
                label=""
                placeholder="Lot 142"
                inputClassName="bg-[#0b1324]! border-white/10! text-white! text-xs! h-10! placeholder:text-slate-500!"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">
                Resident Name <span className="text-rose-400">*</span>
              </label>
              <FormInput
                control={form.control}
                name="residentName"
                label=""
                placeholder="Marcus Campbell"
                inputClassName="bg-[#0b1324]! border-white/10! text-white! text-xs! h-10! placeholder:text-slate-500!"
              />
            </div>
          </div>

          {/* Row 2: Amount & Payment Method */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">
                Amount (JMD) <span className="text-rose-400">*</span>
              </label>
              <FormInput
                control={form.control}
                name="amountJmd"
                label=""
                placeholder="15000"
                inputClassName="bg-[#0b1324]! border-white/10! text-white! text-xs! h-10! placeholder:text-slate-500!"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">
                Payment Method
              </label>
              <FormSelect
                control={form.control}
                name="paymentMethod"
                label=""
                triggerClassName="bg-[#0b1324]! border-white/10! text-white! text-xs! h-10!"
              >
                <SelectItem value="NCB PayExpress">NCB PayExpress</SelectItem>
                <SelectItem value="Lynk">Lynk</SelectItem>
                <SelectItem value="WiPay">WiPay</SelectItem>
                <SelectItem value="Manual Bank Transfer">
                  Manual Bank Transfer
                </SelectItem>
                <SelectItem value="eZeePayments">eZeePayments</SelectItem>
              </FormSelect>
            </div>
          </div>

          {/* Row 3: Reference Number */}
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">
              Bank / Receipt Reference Number
            </label>
            <FormInput
              control={form.control}
              name="referenceNumber"
              label=""
              placeholder="e.g. NCB-WIRE-99201"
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
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-xs h-9 px-5 rounded-xl cursor-pointer shadow-sm transition-all"
            >
              Confirm & Issue Receipt
            </Button>
          </div>
        </ReuseableForm>
      </div>
    </ReuseableModal>
  );
};

export default RecordPaymentModal;
