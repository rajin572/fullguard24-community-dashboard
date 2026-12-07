import Tag from "@/Components/ui/CustomUi/ReuseTag";

export const MeetingClassificationTag: React.FC<{ classification: string }> = ({ classification }) => (
  <Tag className="rounded border border-indigo-500/60 bg-indigo-500/15 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide text-indigo-300">
    {classification}
  </Tag>
);
