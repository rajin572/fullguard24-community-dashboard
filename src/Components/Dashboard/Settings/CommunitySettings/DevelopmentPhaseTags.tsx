import Tag from "@/Components/ui/CustomUi/ReuseTag";
import { cn } from "@/lib/utils";
import { IDevelopmentPhase } from "@/types";
import SettingsFieldLabel from "../SettingsFieldLabel";

const PHASE_TAG_STYLES = [
  "border-blue-500/60 bg-blue-500/10 text-blue-400",
  "border-emerald-500/60 bg-emerald-500/10 text-emerald-400",
  "border-purple-500/60 bg-purple-500/10 text-purple-400",
];

interface DevelopmentPhaseTagsProps {
  phases: IDevelopmentPhase[];
}

const DevelopmentPhaseTags: React.FC<DevelopmentPhaseTagsProps> = ({ phases }) => (
  <div className="space-y-2">
    <SettingsFieldLabel>Development Phases</SettingsFieldLabel>
    <div className="flex flex-wrap items-center gap-2">
      {phases.map((phase, index) => (
        <Tag
          key={phase._id}
          className={cn(
            "rounded-md border px-2.5 py-1.5 text-[10px] font-medium",
            PHASE_TAG_STYLES[index % PHASE_TAG_STYLES.length]
          )}
        >
          {`${phase.name} (${phase.lots} Lots)`}
        </Tag>
      ))}
    </div>
  </div>
);

export default DevelopmentPhaseTags;
