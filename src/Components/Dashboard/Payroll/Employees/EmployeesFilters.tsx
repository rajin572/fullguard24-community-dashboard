import React from "react";
import ReuseSearchInput from "@/Components/ui/CustomUi/ReuseForm/ReuseSearchInput";
import ReuseFilterSelect, { FilterOption } from "@/Components/ui/CustomUi/ReuseForm/ReuseFilterSelect";
import { cn } from "@/lib/utils";
import { PAYROLL_CARD_CLASS } from "../shared/payrollStyles";

export const DEPARTMENT_FILTER_OPTIONS: FilterOption[] = [
  { value: "ALL", label: "All Departments" },
  { value: "Administration", label: "Administration" },
  { value: "Grounds & Landscaping", label: "Grounds & Landscaping" },
  { value: "Facilities & Maintenance", label: "Facilities & Maintenance" },
  { value: "Sanitation & Custodial", label: "Sanitation & Custodial" },
  { value: "Security Operations", label: "Security Operations" },
  { value: "Finance & Accounts", label: "Finance & Accounts" },
];

export const EMPLOYMENT_TYPE_FILTER_OPTIONS: FilterOption[] = [
  { value: "ALL", label: "All Types" },
  { value: "FULL-TIME", label: "Full-time" },
  { value: "PART-TIME", label: "Part-time" },
  { value: "CONTRACT", label: "Contract" },
  { value: "CASUAL", label: "Casual" },
];

export const EMPLOYEE_STATUS_FILTER_OPTIONS: FilterOption[] = [
  { value: "ALL", label: "All Statuses" },
  { value: "ACTIVE", label: "Active" },
  { value: "ON LEAVE", label: "On Leave" },
  { value: "SUSPENDED", label: "Suspended" },
  { value: "TERMINATED", label: "Terminated" },
];

export const PAY_TYPE_FILTER_OPTIONS: FilterOption[] = [
  { value: "ALL", label: "All Pay Types" },
  { value: "Monthly", label: "Monthly" },
  { value: "Hourly", label: "Hourly" },
  { value: "Bi-Weekly", label: "Bi-Weekly" },
];

const TRIGGER_CLASS =
  "h-[31px] sm:h-[31px] min-w-0 w-full rounded-[7px] border-[#2e405c] bg-[#050a1c] px-[8px] sm:px-[8px] text-[10px] sm:text-[10px] text-[#dfe7f2] hover:bg-[#050a1c] [&_svg]:size-3.5 [&_svg]:opacity-100 [&_svg]:text-[#c4cbd7]";

interface EmployeesFiltersProps {
  onSearchChange: (value: string) => void;
  onPageReset?: (page: number) => void;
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
  onSearchChange,
  onPageReset,
  selectedDepartment,
  onDepartmentChange,
  selectedType,
  onTypeChange,
  selectedStatus,
  onStatusChange,
  selectedPayType,
  onPayTypeChange,
}) => (
  <div className={cn(PAYROLL_CARD_CLASS, "flex flex-col gap-[10px] p-3 lg:flex-row lg:items-center")}>
    <ReuseSearchInput
      placeholder="Search by name, Employee ID (e.g. PPV2-EMP-001) or position..."
      setSearch={onSearchChange}
      setPage={onPageReset}
      className="min-w-0 flex-1"
      iconClassName="left-[13px] size-3 text-[#5a708e]"
      inputClassName="h-[31px] sm:h-[31px] rounded-[7px] border-[#2e405c] bg-[#050a1c] pl-[33px] text-[10px]! text-white placeholder:text-[#82848d] focus-visible:ring-0 focus-visible:border-[#00a878]"
    />

    <div className="grid grid-cols-2 gap-[10px] sm:grid-cols-[170px_110px_110px_110px]">
      <ReuseFilterSelect
        options={DEPARTMENT_FILTER_OPTIONS}
        value={selectedDepartment}
        onChange={onDepartmentChange}
        triggerClassName={TRIGGER_CLASS}
      />
      <ReuseFilterSelect
        options={EMPLOYMENT_TYPE_FILTER_OPTIONS}
        value={selectedType}
        onChange={onTypeChange}
        triggerClassName={TRIGGER_CLASS}
      />
      <ReuseFilterSelect
        options={EMPLOYEE_STATUS_FILTER_OPTIONS}
        value={selectedStatus}
        onChange={onStatusChange}
        triggerClassName={TRIGGER_CLASS}
      />
      <ReuseFilterSelect
        options={PAY_TYPE_FILTER_OPTIONS}
        value={selectedPayType}
        onChange={onPayTypeChange}
        triggerClassName={TRIGGER_CLASS}
      />
    </div>
  </div>
);

export default EmployeesFilters;
