import React from "react";
import { FileText } from "lucide-react";
import ReuseableModal from "@/Components/ui/CustomUi/ReuseableModal";
import { IVerificationItem } from "@/types";

interface ExamineDocumentsModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  item: IVerificationItem | null;
  onApprove: (item: IVerificationItem) => void;
}

const ExamineDocumentsModal: React.FC<ExamineDocumentsModalProps> = ({
  open,
  onOpenChange,
  item,
  onApprove,
}) => {
  if (!item) return null;

  return (
    <ReuseableModal
      open={open}
      onOpenChange={onOpenChange}
      maxWidth="sm:max-w-[540px]"
      className="bg-[#10192c] border border-white/10 text-white rounded-2xl p-6"
      title={
        <div className="flex flex-col gap-1 text-left">
          <span className="text-[10px] font-bold tracking-widest text-[#ffa500] uppercase">
            DOCUMENT INSPECTION
          </span>
          <span className="text-lg sm:text-xl font-bold text-white tracking-tight">
            {item.name} • {item.lotNumber}
          </span>
        </div>
      }
      footer={
        <div className="flex items-center justify-end gap-3 w-full pt-2">
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            className="text-xs sm:text-sm font-medium text-[#9fb3cf] hover:text-white px-4 py-2 cursor-pointer transition-colors outline-none focus:outline-none"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => {
              onOpenChange(false);
              onApprove(item);
            }}
            className="bg-[#11c186] hover:bg-[#0ea873] text-white px-5 py-2.5 rounded-xl font-semibold text-xs sm:text-sm cursor-pointer transition-colors shadow-sm"
          >
            Approve Application
          </button>
        </div>
      }
    >
      <div className="pt-2">
        <p className="text-xs font-medium text-[#9fb3cf] mb-3">
          Attached Document Proofs:
        </p>
        <div className="space-y-2.5">
          {item.proofs?.map((proof) => (
            <div
              key={proof.id}
              className="bg-[#0c1322] border border-white/10 rounded-xl p-3 sm:p-3.5 flex items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="size-9 rounded-lg bg-[#2061ef]/15 border border-[#2061ef]/20 flex items-center justify-center text-[#2061ef] shrink-0">
                  <FileText className="size-4.5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm font-semibold text-white truncate">
                    {proof.name}
                  </p>
                  <p className="text-[11px] text-[#9fb3cf] truncate">
                    {proof.fileName} ({proof.fileSize})
                  </p>
                </div>
              </div>
              <div className="bg-[#11c186]/10 text-[#11c186] border border-[#11c186]/30 text-[10px] font-semibold px-2.5 py-1 rounded-md shrink-0">
                Cryptographically Verified
              </div>
            </div>
          ))}
        </div>
      </div>
    </ReuseableModal>
  );
};

export default ExamineDocumentsModal;
