import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { ShieldAlert } from "lucide-react";
import ReuseableModal from "@/Components/ui/CustomUi/ReuseableModal";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import { FormInput, FormSelect, FormTextarea } from "@/Components/ui/CustomUi/ReuseForm/Form";
import { SelectItem } from "@/Components/ui/select";
// import { useCreateWatchlistFlagMutation } from "@/redux/features/visitor/visitorApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

const addWatchlistSchema = z.object({
  subjectName: z.string().min(1, "Subject name or vehicle description is required"),
  licensePlate: z.string().optional(),
  severity: z.enum(["CRITICAL_SEVERITY", "HIGH_SEVERITY", "MEDIUM_CAUTION"]),
  reason: z.string().min(1, "Reason for flag is required"),
});

type FormValues = z.infer<typeof addWatchlistSchema>;

interface AddWatchlistModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess?: () => void;
}

const AddWatchlistModal: React.FC<AddWatchlistModalProps> = ({
  open,
  onOpenChange,
  onSuccess,
}) => {
  const form = useForm<FormValues>({
    resolver: zodResolver(addWatchlistSchema),
    defaultValues: {
      subjectName: "",
      licensePlate: "",
      severity: "MEDIUM_CAUTION",
      reason: "",
    },
  });

  // TODO: wire to useCreateWatchlistFlagMutation once the endpoint exists.
  /*
  const [createWatchlistFlag, { isLoading }] = useCreateWatchlistFlagMutation();
  const onSubmit = async (values: FormValues) => {
    const res = await tryCatchWrapper(
      createWatchlistFlag,
      {
        body: {
          subjectName: values.subjectName,
          licensePlate: values.licensePlate,
          severity: values.severity,
          reason: values.reason,
        },
      },
      { toastLoadingMessage: "Saving watchlist entry...", toastSuccessMessage: "Security flag recorded" }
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

  return (
    <ReuseableModal
      open={open}
      onOpenChange={onOpenChange}
      maxWidth="sm:max-w-[540px]"
      className="bg-[#10192c] border border-white/10 text-white rounded-2xl p-6"
      title={
        <div className="flex items-center gap-2.5 text-left">
          <ShieldAlert className="size-5 text-red-500" />
          <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">
            Add Security Watchlist Flag
          </h3>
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
            form="add-watchlist-form"
            className="bg-[#e53935] hover:bg-[#c62828] text-white px-5 py-2.5 rounded-xl font-semibold text-xs sm:text-sm cursor-pointer transition-colors shadow-sm outline-none focus:outline-none"
          >
            Save Watchlist Entry
          </button>
        </div>
      }
    >
      <div className="pt-2">
        <ReuseableForm
          id="add-watchlist-form"
          form={form}
          onSubmit={onSubmit}
          className="space-y-4"
        >
          {/* Subject Name / Vehicle Description */}
          <FormInput
            control={form.control}
            name="subjectName"
            label={
              <span className="text-xs font-medium text-white/90">
                Subject Name / Vehicle Description
              </span>
            }
            placeholder="e.g. Black Honda Civic (Suspicious)"
            inputClassName="bg-[#0a0f1d]! border-white/10! text-white! placeholder:text-gray-500! rounded-xl focus:border-red-500!"
          />

          {/* Grid: License Plate & Severity */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormInput
              control={form.control}
              name="licensePlate"
              label={
                <span className="text-xs font-medium text-white/90">
                  License Plate (If known)
                </span>
              }
              placeholder="e.g. 8491 JK"
              inputClassName="bg-[#0a0f1d]! border-white/10! text-white! placeholder:text-gray-500! rounded-xl focus:border-red-500!"
            />

            <FormSelect
              control={form.control}
              name="severity"
              label={
                <span className="text-xs font-medium text-white/90">
                  Severity Flag
                </span>
              }
              placeholder="Select Severity"
              triggerClassName="bg-[#0a0f1d]! border-white/10! text-white! rounded-xl text-sm focus:border-red-500!"
            >
              <SelectItem value="MEDIUM_CAUTION">Medium Caution</SelectItem>
              <SelectItem value="HIGH_SEVERITY">High Severity</SelectItem>
              <SelectItem value="CRITICAL_SEVERITY">Critical Severity</SelectItem>
            </FormSelect>
          </div>

          {/* Reason for Flag */}
          <FormTextarea
            control={form.control}
            name="reason"
            label={
              <span className="text-xs font-medium text-white/90">
                Reason for Flag
              </span>
            }
            placeholder="e.g. Trespass notice served on Aug 12 after gate barrier tampering."
            rows={4}
            inputClassName="bg-[#0a0f1d]! border-white/10! text-white! placeholder:text-gray-500! rounded-xl focus:border-red-500!"
          />
        </ReuseableForm>
      </div>
    </ReuseableModal>
  );
};

export default AddWatchlistModal;

