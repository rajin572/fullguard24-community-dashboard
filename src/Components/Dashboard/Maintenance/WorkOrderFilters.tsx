import React from "react";
import { Search, Plus } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/Components/ui/select";

interface WorkOrderFiltersProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  selectedCategory: string;
  onCategoryChange: (value: string) => void;
  selectedStatus: string;
  onStatusChange: (value: string) => void;
  onCreateWorkOrder: () => void;
}

const WorkOrderFilters: React.FC<WorkOrderFiltersProps> = ({
  searchTerm,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  selectedStatus,
  onStatusChange,
  onCreateWorkOrder,
}) => {
  return (
    <div className="bg-[#0c1322] border border-white/10 rounded-2xl p-4 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 mb-6 shadow-sm">
      {/* Search Input */}
      <div className="relative w-full lg:max-w-md">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-[#9fb3cf]/70" />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search ticket title, category, location..."
          className="w-full bg-[#080d19] border border-white/10 rounded-xl pl-10 pr-4 py-2 text-xs sm:text-sm text-white placeholder:text-[#9fb3cf]/50 focus:outline-none focus:border-[#2061ef] transition-colors"
        />
      </div>

      {/* Dropdowns and Create Work Order Button */}
      <div className="flex items-center gap-3 self-end lg:self-auto flex-wrap w-full lg:w-auto justify-end">
        <Select value={selectedCategory} onValueChange={onCategoryChange}>
          <SelectTrigger className="w-[160px] bg-[#080d19] border-white/10 text-white rounded-xl text-xs sm:text-sm h-9">
            <SelectValue placeholder="All Categories" />
          </SelectTrigger>
          <SelectContent className="bg-[#10192c] border-white/10 text-white">
            <SelectItem value="ALL">All Categories</SelectItem>
            <SelectItem value="Street Lighting">Street Lighting</SelectItem>
            <SelectItem value="Gate & Access Barrier">Gate &amp; Access Barrier</SelectItem>
            <SelectItem value="Water & Plumbing">Water &amp; Plumbing</SelectItem>
            <SelectItem value="Electrical">Electrical</SelectItem>
            <SelectItem value="Grounds & Landscaping">Grounds &amp; Landscaping</SelectItem>
          </SelectContent>
        </Select>

        <Select value={selectedStatus} onValueChange={onStatusChange}>
          <SelectTrigger className="w-[140px] bg-[#080d19] border-white/10 text-white rounded-xl text-xs sm:text-sm h-9">
            <SelectValue placeholder="All Statuses" />
          </SelectTrigger>
          <SelectContent className="bg-[#10192c] border-white/10 text-white">
            <SelectItem value="ALL">All Statuses</SelectItem>
            <SelectItem value="IN PROGRESS">IN PROGRESS</SelectItem>
            <SelectItem value="RESOLVED">RESOLVED</SelectItem>
            <SelectItem value="SUBMITTED">SUBMITTED</SelectItem>
          </SelectContent>
        </Select>

        <button
          type="button"
          onClick={onCreateWorkOrder}
          className="bg-[#a855f7] hover:bg-[#9333ea] text-white px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-1.5 transition-colors cursor-pointer shadow-md shadow-purple-950/30"
        >
          <Plus className="size-4 stroke-[2.5]" />
          <span>Create Work Order</span>
        </button>
      </div>
    </div>
  );
};

export default WorkOrderFilters;

