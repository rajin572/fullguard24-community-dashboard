import React from "react";

interface AmenitiesStatCardsProps {
  totalAmenities?: number;
  activeCount?: number;
  pendingRequests?: number;
  upcomingConfirmed?: number;
}

const AmenitiesStatCards: React.FC<AmenitiesStatCardsProps> = ({
  totalAmenities = 7,
  activeCount = 7,
  pendingRequests = 2,
  upcomingConfirmed = 4,
}) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {/* TOTAL AMENITIES */}
      <div className="rounded-2xl border border-white/5 bg-[#0f172a]/60 backdrop-blur-md p-5 flex flex-col justify-between">
        <span className="text-[11px] font-bold tracking-wider uppercase text-[#94a3b8]">
          TOTAL AMENITIES
        </span>
        <div className="mt-2.5">
          <div className="text-3xl font-extrabold text-white">
            {totalAmenities}
          </div>
          <div className="text-xs font-semibold text-[#10b981] mt-1">
            {activeCount} Active &amp; Bookable
          </div>
        </div>
      </div>

      {/* PENDING RESIDENT REQUESTS */}
      <div className="rounded-2xl border border-white/5 bg-[#0f172a]/60 backdrop-blur-md p-5 flex flex-col justify-between">
        <span className="text-[11px] font-bold tracking-wider uppercase text-[#94a3b8]">
          PENDING RESIDENT REQUESTS
        </span>
        <div className="mt-2.5">
          <div className="text-3xl font-extrabold text-[#f59e0b]">
            {pendingRequests}
          </div>
          <div className="text-xs text-[#94a3b8] mt-1">
            Awaiting Property Manager approval
          </div>
        </div>
      </div>

      {/* UPCOMING CONFIRMED */}
      <div className="rounded-2xl border border-white/5 bg-[#0f172a]/60 backdrop-blur-md p-5 flex flex-col justify-between">
        <span className="text-[11px] font-bold tracking-wider uppercase text-[#94a3b8]">
          UPCOMING CONFIRMED
        </span>
        <div className="mt-2.5">
          <div className="text-3xl font-extrabold text-[#34d399]">
            {upcomingConfirmed}
          </div>
          <div className="text-xs text-[#94a3b8] mt-1">
            Scheduled in calendar
          </div>
        </div>
      </div>

      {/* RESIDENT APP BOOKING FLOW */}
      <div className="rounded-2xl border border-white/5 bg-[#0f172a]/60 backdrop-blur-md p-5 flex flex-col justify-between">
        <span className="text-[11px] font-bold tracking-wider uppercase text-[#94a3b8]">
          RESIDENT APP BOOKING FLOW
        </span>
        <div className="mt-2.5">
          <div className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            Active for Residents
          </div>
          <div className="text-xs text-[#94a3b8] mt-1">
            Reservations made via Resident Mobile App
          </div>
        </div>
      </div>
    </div>
  );
};

export default AmenitiesStatCards;

