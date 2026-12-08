import React from "react";
import ReuseSearchInput from "@/Components/ui/CustomUi/ReuseForm/ReuseSearchInput";
import ReuseFilterSelect from "@/Components/ui/CustomUi/ReuseForm/ReuseFilterSelect";
import { IIncidentCounts } from "@/types";
import { incidentStatusOptions } from "./securityConstants";

interface IncidentsFiltersProps {
  setSearch: React.Dispatch<React.SetStateAction<string>>;
  setPage: (page: number) => void;
  status: string;
  onStatusChange: (value: string) => void;
  counts?: IIncidentCounts;
}

const IncidentsFilters: React.FC<IncidentsFiltersProps> = ({ setSearch, setPage, status, onStatusChange, counts }) => (
  <div className="bg-[#0c1322] border border-white/10 rounded-2xl p-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 mb-6 shadow-sm">
    <div className="w-full sm:max-w-md">
      <ReuseSearchInput placeholder="Search incident, location, reporter..." setSearch={setSearch} setPage={setPage} />
    </div>
    <div className="w-48 self-end sm:self-auto">
      <ReuseFilterSelect
        value={status}
        onChange={onStatusChange}
        options={incidentStatusOptions(counts)}
        placeholder="All Statuses"
      />
    </div>
  </div>
);

export default IncidentsFilters;
