import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import ReuseableModal from "@/Components/ui/CustomUi/ReuseableModal";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import {
  FormInput,
  FormSelect,
  FormDatePicker,
} from "@/Components/ui/CustomUi/ReuseForm/Form";
import { SelectItem } from "@/Components/ui/select";
import { Button } from "@/Components/ui/button";
// import { useCreateInvoiceMutation } from "@/redux/features/finance/financeApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

const createInvoiceSchema = z.object({
  targetLot: z.string().min(1, "Target lot is required"),
  chargeType: z.string().min(1, "Charge type is required"),
  amountJmd: z.string().min(1, "Amount is required"),
  dueDate: z.string().min(1, "Due date is required"),
  lineItemDescription: z.string().min(1, "Description is required"),
});

type FormValues = z.infer<typeof createInvoiceSchema>;

interface CreateInvoiceModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess?: () => void;
}

const CreateInvoiceModal: React.FC<CreateInvoiceModalProps> = ({
  open,
  onOpenChange,
  onSuccess,
}) => {
  const form = useForm<FormValues>({
    resolver: zodResolver(createInvoiceSchema),
    defaultValues: {
      targetLot: "Lot 277 - Unassigned Lot (Developer Held)",
      chargeType: "Monthly Dues",
      amountJmd: "15000",
      dueDate: "2026-10-01",
      lineItemDescription: "Standard Residential Community Monthly Assessment",
    },
  });

  // Real API integration stub (commented out per AGENTS.md §2.8)
  /*
  const [createInvoiceMutation] = useCreateInvoiceMutation();
  const handleRealSubmit = async (values: FormValues) => {
    const res = await tryCatchWrapper(
      createInvoiceMutation,
      {
        body: {
          lot: values.targetLot,
          chargeCategory: values.chargeType,
          amountJmd: Number(values.amountJmd),
          dueDate: values.dueDate,
          lineItemDescription: values.lineItemDescription,
        },
      },
      {
        toastLoadingMessage: "Issuing invoice...",
        toastSuccessMessage: "Invoice issued successfully",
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
      title="Issue Community Assessment Invoice"
      headerClassName="hidden"
      className="bg-[#11192e] border border-white/10 text-white rounded-2xl max-w-lg p-0 overflow-hidden shadow-2xl"
    >
      <div className="p-6">
        {/* Modal Header */}
        <div className="flex items-center justify-between pb-4 border-b border-white/10">
          <h2 className="text-base font-semibold text-white tracking-tight">
            Issue Community Assessment Invoice
          </h2>
        </div>

        {/* Modal Form */}
        <ReuseableForm
          form={form}
          onSubmit={onSubmit}
          className="mt-5 space-y-4"
        >
          {/* Target Lot */}
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">
              Target Lot <span className="text-rose-400">*</span>
            </label>
            <FormSelect
              control={form.control}
              name="targetLot"
              label=""
              triggerClassName="bg-[#0b1324]! border-white/10! text-white! text-xs! h-10!"
            >
              <SelectItem value="Lot 277 - Unassigned Lot (Developer Held)">
                Lot 277 - Unassigned Lot (Developer Held)
              </SelectItem>
              <SelectItem value="Lot 56 - Dr. Everton Barnes">
                Lot 56 - Dr. Everton Barnes
              </SelectItem>
              <SelectItem value="Lot 189 - Gordon & Patricia Lynch">
                Lot 189 - Gordon & Patricia Lynch
              </SelectItem>
              <SelectItem value="Lot 142 - Marcus Campbell">
                Lot 142 - Marcus Campbell
              </SelectItem>
              <SelectItem value="Lot 88 - Kadian Miller">
                Lot 88 - Kadian Miller
              </SelectItem>
            </FormSelect>
          </div>

          {/* Charge Type & Amount Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">
                Charge Type
              </label>
              <FormSelect
                control={form.control}
                name="chargeType"
                label=""
                triggerClassName="bg-[#0b1324]! border-white/10! text-white! text-xs! h-10!"
              >
                <SelectItem value="Monthly Dues">Monthly Dues</SelectItem>
                <SelectItem value="Special Assessment">Special Assessment</SelectItem>
                <SelectItem value="Violation Penalty">Violation Penalty</SelectItem>
                <SelectItem value="Amenity Fee">Amenity Fee</SelectItem>
              </FormSelect>
            </div>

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
          </div>

          {/* Due Date */}
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">
              Due Date
            </label>
            <FormDatePicker
              control={form.control}
              name="dueDate"
              label=""
              className="bg-[#0b1324]! border-white/10! text-white! text-xs! h-10! w-full justify-start text-left font-normal"
            />
          </div>

          {/* Line Item Description */}
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">
              Line Item Description
            </label>
            <FormInput
              control={form.control}
              name="lineItemDescription"
              label=""
              placeholder="Standard Residential Community Monthly Assessment"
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
              Issue Invoice
            </Button>
          </div>
        </ReuseableForm>
      </div>
    </ReuseableModal>
  );
};

export default CreateInvoiceModal;
