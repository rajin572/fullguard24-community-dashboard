import React, { useState } from "react";
import { Plus } from "lucide-react";
import { IAmenity } from "@/types";
import ReuseSearchInput from "@/Components/ui/CustomUi/ReuseForm/ReuseSearchInput";
import ReuseFilterSelect from "@/Components/ui/CustomUi/ReuseForm/ReuseFilterSelect";
import ReusablePagination from "@/Components/ui/CustomUi/ReusablePagination";
import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";
import {
  useGetAmenitiesQuery,
  useGetAmenityCategoriesQuery,
} from "@/redux/features/amenity/amenityApi";
import { MAX_PAGE_LIMIT } from "@/utils/authSession";
import AmenityCard from "./AmenityCard";
import { AMENITY_STATUS_FILTER_OPTIONS } from "./amenityConstants";
import { useCanManage } from "@/hooks/usePermissions";

interface AmenitiesDirectoryViewProps {
  onOpenCreate: () => void;
  onViewDetails: (amenity: IAmenity) => void;
  onEdit: (amenity: IAmenity) => void;
  onToggleStatus: (amenity: IAmenity) => void;
}

const AmenitiesDirectoryView: React.FC<AmenitiesDirectoryViewProps> = ({
  onOpenCreate,
  onViewDetails,
  onEdit,
  onToggleStatus,
}) => {
  const canManage = useCanManage();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("ALL");
  const [status, setStatus] = useState("ALL");
  const [page, setPage] = useState(1);

  // GET /v1/amenity-categories (filter options only)
  const { data: categoriesData } = useGetAmenityCategoriesQuery();
  const categoryOptions = [
    { label: "All Categories", value: "ALL" },
    ...(categoriesData?.data ?? []).map((item) => ({ label: item, value: item })),
  ];

  // GET /v1/amenities
  const { data, isFetching, isError } = useGetAmenitiesQuery(
    {
      page,
      per_page: MAX_PAGE_LIMIT,
      search: search || undefined,
      category: category !== "ALL" ? category : undefined,
      status: status === "active" || status === "inactive" ? status : undefined,
    },
    { refetchOnMountOrArgChange: true }
  );
  const amenities = data?.data?.data ?? [];
  const total = data?.data?.total ?? 0;

  const changeFilter = (setter: (value: string) => void) => (value: string) => {
    setter(value);
    setPage(1);
  };

  const renderList = () => {
    if (isFetching) {
      return (
        <div className="py-20 flex justify-center">
          <SpinLoader />
        </div>
      );
    }
    if (isError) {
      return (
        <div className="py-16 text-center text-sm text-red-300 rounded-2xl border border-white/5 bg-[#0f172a]/40">
          Couldn't load amenities. Please try again.
        </div>
      );
    }
    if (amenities.length === 0) {
      return (
        <div className="py-16 text-center text-sm text-[#94a3b8] rounded-2xl border border-white/5 bg-[#0f172a]/40">
          No amenities found.
        </div>
      );
    }
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {amenities.map((amenity) => (
          <AmenityCard
            key={amenity.id}
            amenity={amenity}
            onViewDetails={onViewDetails}
            onEdit={onEdit}
            onToggleStatus={onToggleStatus}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="space-y-5">
      <div className="bg-[#0c1322] border border-white/10 rounded-2xl p-4 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 shadow-sm">
        <div className="flex flex-wrap items-center gap-3 flex-1">
          <div className="w-full sm:w-80">
            <ReuseSearchInput placeholder="Search amenity name, location..." setSearch={setSearch} setPage={setPage} />
          </div>
          <div className="w-44">
            <ReuseFilterSelect
              value={category}
              onChange={changeFilter(setCategory)}
              options={categoryOptions}
              placeholder="All Categories"
            />
          </div>
          <div className="w-40">
            <ReuseFilterSelect
              value={status}
              onChange={changeFilter(setStatus)}
              options={AMENITY_STATUS_FILTER_OPTIONS}
              placeholder="All Statuses"
            />
          </div>
        </div>

        <div className="flex items-center gap-4 shrink-0 self-end lg:self-auto">
          <span className="text-xs text-[#9fb3cf] font-medium">
            {total} {total === 1 ? "amenity" : "amenities"}
          </span>
          {canManage && (
            <button
              type="button"
              onClick={onOpenCreate}
              className="px-4 py-2 rounded-xl bg-[#2061ef] hover:bg-[#1b52cb] text-white text-xs sm:text-sm font-semibold flex items-center gap-2 shadow-md transition-all cursor-pointer"
            >
              <Plus className="size-4 stroke-[2.5]" />
              Create Amenity
            </button>
          )}
        </div>
      </div>

      {renderList()}

      {total > MAX_PAGE_LIMIT && (
        <ReusablePagination currentPage={page} setCurrentPage={setPage} limit={MAX_PAGE_LIMIT} total={total} />
      )}
    </div>
  );
};

export default AmenitiesDirectoryView;
