import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { X } from "lucide-react";
import ReuseableModal from "@/Components/ui/CustomUi/ReuseableModal";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import { FormTextarea } from "@/Components/ui/CustomUi/ReuseForm/Form";
import { IVerificationItem } from "@/types";
// import { useRejectVerificationMutation } from "@/redux/features/verification/verificationApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

const rejectSchema = z.object({
  reason: z.string().min(1, "Please provide a reason for rejection"),
});

type FormValues = z.infer<typeof rejectSchema>;

interface RejectApplicationModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  item: IVerificationItem | null;
  onSuccess?: () => void;
}

const RejectApplicationModal: React.FC<RejectApplicationModalProps> = ({
  open,
  onOpenChange,
  item,
  onSuccess,
}) => {
  const form = useForm<FormValues>({
    resolver: zodResolver(rejectSchema),
    defaultValues: {
      reason: "",
    },
  });

  // TODO: wire to useRejectVerificationMutation once the endpoint exists.
  /*
  const [rejectVerification, { isLoading }] = useRejectVerificationMutation();
  const onSubmit = async (values: FormValues) => {
    if (!item) return;
    const res = await tryCatchWrapper(
      rejectVerification,
      {
        params: { id: item._id },
        body: {
          verificationId: item._id,
          reason: values.reason,
        },
      },
      { toastLoadingMessage: "Rejecting application...", toastSuccessMessage: "Application rejected" }
    );
    if (res?.success) {
      form.reset();
      onOpenChange(false);
      onSuccess?.();
    }
  };
  */

  const onSubmit = (_values: FormValues) => {
    form.reset();
    onOpenChange(false);
    onSuccess?.();
  };

  if (!item) return null;

  return (
    <ReuseableModal
      open={open}
      onOpenChange={onOpenChange}
      maxWidth="sm:max-w-[500px]"
      className="bg-[#10192c] border border-white/10 text-white rounded-2xl p-6"
      title={
        <div className="flex items-center gap-3 text-left">
          <div className="size-10 rounded-xl bg-red-500/10 border border-red-500/20 text-[#e53935] flex items-center justify-center shrink-0">
            <X className="size-5" />
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">
              Reject Resident Application
            </h3>
            <p className="text-xs text-[#9fb3cf] mt-0.5">
              Provide official reason for rejection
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
            form="reject-application-form"
            className="bg-[#e53935] hover:bg-[#c62828] text-white px-5 py-2.5 rounded-xl font-semibold text-xs sm:text-sm cursor-pointer transition-colors shadow-sm"
          >
            Confirm Rejection
          </button>
        </div>
      }
    >
      <div className="pt-2">
        <ReuseableForm
          id="reject-application-form"
          form={form}
          onSubmit={onSubmit}
          className="space-y-4"
        >
          <FormTextarea
            control={form.control}
            name="reason"
            label={<span className="text-xs font-medium text-[#9fb3cf]">Reason for Rejection</span>}
            placeholder="e.g. TRN and deed title mismatch primary developer registry. Please visit operations desk."
            rows={4}
            inputClassName="bg-[#0a0f1d]! border-white/10! text-white! placeholder:text-gray-500! rounded-xl focus:border-red-500!"
          />
        </ReuseableForm>
      </div>
    </ReuseableModal>
  );
};

export default RejectApplicationModal;
