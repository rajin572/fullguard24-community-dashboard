import React from "react";
import { Check } from "lucide-react";
import ReuseableModal from "@/Components/ui/CustomUi/ReuseableModal";
import { IVerificationItem } from "@/types";
// import { useApproveVerificationMutation } from "@/redux/features/verification/verificationApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

interface ApproveApplicationModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  item: IVerificationItem | null;
  onSuccess?: () => void;
}

const ApproveApplicationModal: React.FC<ApproveApplicationModalProps> = ({
  open,
  onOpenChange,
  item,
  onSuccess,
}) => {
  // TODO: wire to useApproveVerificationMutation once the endpoint exists.
  /*
  const [approveVerification, { isLoading }] = useApproveVerificationMutation();
  const handleConfirm = async () => {
    if (!item) return;
    const res = await tryCatchWrapper(
      approveVerification,
      {
        params: { id: item._id },
        body: {
          verificationId: item._id,
          lotNumber: item.lotNumber,
          issuePass: true,
          provisionRfid: true,
        },
      },
      { toastLoadingMessage: "Approving resident...", toastSuccessMessage: "Resident approved and pass issued" }
    );
    if (res?.success) {
      onOpenChange(false);
      onSuccess?.();
    }
  };
  */

  const handleConfirm = () => {
    onOpenChange(false);
    onSuccess?.();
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
              Issue official digital pass &amp; provision barrier tag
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
            type="button"
            onClick={handleConfirm}
            className="bg-[#11c186] hover:bg-[#0ea873] text-white px-5 py-2.5 rounded-xl font-semibold text-xs sm:text-sm cursor-pointer transition-colors shadow-sm"
          >
            Confirm &amp; Issue Pass
          </button>
        </div>
      }
    >
      <div className="pt-2">
        <div className="space-y-3 py-2 border-y border-white/10 my-1">
          <div className="flex items-center justify-between text-xs sm:text-sm">
            <span className="text-[#9fb3cf]">Resident:</span>
            <span className="font-semibold text-white">{item.name}</span>
          </div>
          <div className="flex items-center justify-between text-xs sm:text-sm">
            <span className="text-[#9fb3cf]">Assigned Unit:</span>
            <span className="font-semibold text-[#11c186]">{item.lotNumber}</span>
          </div>
          <div className="flex items-center justify-between text-xs sm:text-sm">
            <span className="text-[#9fb3cf]">Tenure:</span>
            <span className="font-semibold text-white">
              {item.tenure === "HOMEOWNER" ? "Homeowner" : "Tenant"}
            </span>
          </div>
        </div>

        <p className="text-xs text-[#9fb3cf] mt-4 leading-relaxed">
          Approving this record will mark {item.lotNumber} as verified, provision an encrypted RFID barrier tag, and notify the resident via SMS and push.
        </p>
      </div>
    </ReuseableModal>
  );
};

export default ApproveApplicationModal;
