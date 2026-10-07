import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { AlertTriangle } from "lucide-react";
import ReuseableModal from "@/Components/ui/CustomUi/ReuseableModal";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import { FormTextarea } from "@/Components/ui/CustomUi/ReuseForm/Form";
import { IVisitorExceptionItem } from "@/types";
// import { useResolveExceptionMutation } from "@/redux/features/visitor/visitorApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

const resolveExceptionSchema = z.object({
  overrideNotes: z.string().optional(),
});

type FormValues = z.infer<typeof resolveExceptionSchema>;

interface ResolveExceptionModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  item: IVisitorExceptionItem | null;
  onSuccess?: () => void;
}

const ResolveExceptionModal: React.FC<ResolveExceptionModalProps> = ({
  open,
  onOpenChange,
  item,
  onSuccess,
}) => {
  const form = useForm<FormValues>({
    resolver: zodResolver(resolveExceptionSchema),
    defaultValues: {
      overrideNotes: "",
    },
  });

  // TODO: wire to useResolveExceptionMutation once the endpoint exists.
  /*
  const [resolveException, { isLoading }] = useResolveExceptionMutation();
  const handleAction = async (action: "ALLOW" | "DENY") => {
    if (!item) return;
    const values = form.getValues();
    const res = await tryCatchWrapper(
      resolveException,
      {
        params: { id: item._id },
        body: {
          exceptionId: item._id,
          action,
          overrideNotes: values.overrideNotes,
        },
      },
      {
        toastLoadingMessage: "Updating exception...",
        toastSuccessMessage: action === "ALLOW" ? "Exception granted and entry allowed" : "Exception denied and entry blocked",
      }
    );
    if (res?.success) {
      form.reset();
      onOpenChange(false);
      onSuccess?.();
    }
  };
  */

  const handleAction = (_action: "ALLOW" | "DENY") => {
    form.reset();
    onOpenChange(false);
    onSuccess?.();
  };

  if (!item) return null;

  return (
    <ReuseableModal
      open={open}
      onOpenChange={onOpenChange}
      maxWidth="sm:max-w-[540px]"
      className="bg-[#10192c] border border-white/10 text-white rounded-2xl p-6"
      title={
        <div className="flex items-center gap-3 text-left">
          <div className="size-10 rounded-xl bg-amber-500/10 border border-amber-500/20 text-[#ffa500] flex items-center justify-center shrink-0">
            <AlertTriangle className="size-5" />
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">
              Resolve Visitor Exception
            </h3>
          </div>
        </div>
      }
      footer={
        <div className="flex items-center justify-center gap-3 w-full pt-2">
          <button
            type="button"
            onClick={() => handleAction("DENY")}
            className="bg-[#e53935] hover:bg-[#c62828] text-white px-6 py-2.5 rounded-xl font-semibold text-xs sm:text-sm cursor-pointer transition-colors shadow-sm outline-none focus:outline-none"
          >
            Deny Entry
          </button>
          <button
            type="button"
            onClick={() => handleAction("ALLOW")}
            className="bg-[#11c186] hover:bg-[#0ea873] text-white px-6 py-2.5 rounded-xl font-semibold text-xs sm:text-sm cursor-pointer transition-colors shadow-sm outline-none focus:outline-none"
          >
            Grant Exception (Allow Entry)
          </button>
        </div>
      }
    >
      <div className="pt-1 space-y-4">
        {/* Exception Details Overview */}
        <div className="space-y-2.5 py-3 border-y border-white/10 text-xs sm:text-sm">
          <div className="flex items-start justify-between gap-4">
            <span className="text-[#9fb3cf] shrink-0">Visitor:</span>
            <span className="font-semibold text-white text-right">{item.visitorSubject}</span>
          </div>

          <div className="flex items-start justify-between gap-4">
            <span className="text-[#9fb3cf] shrink-0">Destination:</span>
            <span className="font-semibold text-[#38bdf8] text-right">
              {item.destinationLot} ({item.destinationHost})
            </span>
          </div>

          <div className="flex items-start justify-between gap-4">
            <span className="text-[#9fb3cf] shrink-0">Exception:</span>
            <span className="font-semibold text-[#ffa500] text-right">{item.exceptionType}</span>
          </div>

          <div className="flex items-start justify-between gap-4">
            <span className="text-[#9fb3cf] shrink-0">Reason:</span>
            <span className="text-xs text-[#9fb3cf] text-right leading-relaxed max-w-sm">
              {item.reason || item.details}
            </span>
          </div>
        </div>

        {/* Override Notes Input */}
        <ReuseableForm
          id="resolve-exception-form"
          form={form}
          onSubmit={() => handleAction("ALLOW")}
          className="space-y-4"
        >
          <FormTextarea
            control={form.control}
            name="overrideNotes"
            label={
              <span className="text-xs font-medium text-white/90">
                Override Notes / Instructions for Gate Officer:
              </span>
            }
            placeholder="e.g. Authorized 1-hour service entry for repair after confirming with homeowner via phone."
            rows={4}
            inputClassName="bg-[#0a0f1d]! border-white/10! text-white! placeholder:text-gray-500! rounded-xl focus:border-amber-500!"
          />
        </ReuseableForm>
      </div>
    </ReuseableModal>
  );
};

export default ResolveExceptionModal;

