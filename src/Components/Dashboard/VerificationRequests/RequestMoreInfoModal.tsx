import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { HelpCircle } from "lucide-react";
import ReuseableModal from "@/Components/ui/CustomUi/ReuseableModal";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import { FormTextarea } from "@/Components/ui/CustomUi/ReuseForm/Form";
import { IVerificationItem } from "@/types";
// import { useRequestMoreInfoMutation } from "@/redux/features/verification/verificationApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

const requestInfoSchema = z.object({
  informationRequired: z.string().min(1, "Please specify the required information or documents"),
});

type FormValues = z.infer<typeof requestInfoSchema>;

interface RequestMoreInfoModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  item: IVerificationItem | null;
  onSuccess?: () => void;
}

const RequestMoreInfoModal: React.FC<RequestMoreInfoModalProps> = ({
  open,
  onOpenChange,
  item,
  onSuccess,
}) => {
  const form = useForm<FormValues>({
    resolver: zodResolver(requestInfoSchema),
    defaultValues: {
      informationRequired: "",
    },
  });

  // TODO: wire to useRequestMoreInfoMutation once the endpoint exists.
  /*
  const [requestMoreInfo, { isLoading }] = useRequestMoreInfoMutation();
  const onSubmit = async (values: FormValues) => {
    if (!item) return;
    const res = await tryCatchWrapper(
      requestMoreInfo,
      {
        params: { id: item._id },
        body: {
          verificationId: item._id,
          informationRequired: values.informationRequired,
        },
      },
      { toastLoadingMessage: "Sending request...", toastSuccessMessage: "Request sent to resident" }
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
          <div className="size-10 rounded-xl bg-amber-500/10 border border-amber-500/20 text-[#ffa500] flex items-center justify-center shrink-0">
            <HelpCircle className="size-5" />
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">
              Request Additional Information
            </h3>
            <p className="text-xs text-[#9fb3cf] mt-0.5">
              Notify applicant of required documents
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
            form="request-info-form"
            className="bg-[#e67e22] hover:bg-[#d35400] text-white px-5 py-2.5 rounded-xl font-semibold text-xs sm:text-sm cursor-pointer transition-colors shadow-sm"
          >
            Send Request
          </button>
        </div>
      }
    >
      <div className="pt-2">
        <ReuseableForm
          id="request-info-form"
          form={form}
          onSubmit={onSubmit}
          className="space-y-4"
        >
          <FormTextarea
            control={form.control}
            name="informationRequired"
            label={<span className="text-xs font-medium text-[#9fb3cf]">Information / Document Required</span>}
            placeholder="e.g. Please provide a clear scanned copy of your executed lease agreement or secondary photo ID."
            rows={4}
            inputClassName="bg-[#0a0f1d]! border-white/10! text-white! placeholder:text-gray-500! rounded-xl focus:border-amber-500!"
          />
        </ReuseableForm>
      </div>
    </ReuseableModal>
  );
};

export default RequestMoreInfoModal;
