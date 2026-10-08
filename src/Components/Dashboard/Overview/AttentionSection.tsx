import { IAttentionItem } from "@/types";
import AttentionCard from "./AttentionCard";

interface AttentionSectionProps {
  items: IAttentionItem[];
}

const AttentionSection: React.FC<AttentionSectionProps> = ({ items }) => {
  if (items.length === 0) return null;

  return (
    <section aria-labelledby="attention-heading" className="space-y-3">
      <h2
        id="attention-heading"
        className="text-xs font-semibold uppercase tracking-wider text-slate-300"
      >
        Operational Attention Required
      </h2>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
        {items.map((item) => (
          <AttentionCard key={item._id} item={item} />
        ))}
      </div>
    </section>
  );
};

export default AttentionSection;
