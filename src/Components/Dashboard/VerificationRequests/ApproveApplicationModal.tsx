import React from "react";
import { Check } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import ReuseableModal from "@/Components/ui/CustomUi/ReuseableModal";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import { FormInput } from "@/Components/ui/CustomUi/ReuseForm/Form";
import { IPendingVerification } from "@/types";
import { approveResidentSchema, ApproveResidentFormValues } from "@/schemas/approveResident";
import { parseMoney } from "@/schemas/common";
import { residentTypeLabel } from "@/Components/Dashboard/Households/residentDisplay";
import { useApproveResidentMutation } from "@/redux/features/verification/verificationApi";
import tryCatchWrapper from "@/utils/tryCatchWrapper";
import { applicantName, verificationLot } from "./verificationDisplay";

const FORM_ID = "approve-resident-form";

interface ApproveApplicationModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  item: IPendingVerification | null;
  onSuccess?: () => void;
}

/** Pre-fill with the amount the resident already has, unless it's 0. */
const initialAmount = (item: IPendingVerification | null) => {
  const amount = Number(item?.monthly_due_amount ?? 0);
  return amount > 0 ? String(amount) : "";
};

const ApproveApplicationModal: React.FC<ApproveApplicationModalProps> = ({
  open,
  onOpenChange,
  item,
  onSuccess,
}) => {
  const form = useForm<ApproveResidentFormValues>({
    resolver: zodResolver(approveResidentSchema),
    defaultValues: { monthlyDueAmount: initialAmount(item) },
  });

  const [approveResident, { isLoading }] = useApproveResidentMutation();

  // PUT /v1/resident/approved/:id?monthly_due_amount=
  const handleSubmit = async (values: ApproveResidentFormValues) => {
    if (!item) return;
    const res = await tryCatchWrapper(
      approveResident,
      { params: { id: item.id, monthly_due_amount: parseMoney(values.monthlyDueAmount) } },
      { toastLoadingMessage: "Approving resident..." }
    );
    if (res?.success) {
      onOpenChange(false);
      onSuccess?.();
    }
  };

  if (!item) return null;

  return (
    <ReuseableModal
      open={open}
      onOpenChange={onOpenChange}
      maxWidth="sm:max-w-[480px]"
      className="bg-[#10192c] border border-white/10 text-white rounded-2xl p-6"
      title={
        <div className="flex items-center gap-3 text-left">
          <div className="size-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-[#11c186] flex items-center justify-center shrink-0">
            <Check className="size-5 stroke-[2.5]" />
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">
              Confirm Resident Approval
            </h3>
            <p className="text-xs text-[#9fb3cf] mt-0.5">
              Set the monthly due amount for this resident
            </p>
          </div>
        </div>
      }
      footer={
        <div className="flex items-center justify-end gap-3 w-full pt-2">
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            className="text-xs sm:text-sm font-medium text-[#9fb3cf] hover:text-white px-4 py-2 cursor-pointer transition-colors outline-none focus:outline-none"
          >
            Cancel
          </button>
          <button
            type="submit"
            form={FORM_ID}
            disabled={isLoading}
            className="bg-[#11c186] hover:bg-[#0ea873] disabled:opacity-60 disabled:cursor-not-allowed text-white px-5 py-2.5 rounded-xl font-semibold text-xs sm:text-sm cursor-pointer transition-colors shadow-sm"
          >
            {isLoading ? "Approving..." : "Confirm Approval"}
          </button>
        </div>
      }
    >
      <div className="pt-2 space-y-4">
        <div className="space-y-3 py-2 border-y border-white/10 my-1">
          <div className="flex items-center justify-between text-xs sm:text-sm">
            <span className="text-[#9fb3cf]">Resident:</span>
            <span className="font-semibold text-white">{applicantName(item)}</span>
          </div>
          <div className="flex items-center justify-between text-xs sm:text-sm">
            <span className="text-[#9fb3cf]">Assigned Unit:</span>
            <span className="font-semibold text-[#11c186]">
              {verificationLot(item)}
              {item.phase ? ` • ${item.phase}` : ""}
            </span>
          </div>
          <div className="flex items-center justify-between text-xs sm:text-sm">
            <span className="text-[#9fb3cf]">Tenure:</span>
            <span className="font-semibold text-white">{residentTypeLabel(item.resident_type)}</span>
          </div>
        </div>

        <ReuseableForm id={FORM_ID} form={form} onSubmit={handleSubmit} className="space-y-4">
          <FormInput
            control={form.control}
            name="monthlyDueAmount"
            label={
              <span className="text-xs font-medium text-[#9fb3cf]">
                Monthly Due Amount (JMD) <span className="text-[#e53935]">*</span>
              </span>
            }
            placeholder="e.g. 15000"
            inputClassName="bg-[#0a0f1d]! border-white/10! text-white! placeholder:text-gray-500! rounded-xl focus:border-[#11c186]!"
          />
        </ReuseableForm>

        <p className="text-xs text-[#9fb3cf] leading-relaxed">
          Approving marks {verificationLot(item)} as verified and moves {applicantName(item)} to the
          residents list.
        </p>
      </div>
    </ReuseableModal>
  );
};

export default ApproveApplicationModal;
