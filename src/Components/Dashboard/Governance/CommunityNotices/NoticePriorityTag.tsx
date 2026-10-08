import Tag from "@/Components/ui/CustomUi/ReuseTag";

interface NoticePriorityTagProps {
  priority: string;
}

const NoticePriorityTag: React.FC<NoticePriorityTagProps> = ({ priority }) => (
  <Tag className="rounded border border-amber-500/50 bg-amber-500/5 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-amber-400">
    {priority}
  </Tag>
);

export default NoticePriorityTag;
