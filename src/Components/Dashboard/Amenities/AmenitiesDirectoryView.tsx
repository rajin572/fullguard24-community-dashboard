import React from "react";
import { Plus } from "lucide-react";
import AmenityCard from "./AmenityCard";
import { IAmenityItem } from "@/types";
import ReuseSearchInput from "@/Components/ui/CustomUi/ReuseForm/ReuseSearchInput";
import ReuseFilterSelect from "@/Components/ui/CustomUi/ReuseForm/ReuseFilterSelect";

interface AmenitiesDirectoryViewProps {
  amenities: IAmenityItem[];
  searchTerm: string;
  setSearchTerm: React.Dispatch<React.SetStateAction<string>>;
  selectedCategory: string;
  setSelectedCategory: (val: string) => void;
  selectedStatus: string;
  setSelectedStatus: (val: string) => void;
  onOpenCreate: () => void;
  onViewDetails: (amenity: IAmenityItem) => void;
  onEdit: (amenity: IAmenityItem) => void;
  onDeactivate: (amenity: IAmenityItem) => void;
}

const CATEGORY_OPTIONS = [
  { label: "All Categories", value: "ALL" },
  { label: "Events & Halls", value: "Events & Halls" },
  { label: "Pool & Aquatics", value: "Pool & Aquatics" },
  { label: "Fitness & Wellness", value: "Fitness & Wellness" },
  { label: "Sports & Courts", value: "Sports & Courts" },
  { label: "Recreation & BBQ", value: "Recreation & BBQ" },
  { label: "Recreation & Parks", value: "Recreation & Parks" },
];

const STATUS_OPTIONS = [
  { label: "All Statuses", value: "ALL" },
  { label: "Active", value: "Active (Available for Residents)" },
  { label: "Partial (Maintenance)", value: "Partial (Maintenance)" },
  { label: "Inactive", value: "Inactive" },
];

const AmenitiesDirectoryView: React.FC<AmenitiesDirectoryViewProps> = ({
  amenities,
  setSearchTerm,
  selectedCategory,
  setSelectedCategory,
  selectedStatus,
  setSelectedStatus,
  onOpenCreate,
  onViewDetails,
  onEdit,
  onDeactivate,
}) => {
  return (
    <div className="space-y-5">
      {/* Search & Filter Toolbar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3 flex-1">
          <div className="w-full sm:w-80">
            <ReuseSearchInput
              placeholder="Search amenity name, location, facilities..."
              setSearch={setSearchTerm}
              className="bg-[#0b1324]! border-white/10"
            />
          </div>

          <div className="w-44">
            <ReuseFilterSelect
              value={selectedCategory}
              onChange={setSelectedCategory}
              options={CATEGORY_OPTIONS}
              placeholder="All Categories"
              className="bg-[#0b1324]! border-white/10"
            />
          </div>

          <div className="w-40">
            <ReuseFilterSelect
              value={selectedStatus}
              onChange={setSelectedStatus}
              options={STATUS_OPTIONS}
              placeholder="All Statuses"
              className="bg-[#0b1324]! border-white/10"
            />
          </div>
        </div>

        <div className="flex items-center gap-4 shrink-0 self-end lg:self-auto">
          <span className="text-xs text-[#94a3b8] font-medium">
            {amenities.length} facilities active
          </span>
          <button
            type="button"
            onClick={onOpenCreate}
            className="px-4 py-2.5 rounded-xl bg-[#2563eb] hover:bg-[#1d4ed8] text-white text-xs sm:text-sm font-semibold flex items-center gap-2 shadow-md transition-all cursor-pointer"
          >
            <Plus className="size-4 stroke-[2.5]" />
            Create Amenity
          </button>
        </div>
      </div>

      {/* Grid of Amenity Cards */}
      {amenities.length === 0 ? (
        <div className="py-16 text-center text-sm text-[#94a3b8] rounded-2xl border border-white/5 bg-[#0f172a]/40">
          No amenities found matching criteria.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {amenities.map((amenity) => (
            <AmenityCard
              key={amenity._id}
              amenity={amenity}
              onViewDetails={onViewDetails}
              onEdit={onEdit}
              onDeactivate={onDeactivate}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default AmenitiesDirectoryView;

