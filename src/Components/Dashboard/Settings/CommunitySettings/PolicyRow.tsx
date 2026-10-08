import { cn } from "@/lib/utils";
import { IOperationalPolicy, PolicyTone } from "@/types";

const POLICY_VALUE_STYLES: Record<PolicyTone, string> = {
  success: "text-emerald-400",
  warning: "text-amber-400",
  info: "text-indigo-300",
};

interface PolicyRowProps {
  policy: IOperationalPolicy;
}

const PolicyRow: React.FC<PolicyRowProps> = ({ policy }) => (
  <div className="flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-[#080d19] px-3.5 py-2">
    <div>
      <p className="text-xs font-semibold leading-tight text-white">{policy.title}</p>
      <p className="mt-0.5 text-[10px] leading-tight text-slate-400">{policy.description}</p>
    </div>
    <span
      className={cn(
        "shrink-0 text-[13px] font-semibold",
        POLICY_VALUE_STYLES[policy.tone]
      )}
    >
      {policy.value}
    </span>
  </div>
);

export default PolicyRow;
