import React, { useState } from "react";
import { IAmenityBooking, AmenityBookingStatus } from "@/types";
import ReuseSearchInput from "@/Components/ui/CustomUi/ReuseForm/ReuseSearchInput";
import ReuseFilterSelect from "@/Components/ui/CustomUi/ReuseForm/ReuseFilterSelect";
import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";
import { Input } from "@/Components/ui/input";
import { useGetAmenityBookingsQuery } from "@/redux/features/amenity/amenityApi";
import { MAX_PAGE_LIMIT } from "@/utils/authSession";
import BookingsReservationsTable from "./BookingsReservationsTable";
import { BOOKING_STATUS_CONFIG, BOOKING_STATUS_FILTER_OPTIONS } from "./amenityConstants";

interface BookingsReservationsViewProps {
  onReview: (booking: IAmenityBooking) => void;
}

const BookingsReservationsView: React.FC<BookingsReservationsViewProps> = ({ onReview }) => {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("ALL");
  const [date, setDate] = useState("");
  const [page, setPage] = useState(1);

  // GET /v1/booking-and-reservations
  const { data, isFetching, isError } = useGetAmenityBookingsQuery(
    {
      page,
      per_page: MAX_PAGE_LIMIT,
      search: search || undefined,
      booking_status: status in BOOKING_STATUS_CONFIG ? (status as AmenityBookingStatus) : undefined,
      date: date || undefined,
    },
    { refetchOnMountOrArgChange: true }
  );
  const bookings = data?.data?.data ?? [];
  const total = data?.data?.total ?? 0;

  const renderTable = () => {
    if (isFetching) {
      return (
        <div className="py-20 flex justify-center">
          <SpinLoader />
        </div>
      );
    }
    if (isError) {
      return <div className="py-16 text-center text-sm text-red-300">Couldn't load bookings. Please try again.</div>;
    }
    return (
      <BookingsReservationsTable
        data={bookings}
        currentPage={page}
        setCurrentPage={setPage}
        limit={MAX_PAGE_LIMIT}
        total={total}
        onReview={onReview}
      />
    );
  };

  return (
    <div className="space-y-4">
      <div className="bg-[#0c1322] border border-white/10 rounded-2xl p-4 flex flex-wrap items-center gap-3 shadow-sm mb-6">
        <div className="w-full sm:w-72">
          <ReuseSearchInput placeholder="Search resident, lot, amenity..." setSearch={setSearch} setPage={setPage} />
        </div>
        <div className="w-48">
          <ReuseFilterSelect
            value={status}
            onChange={(value) => {
              setStatus(value);
              setPage(1);
            }}
            options={BOOKING_STATUS_FILTER_OPTIONS}
            placeholder="All Booking Statuses"
          />
        </div>
        <div className="w-44">
          <Input
            type="date"
            aria-label="Booking date"
            value={date}
            onChange={(e) => {
              setDate(e.target.value);
              setPage(1);
            }}
            className="bg-[#080d19] border-white/10 text-white text-xs sm:text-sm h-9 sm:h-10 px-3.5 rounded-xl cursor-pointer"
          />
        </div>
        {date && (
          <button
            type="button"
            onClick={() => setDate("")}
            className="text-xs text-[#94a3b8] hover:text-white underline underline-offset-2 cursor-pointer"
          >
            Clear date
          </button>
        )}
      </div>

      {renderTable()}
    </div>
  );
};

export default BookingsReservationsView;
