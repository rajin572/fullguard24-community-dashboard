import React from "react";
import { Wrench } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";
import usePermissions from "@/hooks/usePermissions";

export type MaintenanceHeaderTab = "work-orders" | "vendors";

interface MaintenanceHeaderProps {
  activeTab?: MaintenanceHeaderTab;
  onTabChange?: (tab: MaintenanceHeaderTab) => void;
  /** Totals from the API; left out until they load. */
  workOrdersCount?: number;
  vendorsCount?: number;
}

const MaintenanceHeader: React.FC<MaintenanceHeaderProps> = ({
  activeTab = "work-orders",
  onTabChange,
  workOrdersCount,
  vendorsCount,
}) => {
  const navigate = useNavigate();
  const { canViewPath } = usePermissions();

  const handleTabClick = (tab: MaintenanceHeaderTab) => {
    onTabChange?.(tab);
    if (tab === "work-orders") {
      navigate("/admin/maintenance/work-orders");
    } else if (tab === "vendors") {
      navigate("/admin/maintenance/contractor-vendors");
    }
  };

  return (
    <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 pb-2">
      {/* Title & Subtitle with purple wrench icon */}
      <div className="flex items-start gap-3">
        <div className="p-1 text-[#c084fc] shrink-0 mt-0.5">
          <Wrench className="size-6 sm:size-7 stroke-[2.2]" />
        </div>
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            Facilities Maintenance &amp; Contractor SLAs
          </h1>
          <p className="text-xs sm:text-sm text-[#9fb3cf] mt-0.5">
            Work order triage, contracted trade vendors, and SLA turnaround compliance.
          </p>
        </div>
      </div>

      {/* Top Module Tabs */}
      <div className="flex items-center gap-1.5 self-start xl:self-auto bg-[#0a101f]/80 p-1 rounded-xl border border-white/5">
        {canViewPath("maintenance/work-orders") && (
          <button
            type="button"
            onClick={() => handleTabClick("work-orders")}
            className={cn(
              "px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer",
              activeTab === "work-orders"
                ? "bg-[#2061ef] text-white shadow-md"
                : "text-[#9fb3cf] hover:text-white hover:bg-white/5"
            )}
          >
            Work Orders{workOrdersCount !== undefined && ` (${workOrdersCount})`}
          </button>
        )}

        {canViewPath("maintenance/contractor-vendors") && (
          <button
            type="button"
            onClick={() => handleTabClick("vendors")}
            className={cn(
              "px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all cursor-pointer",
              activeTab === "vendors"
                ? "bg-[#2061ef] text-white shadow-md"
                : "text-[#9fb3cf] hover:text-white hover:bg-white/5"
            )}
          >
            Contractor Vendors{vendorsCount !== undefined && ` (${vendorsCount})`}
          </button>
        )}

      </div>
    </div>
  );
};

export default MaintenanceHeader;

