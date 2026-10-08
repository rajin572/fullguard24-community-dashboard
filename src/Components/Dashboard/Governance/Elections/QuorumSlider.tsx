import { Control } from "react-hook-form";
import { FormBase } from "@/Components/ui/CustomUi/ReuseForm/Form";
import { StartVotingFormValues } from "@/schemas/startVoting";
import { QUORUM_MARKS } from "./electionConstants";
import { getQuorumLots } from "./electionUtils";

const MIN_QUORUM = QUORUM_MARKS[0].value;
const MAX_QUORUM = QUORUM_MARKS[QUORUM_MARKS.length - 1].value;

const thumbClassName =
  "[&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-1.5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-sm [&::-webkit-slider-thumb]:bg-emerald-500 [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:w-1.5 [&::-moz-range-thumb]:rounded-sm [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-emerald-500";

interface QuorumSliderProps {
  control: Control<StartVotingFormValues>;
  eligibleLots: number;
}

const QuorumSlider: React.FC<QuorumSliderProps> = ({ control, eligibleLots }) => (
  <FormBase control={control} name="minimumQuorumPercent">
    {({ value, onChange, id }) => {
      const fillPercent = ((value - MIN_QUORUM) / (MAX_QUORUM - MIN_QUORUM)) * 100;

      return (
        <div className="rounded-xl border border-white/15 bg-[#0b1324] px-3.5 py-3">
          <div className="flex items-center justify-between text-[11px] font-semibold">
            <label htmlFor={id} className="text-white">
              Minimum Quorum Requirement
            </label>
            <span className="text-emerald-400">
              {value}% ({getQuorumLots(eligibleLots, value)} Lots)
            </span>
          </div>

          <input
            id={id}
            type="range"
            min={MIN_QUORUM}
            max={MAX_QUORUM}
            step={5}
            value={value}
            onChange={(event) => onChange(Number(event.target.value))}
            style={{
              background: `linear-gradient(to right, #10b981 ${fillPercent}%, #ffffff ${fillPercent}%)`,
            }}
            className={`mt-3 h-1.5 w-full cursor-pointer appearance-none rounded-full ${thumbClassName}`}
          />

          <div className="mt-1.5 flex justify-between text-[9px] text-slate-400">
            {QUORUM_MARKS.map((mark) => (
              <span key={mark.value}>{mark.label}</span>
            ))}
          </div>
        </div>
      );
    }}
  </FormBase>
);

export default QuorumSlider;
