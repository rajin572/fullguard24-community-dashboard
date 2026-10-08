import Tag from "@/Components/ui/CustomUi/ReuseTag";

interface AuditActionTagProps {
  action: string;
}

const AuditActionTag: React.FC<AuditActionTagProps> = ({ action }) => (
  <Tag className="rounded border border-blue-500/40 bg-blue-500/10 px-2 py-1 text-[9px] font-medium tracking-wide text-blue-300">
    {action}
  </Tag>
);

export default AuditActionTag;
