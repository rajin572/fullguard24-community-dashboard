import React from "react";
import { Search } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/Components/ui/select";

interface EmployeesFiltersProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  selectedDepartment: string;
  onDepartmentChange: (value: string) => void;
  selectedType: string;
  onTypeChange: (value: string) => void;
  selectedStatus: string;
  onStatusChange: (value: string) => void;
  selectedPayType: string;
  onPayTypeChange: (value: string) => void;
}

const EmployeesFilters: React.FC<EmployeesFiltersProps> = ({
  searchTerm,
  onSearchChange,
  selectedDepartment,
  onDepartmentChange,
  selectedType,
  onTypeChange,
  selectedStatus,
  onStatusChange,
  selectedPayType,
  onPayTypeChange,
}) => {
  return (
    <div className="bg-[#0c1322] border border-white/10 rounded-2xl p-4 flex flex-col xl:flex-row items-stretch xl:items-center justify-between gap-4 mb-6 shadow-sm">
      {/* Search Input */}
      <div className="relative w-full xl:max-w-md">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-[#9fb3cf]/70" />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search staff name, TRN, NIS, or role..."
          className="w-full bg-[#080d19] border border-white/10 rounded-xl pl-10 pr-4 py-2 text-xs sm:text-sm text-white placeholder:text-[#9fb3cf]/50 focus:outline-none focus:border-[#2061ef] transition-colors"
        />
      </div>

      {/* 4 Filter Dropdowns */}
      <div className="flex items-center gap-2.5 flex-wrap w-full xl:w-auto justify-start xl:justify-end">
        {/* Department Filter */}
        <Select value={selectedDepartment} onValueChange={onDepartmentChange}>
          <SelectTrigger className="w-full sm:w-[155px] bg-[#080d19] border-white/10 text-white rounded-xl text-xs sm:text-sm h-9">
            <SelectValue placeholder="All Departments" />
          </SelectTrigger>
          <SelectContent className="bg-[#10192c] border-white/10 text-white">
            <SelectItem value="ALL">All Departments</SelectItem>
            <SelectItem value="Maintenance">Maintenance</SelectItem>
            <SelectItem value="Grounds & Landscaping">Grounds &amp; Landscaping</SelectItem>
            <SelectItem value="Administrative">Administrative</SelectItem>
            <SelectItem value="Facilities">Facilities</SelectItem>
            <SelectItem value="Security">Security</SelectItem>
          </SelectContent>
        </Select>

        {/* Type Filter */}
        <Select value={selectedType} onValueChange={onTypeChange}>
          <SelectTrigger className="w-full sm:w-[130px] bg-[#080d19] border-white/10 text-white rounded-xl text-xs sm:text-sm h-9">
            <SelectValue placeholder="All Types" />
          </SelectTrigger>
          <SelectContent className="bg-[#10192c] border-white/10 text-white">
            <SelectItem value="ALL">All Types</SelectItem>
            <SelectItem value="Full-Time">Full-Time</SelectItem>
            <SelectItem value="Part-Time">Part-Time</SelectItem>
            <SelectItem value="Contract">Contract</SelectItem>
            <SelectItem value="Casual">Casual</SelectItem>
          </SelectContent>
        </Select>

        {/* Status Filter */}
        <Select value={selectedStatus} onValueChange={onStatusChange}>
          <SelectTrigger className="w-full sm:w-[135px] bg-[#080d19] border-white/10 text-white rounded-xl text-xs sm:text-sm h-9">
            <SelectValue placeholder="All Statuses" />
          </SelectTrigger>
          <SelectContent className="bg-[#10192c] border-white/10 text-white">
            <SelectItem value="ALL">All Statuses</SelectItem>
            <SelectItem value="Active">Active</SelectItem>
            <SelectItem value="On Leave">On Leave</SelectItem>
            <SelectItem value="Suspended">Suspended</SelectItem>
            <SelectItem value="Terminated">Terminated</SelectItem>
          </SelectContent>
        </Select>

        {/* Pay Type Filter */}
        <Select value={selectedPayType} onValueChange={onPayTypeChange}>
          <SelectTrigger className="w-full sm:w-[145px] bg-[#080d19] border-white/10 text-white rounded-xl text-xs sm:text-sm h-9">
            <SelectValue placeholder="All Pay Types" />
          </SelectTrigger>
          <SelectContent className="bg-[#10192c] border-white/10 text-white">
            <SelectItem value="ALL">All Pay Types</SelectItem>
            <SelectItem value="Hourly">Hourly</SelectItem>
            <SelectItem value="Monthly Salary">Monthly Salary</SelectItem>
            <SelectItem value="Bi-Weekly">Bi-Weekly</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
};

export default EmployeesFilters;

