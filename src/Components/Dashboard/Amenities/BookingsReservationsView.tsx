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
  selectedAmenity: string;
  setSelectedAmenity: (val: string) => void;
  selectedStatus: string;
  setSelectedStatus: (val: string) => void;
  selectedDate: string;
  setSelectedDate: (val: string) => void;
  currentPage: number;
  setCurrentPage: (page: number) => void;
  onReview: (reservation: IAmenityReservationItem) => void;
  onApprove: (reservation: IAmenityReservationItem) => void;
  onReject: (reservation: IAmenityReservationItem) => void;
}

const AMENITY_FILTER_OPTIONS = [
  { label: "All Amenities", value: "ALL" },
  { label: "Clubhouse Grand Hall & Event Deck", value: "Clubhouse Grand Hall & Event Deck" },
  { label: "Community Swimming Pool & Cabanas", value: "Community Swimming Pool & Cabanas" },
  { label: "Fitness Gym & Movement Studio", value: "Fitness Gym & Movement Studio" },
  { label: "Tennis & Pickleball Courts", value: "Tennis & Pickleball Courts" },
  { label: "Multi-Purpose Community Hall", value: "Multi-Purpose Community Hall" },
  { label: "BBQ & Picnic Pavilion North", value: "BBQ & Picnic Pavilion North" },
];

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
  selectedAmenity,
  setSelectedAmenity,
  selectedStatus,
  setSelectedStatus,
  selectedDate,
  setSelectedDate,
  currentPage,
  setCurrentPage,
  onReview,
  onApprove,
  onReject,
}) => {
  return (
    <div className="space-y-4">
      {/* Filter toolbar */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="w-full sm:w-72">
          <ReuseSearchInput
            placeholder="Filter resident, lot..."
            setSearch={setSearchTerm}
            className="bg-[#0b1324] border-white/10"
          />
        </div>

        <div className="w-56">
          <ReuseFilterSelect
            value={selectedAmenity}
            onChange={setSelectedAmenity}
            options={AMENITY_FILTER_OPTIONS}
            placeholder="All Amenities"
            className="bg-[#0b1324] border-white/10"
          />
        </div>

        <div className="w-48">
          <ReuseFilterSelect
            value={selectedStatus}
            onChange={setSelectedStatus}
            options={STATUS_FILTER_OPTIONS}
            placeholder="All Booking Statuses"
            className="bg-[#0b1324] border-white/10"
          />
        </div>

        <div className="w-44">
          <Input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="bg-[#0b1324] border-white/10 text-white text-xs h-10 px-3 rounded-xl"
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
        onApprove={onApprove}
        onReject={onReject}
      />
    </div>
  );
};

export default BookingsReservationsView;

