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
  FormTextarea,
} from "@/Components/ui/CustomUi/ReuseForm/Form";
import { SelectItem } from "@/Components/ui/select";
import { Button } from "@/Components/ui/button";
// import { useCreateExpenseVoucherMutation } from "@/redux/features/finance/financeApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

const createVoucherSchema = z.object({
  contractorName: z.string().min(1, "Contractor / vendor name is required"),
  expenseCategory: z.string().min(1, "Category is required"),
  amountJmd: z.string().min(1, "Amount is required"),
  dueDate: z.string().min(1, "Due date is required"),
  disbursementChannel: z.string().min(1, "Disbursement channel is required"),
  description: z.string().min(1, "Scope of works is required"),
});

type FormValues = z.infer<typeof createVoucherSchema>;

interface CreateExpenseVoucherModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess?: () => void;
}

const CreateExpenseVoucherModal: React.FC<CreateExpenseVoucherModalProps> = ({
  open,
  onOpenChange,
  onSuccess,
}) => {
  const form = useForm<FormValues>({
    resolver: zodResolver(createVoucherSchema),
    defaultValues: {
      contractorName: "Hawkeye Electronic Security & Guards",
      expenseCategory: "Security & Guarding",
      amountJmd: "125000",
      dueDate: "2026-10-06",
      disbursementChannel: "NCB Commercial Wire Transfer",
      description: "Monthly scheduled maintenance and optical sensor calibration for gate barriers.",
    },
  });

  // Real API integration stub (commented out per AGENTS.md §2.8)
  /*
  const [createVoucherMutation] = useCreateExpenseVoucherMutation();
  const handleRealSubmit = async (values: FormValues) => {
    const res = await tryCatchWrapper(
      createVoucherMutation,
      {
        body: {
          contractorName: values.contractorName,
          expenseCategory: values.expenseCategory,
          amountJmd: Number(values.amountJmd),
          dueDate: values.dueDate,
          disbursementChannel: values.disbursementChannel,
          description: values.description,
        },
      },
      {
        toastLoadingMessage: "Creating expense voucher...",
        toastSuccessMessage: "Voucher submitted for dual sign-off",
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
      title="Record Operational Expense Voucher"
      headerClassName="hidden"
      className="bg-[#11192e] border border-white/10 text-white rounded-2xl max-w-lg p-0 overflow-hidden shadow-2xl"
    >
      <div className="p-6">
        {/* Modal Header */}
        <div className="flex items-center justify-between pb-4 border-b border-white/10">
          <h2 className="text-base font-semibold text-white tracking-tight">
            Record Operational Expense Voucher
          </h2>
        </div>

        {/* Modal Form */}
        <ReuseableForm
          form={form}
          onSubmit={onSubmit}
          className="mt-5 space-y-4"
        >
          {/* Contractor / Trade Vendor */}
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">
              Contractor / Trade Vendor <span className="text-rose-400">*</span>
            </label>
            <FormInput
              control={form.control}
              name="contractorName"
              label=""
              placeholder="Hawkeye Electronic Security & Guards"
              inputClassName="bg-[#0b1324]! border-white/10! text-white! text-xs! h-10! placeholder:text-slate-500!"
            />
          </div>

          {/* Row: Category & Amount */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">
                Expense Category
              </label>
              <FormSelect
                control={form.control}
                name="expenseCategory"
                label=""
                triggerClassName="bg-[#0b1324]! border-white/10! text-white! text-xs! h-10!"
              >
                <SelectItem value="Security & Guarding">
                  Security & Guarding
                </SelectItem>
                <SelectItem value="Landscaping & Grounds">
                  Landscaping & Grounds
                </SelectItem>
                <SelectItem value="Electrical & Street Lighting">
                  Electrical & Street Lighting
                </SelectItem>
                <SelectItem value="Gate Automation & Barriers">
                  Gate Automation & Barriers
                </SelectItem>
                <SelectItem value="Legal & Professional">
                  Legal & Professional
                </SelectItem>
                <SelectItem value="Plumbing & Water Pumps">
                  Plumbing & Water Pumps
                </SelectItem>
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
                placeholder="125000"
                inputClassName="bg-[#0b1324]! border-white/10! text-white! text-xs! h-10! placeholder:text-slate-500!"
              />
            </div>
          </div>

          {/* Row: Due Date & Disbursement Channel */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">
                Disbursement Channel
              </label>
              <FormInput
                control={form.control}
                name="disbursementChannel"
                label=""
                placeholder="NCB Commercial Wire Transfer"
                inputClassName="bg-[#0b1324]! border-white/10! text-white! text-xs! h-10! placeholder:text-slate-500!"
              />
            </div>
          </div>

          {/* Scope of Works / Description */}
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">
              Scope of Works / Description
            </label>
            <FormTextarea
              control={form.control}
              name="description"
              label=""
              placeholder="Monthly scheduled maintenance and optical sensor calibration for gate barriers."
              inputClassName="bg-[#0b1324]! border-white/10! text-white! text-xs! placeholder:text-slate-500! min-h-20"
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
              Submit Voucher for Approval
            </Button>
          </div>
        </ReuseableForm>
      </div>
    </ReuseableModal>
  );
};

export default CreateExpenseVoucherModal;
