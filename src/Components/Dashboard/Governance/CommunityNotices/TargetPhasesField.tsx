import { Check, ChevronDown, X } from "lucide-react";
import { Control } from "react-hook-form";
import { FormBase } from "@/Components/ui/CustomUi/ReuseForm/Form";
import { Popover, PopoverContent, PopoverTrigger } from "@/Components/ui/popover";
import { ComposeNoticeFormValues } from "@/schemas/composeNotice";
import useCommunityPhases from "@/hooks/useCommunityPhases";
import { cn } from "@/lib/utils";
import GovernanceFieldLabel from "../shared/GovernanceFieldLabel";

interface TargetPhasesFieldProps {
  control: Control<ComposeNoticeFormValues>;
}

const TargetPhasesField: React.FC<TargetPhasesFieldProps> = ({ control }) => {
  const { phases, isLoading } = useCommunityPhases();

  return (
    <FormBase
      control={control}
      name="targetPhases"
      label={<GovernanceFieldLabel required>Target Phases</GovernanceFieldLabel>}
    >
      {({ value, onChange, id, "aria-invalid": ariaInvalid }) => {
        const selected = value as string[];
        // Keeps the community's order; a saved phase it no longer has stays at the end.
        const toggle = (phase: string) =>
          onChange(
            selected.includes(phase)
              ? selected.filter((p) => p !== phase)
              : [
                  ...phases.filter((p) => p === phase || selected.includes(p)),
                  ...selected.filter((p) => !phases.includes(p)),
                ]
          );

        return (
          <Popover>
            <PopoverTrigger asChild>
              <button
                id={id}
                type="button"
                aria-invalid={ariaInvalid}
                className="flex min-h-[38px] w-full cursor-pointer items-center gap-2 rounded-lg border border-white/15 bg-[#0b1324] px-3 py-1.5 text-left text-[11px] text-white aria-invalid:border-destructive"
              >
                <span className="flex flex-1 flex-wrap gap-1.5">
                  {selected.length === 0 ? (
                    <span className="text-slate-500">Select target phases</span>
                  ) : (
                    selected.map((phase) => (
                      <span
                        key={phase}
                        className="inline-flex items-center gap-1 rounded-md border border-amber-500/60 bg-amber-900/50 px-2 py-0.5 text-amber-200"
                      >
                        {phase}
                        <X
                          aria-label={`Remove ${phase}`}
                          className="size-3 cursor-pointer hover:text-white"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggle(phase);
                          }}
                        />
                      </span>
                    ))
                  )}
                </span>
                <ChevronDown className="size-3.5 shrink-0 text-slate-400" />
              </button>
            </PopoverTrigger>
            <PopoverContent
              align="start"
              className="w-(--radix-popover-trigger-width) rounded-lg border-white/10 bg-[#10192c] p-1 text-white"
            >
              {phases.length === 0 && (
                <p className="px-2.5 py-2 text-xs text-slate-400">
                  {isLoading ? "Loading phases..." : "No phases set up for this community."}
                </p>
              )}
              {phases.map((phase) => {
                const isSelected = selected.includes(phase);
                return (
                  <button
                    key={phase}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => toggle(phase)}
                    className="flex w-full cursor-pointer items-center gap-2 rounded-md px-2.5 py-2 text-xs text-slate-200 hover:bg-white/10"
                  >
                    <span
                      className={cn(
                        "grid size-4 place-items-center rounded border",
                        isSelected ? "border-amber-500 bg-amber-500 text-black" : "border-white/25"
                      )}
                    >
                      {isSelected && <Check className="size-3" />}
                    </span>
                    {phase}
                  </button>
                );
              })}
            </PopoverContent>
          </Popover>
        );
      }}
    </FormBase>
  );
};

export default TargetPhasesField;
