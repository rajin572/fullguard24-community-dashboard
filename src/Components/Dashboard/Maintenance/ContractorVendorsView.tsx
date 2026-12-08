import React from "react";
import { Plus, ArrowRight } from "lucide-react";
import { IVendor } from "@/types";
import { Skeleton } from "@/Components/ui/skeleton";
import { Switch } from "@/Components/ui/switch";
import { cn } from "@/lib/utils";
import { useCanManage } from "@/hooks/usePermissions";

interface ContractorVendorsViewProps {
  vendors: IVendor[];
  isLoading?: boolean;
  isFetching?: boolean;
  errorMessage?: string | null;
  togglingId?: number | null;
  onAddVendor: () => void;
  onToggleStatus: (vendor: IVendor) => void;
  onContactDispatch?: (vendor: IVendor) => void;
}

const StateBox = ({ children, tone = "muted" }: { children: React.ReactNode; tone?: "muted" | "error" }) => (
  <div
    className={
      tone === "error"
        ? "rounded-2xl border border-red-500/30 bg-red-500/5 p-6 text-center text-sm text-red-300"
        : "rounded-2xl border border-white/10 bg-[#0c1322] p-6 text-center text-sm text-[#9fb3cf]"
    }
  >
    {children}
  </div>
);

const ContractorVendorsView: React.FC<ContractorVendorsViewProps> = ({
  vendors,
  isLoading,
  isFetching,
  errorMessage,
  togglingId,
  onAddVendor,
  onToggleStatus,
  onContactDispatch,
}) => {
  const canManage = useCanManage();
  const renderVendors = () => {
    if (isLoading) {
      return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <Skeleton key={index} className="h-[290px] rounded-2xl bg-white/5" />
          ))}
        </div>
      );
    }
    if (errorMessage) {
      return <StateBox tone="error">{errorMessage}</StateBox>;
    }
    if (vendors.length === 0) {
      return <StateBox>No vendors yet. Use "Add New Vendor" to add the first one.</StateBox>;
    }

    return (
      <div
        className={cn(
          "grid grid-cols-1 md:grid-cols-2 gap-4 transition-opacity",
          isFetching && "opacity-60"
        )}
      >
        {vendors.map((vendor) => {
          const isActive = vendor.status === "active";
          return (
            <div
              key={vendor.id}
              className="bg-[#0c1322] border border-white/10 rounded-2xl p-5 sm:p-6 flex flex-col justify-between shadow-sm hover:border-white/20 transition-colors"
            >
              <div>
                {/* Company Title & Category */}
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">
                    {vendor.company_name}
                  </h3>
                  <p className="text-xs font-semibold text-[#c084fc] mt-1">
                    {vendor.service_category}
                  </p>
                </div>

                {/* Vendor Metadata Rows */}
                <div className="mt-5 space-y-2.5 text-xs sm:text-sm border-t border-white/5 pt-4">
                  <div className="flex items-start justify-between gap-4">
                    <span className="text-[#9fb3cf] shrink-0">Primary Contact:</span>
                    <span className="text-white font-medium text-right">
                      {vendor.contact_person}
                    </span>
                  </div>

                  <div className="flex items-start justify-between gap-4">
                    <span className="text-[#9fb3cf] shrink-0">Phone:</span>
                    <span className="text-white font-medium text-right">{vendor.phone}</span>
                  </div>

                  <div className="flex items-start justify-between gap-4">
                    <span className="text-[#9fb3cf] shrink-0">Email:</span>
                    <span className="text-[#9fb3cf] text-right font-mono text-xs break-all">
                      {vendor.email}
                    </span>
                  </div>

                  <div className="flex items-start justify-between gap-4">
                    <span className="text-[#9fb3cf] shrink-0">Active Work Orders:</span>
                    <span className="text-[#38bdf8] font-bold text-right text-sm">
                      {vendor.active_work_orders_count}
                    </span>
                  </div>
                </div>
              </div>

              {/* Card Footer: Status toggle & Contact Dispatch link */}
              <div className="flex items-center justify-between pt-5 border-t border-white/5 mt-5">
                <div className="flex items-center gap-2.5">
                  <span
                    className={cn(
                      "px-3 py-1 rounded-md text-[10px] font-bold tracking-wider uppercase inline-block border",
                      isActive
                        ? "bg-[#11c186]/15 text-[#11c186] border-[#11c186]/30"
                        : "bg-white/5 text-[#9fb3cf] border-white/10"
                    )}
                  >
                    {isActive ? "On-Contract Active" : "Inactive"}
                  </span>
                  {canManage && (
                    <Switch
                      checked={isActive}
                      disabled={togglingId === vendor.id}
                      onCheckedChange={() => onToggleStatus(vendor)}
                      aria-label={isActive ? "Deactivate vendor" : "Activate vendor"}
                      className="cursor-pointer data-[state=checked]:bg-[#11c186] data-[state=unchecked]:bg-white/15"
                    />
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => onContactDispatch?.(vendor)}
                  className="text-xs font-semibold text-[#38bdf8] hover:text-[#60a5fa] hover:underline flex items-center gap-1 transition-colors cursor-pointer"
                >
                  <span>Contact Dispatch</span>
                  <ArrowRight className="size-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Top Banner Card */}
      <div className="bg-[#0c1322] border border-white/10 rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
        <div>
          <h2 className="text-base sm:text-lg font-bold text-white tracking-tight">
            On-Contract Trade Vendors &amp; Service Providers
          </h2>
          <p className="text-xs sm:text-sm text-[#9fb3cf] mt-1">
            Vetted electrical, plumbing, grounds, and gate automation contractors.
          </p>
        </div>

        {canManage && (
          <button
            type="button"
            onClick={onAddVendor}
            className="bg-[#a855f7] hover:bg-[#9333ea] text-white px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-1.5 transition-colors cursor-pointer self-start sm:self-auto shrink-0 shadow-md shadow-purple-950/30"
          >
            <Plus className="size-4 stroke-[2.5]" />
            <span>Add New Vendor</span>
          </button>
        )}
      </div>

      {renderVendors()}
    </div>
  );
};

export default ContractorVendorsView;
