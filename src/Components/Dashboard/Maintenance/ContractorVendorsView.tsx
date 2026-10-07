import React from "react";
import { Plus, ArrowRight } from "lucide-react";
import { IContractorVendorItem } from "@/types";

interface ContractorVendorsViewProps {
  vendors: IContractorVendorItem[];
  onAddVendor: () => void;
  onContactDispatch?: (vendor: IContractorVendorItem) => void;
}

const ContractorVendorsView: React.FC<ContractorVendorsViewProps> = ({
  vendors,
  onAddVendor,
  onContactDispatch,
}) => {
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

        <button
          type="button"
          onClick={onAddVendor}
          className="bg-[#a855f7] hover:bg-[#9333ea] text-white px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-1.5 transition-colors cursor-pointer self-start sm:self-auto shrink-0 shadow-md shadow-purple-950/30"
        >
          <Plus className="size-4 stroke-[2.5]" />
          <span>Add New Vendor</span>
        </button>
      </div>

      {/* 2x2 Vendor Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {vendors.map((vendor) => (
          <div
            key={vendor._id}
            className="bg-[#0c1322] border border-white/10 rounded-2xl p-5 sm:p-6 flex flex-col justify-between shadow-sm hover:border-white/20 transition-colors"
          >
            <div>
              {/* Company Title & Category */}
              <div>
                <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">
                  {vendor.companyName}
                </h3>
                <p className="text-xs font-semibold text-[#c084fc] mt-1">
                  {vendor.serviceCategory}
                </p>
              </div>

              {/* Vendor Metadata Rows */}
              <div className="mt-5 space-y-2.5 text-xs sm:text-sm border-t border-white/5 pt-4">
                <div className="flex items-start justify-between gap-4">
                  <span className="text-[#9fb3cf] shrink-0">Primary Contact:</span>
                  <span className="text-white font-medium text-right">
                    {vendor.primaryContact}
                  </span>
                </div>

                <div className="flex items-start justify-between gap-4">
                  <span className="text-[#9fb3cf] shrink-0">Phone:</span>
                  <span className="text-white font-medium text-right">
                    {vendor.phone}
                  </span>
                </div>

                <div className="flex items-start justify-between gap-4">
                  <span className="text-[#9fb3cf] shrink-0">Email:</span>
                  <span className="text-[#9fb3cf] text-right font-mono text-xs">
                    {vendor.email}
                  </span>
                </div>

                <div className="flex items-start justify-between gap-4">
                  <span className="text-[#9fb3cf] shrink-0">Active Work Orders:</span>
                  <span className="text-[#38bdf8] font-bold text-right text-sm">
                    {vendor.activeWorkOrders}
                  </span>
                </div>
              </div>
            </div>

            {/* Card Footer: Status & Contact Dispatch link */}
            <div className="flex items-center justify-between pt-5 border-t border-white/5 mt-5">
              <span className="bg-[#11c186]/15 text-[#11c186] border border-[#11c186]/30 px-3 py-1 rounded-md text-[10px] font-bold tracking-wider uppercase inline-block">
                {vendor.status}
              </span>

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
        ))}
      </div>
    </div>
  );
};

export default ContractorVendorsView;

