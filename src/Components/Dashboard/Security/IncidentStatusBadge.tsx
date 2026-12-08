import { IncidentStatus } from "@/types";
import { cn } from "@/lib/utils";
import { INCIDENT_STATUS_CONFIG } from "./securityConstants";

const IncidentStatusBadge: React.FC<{ status: IncidentStatus }> = ({ status }) => {
  const config = INCIDENT_STATUS_CONFIG[status];
  return (
    <span
      className={cn(
        "px-3 py-1 rounded-md text-[10px] font-bold tracking-wider uppercase inline-block border",
        config?.className ?? "bg-white/5 text-[#9fb3cf] border-white/10"
      )}
    >
      {config?.label ?? status}
    </span>
  );
};

export default IncidentStatusBadge;
