import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import ReuseableModal from "@/Components/ui/CustomUi/ReuseableModal";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import {
  FormInput,
  FormSelect,
  FormTextarea,
} from "@/Components/ui/CustomUi/ReuseForm/Form";
import { SelectItem } from "@/Components/ui/select";
import { Button } from "@/Components/ui/button";
import { cn } from "@/lib/utils";
// import { useCreateNoticeMutation } from "@/redux/features/governance/governanceApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

const composeNoticeSchema = z.object({
  headline: z.string().min(1, "Notice headline is required"),
  priority: z.string().min(1, "Priority level is required"),
  senderRole: z.string().min(1, "Sender role is required"),
  content: z.string().min(1, "Notice content is required"),
});

type FormValues = z.infer<typeof composeNoticeSchema>;

interface ComposeNoticeModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess?: () => void;
}

const ComposeNoticeModal: React.FC<ComposeNoticeModalProps> = ({
  open,
  onOpenChange,
  onSuccess,
}) => {
  // Phase 2 selected by default as in design screenshot
  const [selectedPhases, setSelectedPhases] = useState<string[]>(["Phase 2"]);

  const togglePhase = (phase: string) => {
    setSelectedPhases((prev) =>
      prev.includes(phase)
        ? prev.filter((p) => p !== phase)
        : [...prev, phase]
    );
  };

  const form = useForm<FormValues>({
    resolver: zodResolver(composeNoticeSchema),
    defaultValues: {
      headline: "",
      priority: "Urgent / Important",
      senderRole: "SUPER ADMIN Office",
      content: "",
    },
  });

  // Real API integration stub (commented out per AGENTS.md §2.8)
  /*
  const [createNoticeMutation] = useCreateNoticeMutation();
  const handleRealSubmit = async (values: FormValues) => {
    const res = await tryCatchWrapper(
      createNoticeMutation,
      {
        body: {
          headline: values.headline,
          priority: values.priority,
          senderRole: values.senderRole,
          content: values.content,
          targetPhases: selectedPhases,
        },
      },
      {
        toastLoadingMessage: "Broadcasting community notice...",
        toastSuccessMessage: "Notice dispatched to resident channels",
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
    setSelectedPhases(["Phase 2"]);
    onOpenChange(false);
    onSuccess?.();
  };

  return (
    <ReuseableModal
      open={open}
      onOpenChange={onOpenChange}
      title="Dispatch Community Notice Broadcast"
      headerClassName="hidden"
      className="bg-[#11192e] border border-white/10 text-white rounded-2xl max-w-lg p-0 overflow-hidden shadow-2xl"
    >
      <div className="p-6">
        {/* Modal Header */}
        <div className="flex items-center justify-between pb-4 border-b border-white/10">
          <h2 className="text-sm font-semibold text-amber-400 tracking-tight">
            Dispatch Community Notice Broadcast
          </h2>
        </div>

        {/* Modal Form */}
        <ReuseableForm
          form={form}
          onSubmit={onSubmit}
          className="mt-5 space-y-4"
        >
          {/* Notice Headline */}
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">
              Notice Headline <span className="text-rose-400">*</span>
            </label>
            <FormInput
              control={form.control}
              name="headline"
              label=""
              placeholder="e.g. Mandatory Boil Water Notice Following Main Line Repairs"
              inputClassName="bg-[#0b1324]! border-white/10! text-white! text-xs! h-10! placeholder:text-slate-500!"
            />
          </div>

          {/* Row: Priority Level & Sender Role */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">
                Priority Level
              </label>
              <FormSelect
                control={form.control}
                name="priority"
                label=""
                triggerClassName="bg-[#0b1324]! border-white/10! text-white! text-xs! h-10!"
              >
                <SelectItem value="Urgent / Important">
                  Urgent / Important
                </SelectItem>
                <SelectItem value="Operations">Operations</SelectItem>
                <SelectItem value="Security">Security</SelectItem>
                <SelectItem value="General Announcement">
                  General Announcement
                </SelectItem>
                <SelectItem value="Maintenance">Maintenance</SelectItem>
              </FormSelect>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">
                Sender Role
              </label>
              <FormInput
                control={form.control}
                name="senderRole"
                label=""
                placeholder="SUPER ADMIN Office"
                inputClassName="bg-[#0b1324]! border-white/10! text-white! text-xs! h-10! placeholder:text-slate-500!"
              />
            </div>
          </div>

          {/* Notice Content */}
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">
              Notice Content <span className="text-rose-400">*</span>
            </label>
            <FormTextarea
              control={form.control}
              name="content"
              label=""
              placeholder="Provide comprehensive details, times, precautions, and instructions for residents..."
              inputClassName="bg-[#0b1324]! border-white/10! text-white! text-xs! placeholder:text-slate-500! min-h-24"
            />
          </div>

          {/* Target Phases */}
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-2">
              Target Phases
            </label>
            <div className="flex items-center gap-2">
              {["Phase 1", "Phase 2", "Phase 3"].map((phase) => {
                const isSelected = selectedPhases.includes(phase);
                return (
                  <button
                    key={phase}
                    type="button"
                    onClick={() => togglePhase(phase)}
                    className={cn(
                      "px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer border",
                      isSelected
                        ? "bg-[#78350f] border-amber-500 text-amber-200 shadow-sm"
                        : "bg-[#0b1324] border-white/10 text-slate-400 hover:text-white hover:bg-white/5"
                    )}
                  >
                    {phase}
                  </button>
                );
              })}
            </div>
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
              Broadcast to Residents
            </Button>
          </div>
        </ReuseableForm>
      </div>
    </ReuseableModal>
  );
};

export default ComposeNoticeModal;

