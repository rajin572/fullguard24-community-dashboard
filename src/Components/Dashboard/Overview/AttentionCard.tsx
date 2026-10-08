import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { IAttentionItem } from "@/types";
import {
  ATTENTION_ICONS,
  ATTENTION_ROUTES,
  TONE_STYLES,
} from "./overviewConstants";

interface AttentionCardProps {
  item: IAttentionItem;
}

const AttentionCard: React.FC<AttentionCardProps> = ({ item }) => {
  const Icon = ATTENTION_ICONS[item.kind];
  const tone = TONE_STYLES[item.tone];

  return (
    <Link
      to={ATTENTION_ROUTES[item.kind]}
      className={cn(
        "flex items-center gap-3 rounded-xl border px-3.5 py-3 transition-colors",
        tone.card
      )}
    >
      <span
        className={cn(
          "flex size-10 shrink-0 items-center justify-center rounded-xl",
          tone.iconBox
        )}
      >
        <Icon className="size-[18px]" />
      </span>

      <span className="min-w-0 flex-1">
        <span className={cn("block truncate text-xs font-semibold", tone.title)}>
          {item.title}
        </span>
        <span className="mt-0.5 block truncate text-[9px] text-slate-400">
          {item.subtitle}
        </span>
      </span>

      <ArrowUpRight className={cn("size-4 shrink-0", tone.title)} />
    </Link>
  );
};

export default AttentionCard;
