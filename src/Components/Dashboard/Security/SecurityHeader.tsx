import React from "react";
import { Shield } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";
import usePermissions from "@/hooks/usePermissions";

export type SecurityHeaderTab = "incidents" | "sos" | "overview";

interface SecurityHeaderProps {
  activeTab?: SecurityHeaderTab;
  onTabChange?: (tab: SecurityHeaderTab) => void;
  incidentsCount?: number;
}

const SecurityHeader: React.FC<SecurityHeaderProps> = ({
  activeTab = "incidents",
  onTabChange,
  incidentsCount = 0,
}) => {
  const navigate = useNavigate();
  const { canViewPath } = usePermissions();

  const handleTabClick = (tab: SecurityHeaderTab) => {
    onTabChange?.(tab);
    if (tab === "incidents") {
      navigate("/admin/security-incidents");
    } else if (tab === "sos") {
      navigate("/admin/security-incidents/sos");
    } else if (tab === "overview") {
      navigate("/admin/security-incidents/overview");
    }
  };

  return (
    <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 pb-2">
      {/* Title & Subtitle with blue shield icon */}
      <div className="flex items-start gap-3">
        <div className="p-1 text-[#2061ef] shrink-0 mt-0.5">
          <Shield className="size-6 sm:size-7 stroke-[2.2]" />
        </div>
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            Community Security &amp; Incident Governance
          </h1>
          <p className="text-xs sm:text-sm text-[#9fb3cf] mt-0.5">
            Estate-level incident triage, authorized resident SOS records, and gate perimeter status.
          </p>
        </div>
      </div>

      {/* Top Module Tabs */}
      <div className="flex items-center gap-1.5 self-start xl:self-auto bg-[#0a101f]/80 p-1 rounded-xl border border-white/5">
        {canViewPath("security-incidents/incidents") && (
          <button
            type="button"
            onClick={() => handleTabClick("incidents")}
            className={cn(
              "px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer",
              activeTab === "incidents"
                ? "bg-[#2061ef] text-white shadow-md"
                : "text-[#9fb3cf] hover:text-white hover:bg-white/5"
            )}
          >
            Incidents ({incidentsCount})
          </button>
        )}

        {canViewPath("security-incidents/sos") && (
          <button
            type="button"
            onClick={() => handleTabClick("sos")}
            className={cn(
              "px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all cursor-pointer",
              activeTab === "sos"
                ? "bg-[#2061ef] text-white shadow-md"
                : "text-[#9fb3cf] hover:text-white hover:bg-white/5"
            )}
          >
            Resident SOS Alerts
          </button>
        )}

        {canViewPath("security-incidents/overview") && (
          <button
            type="button"
            onClick={() => handleTabClick("overview")}
            className={cn(
              "px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all cursor-pointer",
              activeTab === "overview"
                ? "bg-[#2061ef] text-white shadow-md"
                : "text-[#9fb3cf] hover:text-white hover:bg-white/5"
            )}
          >
            Security Overview
          </button>
        )}
      </div>
    </div>
  );
};

export default SecurityHeader;

