import React from "react";
import { Skeleton } from "@/Components/ui/skeleton";
import { useGetAmenityCountQuery } from "@/redux/features/amenity/amenityApi";

const CARD_CLASS = "rounded-2xl border border-white/5 bg-[#0f172a]/60 backdrop-blur-md p-5 flex flex-col justify-between";

const AmenitiesStatCards: React.FC = () => {
  // GET /v1/amenity-count
  const { data, isLoading } = useGetAmenityCountQuery();
  const count = data?.data;

  const value = (amount: number | undefined, className: string) =>
    isLoading ? (
      <Skeleton className="h-9 w-14 bg-white/5" />
    ) : (
      <div className={`text-3xl font-extrabold ${className}`}>{amount ?? 0}</div>
    );

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <div className={CARD_CLASS}>
        <span className="text-[11px] font-bold tracking-wider uppercase text-[#94a3b8]">TOTAL AMENITIES</span>
        <div className="mt-2.5">
          {value(count?.total_amenity, "text-white")}
          <div className="text-xs font-semibold text-[#10b981] mt-1">
            {count?.total_bookable_amenity ?? 0} Active &amp; Bookable
          </div>
        </div>
      </div>

      <div className={CARD_CLASS}>
        <span className="text-[11px] font-bold tracking-wider uppercase text-[#94a3b8]">UPCOMING CONFIRMED</span>
        <div className="mt-2.5">
          {value(count?.upcoming_confirmed, "text-[#34d399]")}
          <div className="text-xs text-[#94a3b8] mt-1">Scheduled in calendar</div>
        </div>
      </div>
    </div>
  );
};

export default AmenitiesStatCards;
