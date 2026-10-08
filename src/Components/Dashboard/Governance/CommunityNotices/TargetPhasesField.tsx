import { Control } from "react-hook-form";
import { FormBase } from "@/Components/ui/CustomUi/ReuseForm/Form";
import { ComposeNoticeFormValues } from "@/schemas/composeNotice";
import { cn } from "@/lib/utils";
import { TARGET_PHASE_OPTIONS } from "../governanceConstants";

interface TargetPhasesFieldProps {
  control: Control<ComposeNoticeFormValues>;
}

const TargetPhasesField: React.FC<TargetPhasesFieldProps> = ({ control }) => (
  <FormBase
    control={control}
    name="targetPhases"
    label={<span className="text-[13px] font-semibold text-white">Target Phases</span>}
  >
    {({ value, onChange }) => (
      <div role="group" aria-label="Target phases" className="flex flex-wrap items-center gap-2">
        {TARGET_PHASE_OPTIONS.map((phase) => {
          const isSelected = value.includes(phase);
          return (
            <button
              key={phase}
              type="button"
              aria-pressed={isSelected}
              onClick={() =>
                onChange(
                  isSelected ? value.filter((p) => p !== phase) : [...value, phase]
                )
              }
              className={cn(
                "cursor-pointer rounded-lg border px-3.5 py-1.5 text-[11px] font-medium transition-colors",
                isSelected
                  ? "border-amber-500 bg-amber-900/60 text-amber-200"
                  : "border-white/15 bg-[#0b1324] text-slate-300 hover:bg-white/5 hover:text-white"
              )}
            >
              {phase}
            </button>
          );
        })}
      </div>
    )}
  </FormBase>
);

export default TargetPhasesField;
