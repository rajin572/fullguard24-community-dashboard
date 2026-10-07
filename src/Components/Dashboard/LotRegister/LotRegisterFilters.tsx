import React from "react";
import { Plus, Clock } from "lucide-react";
import { Button } from "@/Components/ui/button";
import ReuseSearchInput from "@/Components/ui/CustomUi/ReuseForm/ReuseSearchInput";
import ReuseFilterSelect, { FilterOption } from "@/Components/ui/CustomUi/ReuseForm/ReuseFilterSelect";
import { cn } from "@/lib/utils";

export type LotFilterPill = "all" | "verified" | "pending" | "arrears" | "tenants";

interface LotRegisterFiltersProps {
  onSearchChange: (search: string) => void;
  phase: string;
  onPhaseChange: (phase: string) => void;
  activePill: LotFilterPill;
  onPillChange: (pill: LotFilterPill) => void;
  onAddClick: () => void;
  totalLotsCount?: number;
  pendingCount?: number;
  arrearsCount?: number;
}

const PHASE_OPTIONS: FilterOption[] = [
  { value: "all", label: "All Phases (1, 2 & 3)" },
  { value: "Phase 1", label: "Phase 1" },
  { value: "Phase 2", label: "Phase 2" },
  { value: "Phase 3", label: "Phase 3" },
];

const LotRegisterFilters: React.FC<LotRegisterFiltersProps> = ({
  onSearchChange,
  phase,
  onPhaseChange,
  activePill,
  onPillChange,
  onAddClick,
  totalLotsCount = 10,
  pendingCount = 3,
  arrearsCount = 2,
}) => {
  return (
    <div className="bg-[#0c1322] border border-white/10 rounded-2xl p-4 sm:p-5 space-y-4 shadow-xl">
      {/* Top search, phase select, and Add Lot button */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3">
        <div className="flex-1">
          <ReuseSearchInput
            placeholder="Search lot number, resident name, street, phone, or RFID tag..."
            setSearch={onSearchChange}
            className="w-full"
            inputClassName="bg-[#070c18]! border-white/10! text-white! placeholder:text-gray-500! rounded-xl! py-5! h-11! text-xs sm:text-sm focus:border-[#2061ef]!"
          />
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-gray-400 whitespace-nowrap hidden sm:inline">
              Phase:
            </span>
            <ReuseFilterSelect
              options={PHASE_OPTIONS}
              value={phase}
              onChange={onPhaseChange}
              placeholder="All Phases (1, 2 & 3)"
              triggerClassName="h-11! bg-[#070c18]! border border-white/10! text-white! rounded-xl! text-xs sm:text-sm min-w-[190px] hover:bg-[#0c162d]! focus:ring-0! focus:border-[#2061ef]!"
              contentClassName="bg-[#0c1322]! border-white/10! text-white!"
            />
          </div>

          <Button
            type="button"
            onClick={onAddClick}
            className="bg-[#11c186] hover:bg-[#0ea873] text-white font-semibold text-xs sm:text-sm h-11 px-5 rounded-xl cursor-pointer flex items-center gap-1.5 shadow-md shrink-0 border-0"
          >
            <Plus className="size-4 stroke-[2.5]" />
            <span>Add Lot</span>
          </Button>
        </div>
      </div>

      {/* Secondary filter pill buttons */}
      <div className="flex flex-wrap items-center gap-2 pt-0.5">
        <button
          type="button"
          onClick={() => onPillChange("all")}
          className={cn(
            "px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all cursor-pointer",
            activePill === "all"
              ? "bg-[#2061ef] text-white shadow-sm"
              : "bg-[#070c18] border border-white/10 text-gray-400 hover:text-white hover:bg-white/5"
          )}
        >
          All Lots ({totalLotsCount})
        </button>

        <button
          type="button"
          onClick={() => onPillChange("verified")}
          className={cn(
            "px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all cursor-pointer",
            activePill === "verified"
              ? "bg-[#2061ef] text-white shadow-sm"
              : "bg-[#070c18] border border-white/10 text-gray-400 hover:text-white hover:bg-white/5"
          )}
        >
          Verified Lots
        </button>

        <button
          type="button"
          onClick={() => onPillChange("pending")}
          className={cn(
            "px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all flex items-center gap-1.5 cursor-pointer",
            activePill === "pending"
              ? "bg-[#2061ef] text-white shadow-sm"
              : "bg-[#070c18] border border-white/10 text-[#ffa500] hover:text-[#ffb733] hover:bg-white/5"
          )}
        >
          <Clock className="size-3.5" />
          <span>Pending Verification ({pendingCount})</span>
        </button>

        <button
          type="button"
          onClick={() => onPillChange("arrears")}
          className={cn(
            "px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all cursor-pointer",
            activePill === "arrears"
              ? "bg-[#2061ef] text-white shadow-sm"
              : "bg-[#070c18] border border-white/10 text-gray-400 hover:text-white hover:bg-white/5"
          )}
        >
          In Dues Arrears ({arrearsCount})
        </button>

        <button
          type="button"
          onClick={() => onPillChange("tenants")}
          className={cn(
            "px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all cursor-pointer",
            activePill === "tenants"
              ? "bg-[#2061ef] text-white shadow-sm"
              : "bg-[#070c18] border border-white/10 text-gray-400 hover:text-white hover:bg-white/5"
          )}
        >
          Tenants
        </button>
      </div>
    </div>
  );
};

export default LotRegisterFilters;

