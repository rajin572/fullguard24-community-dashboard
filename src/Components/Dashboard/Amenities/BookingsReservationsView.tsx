import React from "react";
import BookingsReservationsTable from "./BookingsReservationsTable";
import { IAmenityReservationItem } from "@/types";
import ReuseSearchInput from "@/Components/ui/CustomUi/ReuseForm/ReuseSearchInput";
import ReuseFilterSelect from "@/Components/ui/CustomUi/ReuseForm/ReuseFilterSelect";
import { Input } from "@/Components/ui/input";

interface BookingsReservationsViewProps {
  reservations: IAmenityReservationItem[];
  searchTerm: string;
  setSearchTerm: React.Dispatch<React.SetStateAction<string>>;
  selectedStatus: string;
  setSelectedStatus: (val: string) => void;
  selectedDate: string;
  setSelectedDate: (val: string) => void;
  currentPage: number;
  setCurrentPage: (page: number) => void;
  onReview: (reservation: IAmenityReservationItem) => void;
}

const STATUS_FILTER_OPTIONS = [
  { label: "All Booking Statuses", value: "ALL" },
  { label: "CONFIRMED", value: "CONFIRMED" },
  { label: "UPCOMING", value: "UPCOMING" },
  { label: "PENDING APPROVAL", value: "PENDING APPROVAL" },
  { label: "COMPLETED", value: "COMPLETED" },
  { label: "CANCELLED", value: "CANCELLED" },
];

const BookingsReservationsView: React.FC<BookingsReservationsViewProps> = ({
  reservations,
  setSearchTerm,
  selectedStatus,
  setSelectedStatus,
  selectedDate,
  setSelectedDate,
  currentPage,
  setCurrentPage,
  onReview,
}) => {
  return (
    <div className="space-y-4">
      {/* Filter toolbar */}
      <div className="bg-[#0c1322] border border-white/10 rounded-2xl p-4 flex flex-wrap items-center gap-3 shadow-sm mb-6">
        <div className="w-full sm:w-72">
          <ReuseSearchInput
            placeholder="Filter resident, lot..."
            setSearch={setSearchTerm}
          />
        </div>


        <div className="w-48">
          <ReuseFilterSelect
            value={selectedStatus}
            onChange={setSelectedStatus}
            options={STATUS_FILTER_OPTIONS}
            placeholder="All Booking Statuses"
          />
        </div>

        <div className="w-44">
          <Input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="bg-[#080d19] border-white/10 text-white text-xs sm:text-sm h-9 sm:h-10 px-3.5 rounded-xl cursor-pointer"
            placeholder="MM/DD/YYYY"
          />
        </div>
      </div>

      {/* Table */}
      <BookingsReservationsTable
        data={reservations}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        limit={10}
        total={reservations.length}
        onReview={onReview}
      />
    </div>
  );
};

export default BookingsReservationsView;

