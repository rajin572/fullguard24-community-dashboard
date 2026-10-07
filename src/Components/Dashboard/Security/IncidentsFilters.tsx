import React from "react";
import { Search } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/Components/ui/select";

interface IncidentsFiltersProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  selectedCategory: string;
  onCategoryChange: (value: string) => void;
  selectedStatus: string;
  onStatusChange: (value: string) => void;
}

const IncidentsFilters: React.FC<IncidentsFiltersProps> = ({
  searchTerm,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  selectedStatus,
  onStatusChange,
}) => {
  return (
    <div className="bg-[#0c1322] border border-white/10 rounded-2xl p-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 mb-6 shadow-sm">
      {/* Search Input */}
      <div className="relative w-full sm:max-w-md">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-[#9fb3cf]/70" />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search incident, location, reporter..."
          className="w-full bg-[#080d19] border border-white/10 rounded-xl pl-10 pr-4 py-2 text-xs sm:text-sm text-white placeholder:text-[#9fb3cf]/50 focus:outline-none focus:border-[#2061ef] transition-colors"
        />
      </div>

      {/* Filter Dropdowns */}
      <div className="flex items-center gap-3 self-end sm:self-auto flex-wrap">
        <Select value={selectedCategory} onValueChange={onCategoryChange}>
          <SelectTrigger className="w-[170px] bg-[#080d19] border-white/10 text-white rounded-xl text-xs sm:text-sm h-9">
            <SelectValue placeholder="All Categories" />
          </SelectTrigger>
          <SelectContent className="bg-[#10192c] border-white/10 text-white">
            <SelectItem value="ALL">All Categories</SelectItem>
            <SelectItem value="Suspicious Vehicle">Suspicious Vehicle</SelectItem>
            <SelectItem value="Speeding & Reckless Driving">Speeding &amp; Reckless Driving</SelectItem>
            <SelectItem value="Noise Disturbance">Noise Disturbance</SelectItem>
            <SelectItem value="Trespassing">Trespassing</SelectItem>
            <SelectItem value="Property Damage">Property Damage</SelectItem>
          </SelectContent>
        </Select>

        <Select value={selectedStatus} onValueChange={onStatusChange}>
          <SelectTrigger className="w-[150px] bg-[#080d19] border-white/10 text-white rounded-xl text-xs sm:text-sm h-9">
            <SelectValue placeholder="All Statuses" />
          </SelectTrigger>
          <SelectContent className="bg-[#10192c] border-white/10 text-white">
            <SelectItem value="ALL">All Statuses</SelectItem>
            <SelectItem value="INVESTIGATING">INVESTIGATING</SelectItem>
            <SelectItem value="PATROL DISPATCHED">PATROL DISPATCHED</SelectItem>
            <SelectItem value="RESOLVED">RESOLVED</SelectItem>
            <SelectItem value="REPORTED">REPORTED</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
};

export default IncidentsFilters;

