import React, { useState } from "react";
import { X } from "lucide-react";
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
  onRecordPayment: (booking: IAmenityBooking) => void;
}

const BookingsReservationsView: React.FC<BookingsReservationsViewProps> = ({ onReview, onRecordPayment }) => {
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
        onRecordPayment={onRecordPayment}
      />
    );
  };

  return (
    <div className="space-y-4">
      <div className="bg-[#0c1322] border border-white/10 rounded-2xl p-4 grid grid-cols-1 gap-4 sm:grid-cols-3 shadow-sm mb-6">
        <ReuseSearchInput placeholder="Filter resident, lot..." setSearch={setSearch} setPage={setPage} />
        <ReuseFilterSelect
          value={status}
          onChange={(value) => {
            setStatus(value);
            setPage(1);
          }}
          options={BOOKING_STATUS_FILTER_OPTIONS}
          placeholder="All Booking Statuses"
        />
        <div className="relative">
          <Input
            type="date"
            aria-label="Booking date"
            value={date}
            onChange={(e) => {
              setDate(e.target.value);
              setPage(1);
            }}
            className="bg-[#080d19] border-white/10 text-white text-xs sm:text-sm h-9 sm:h-10 px-3.5 rounded-xl cursor-pointer justify-center text-center"
          />
          {date && (
            <button
              type="button"
              aria-label="Clear date"
              onClick={() => {
                setDate("");
                setPage(1);
              }}
              className="absolute right-10 top-1/2 -translate-y-1/2 grid size-5 place-items-center rounded-full text-[#94a3b8] hover:bg-white/10 hover:text-white cursor-pointer"
            >
              <X className="size-3.5" />
            </button>
          )}
        </div>
      </div>

      {renderTable()}
    </div>
  );
};

export default BookingsReservationsView;
