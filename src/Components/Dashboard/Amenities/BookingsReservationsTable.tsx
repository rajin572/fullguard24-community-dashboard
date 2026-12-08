import React from "react";
import ReusableTable, { Column } from "@/Components/ui/CustomUi/ReuseableTable";
import { IAmenityBooking } from "@/types";
import BookingStatusBadge from "./BookingStatusBadge";
import {
  bookingAmenityName,
  bookingResidentName,
  bookingSlotLabel,
  formatDisplayDate,
} from "./amenityConstants";

interface BookingsReservationsTableProps {
  data: IAmenityBooking[];
  currentPage: number;
  setCurrentPage: (page: number) => void;
  limit: number;
  total: number;
  onReview: (booking: IAmenityBooking) => void;
}

const HEADER_CLASS = "text-[11px] font-semibold text-[#9fb3cf]/70 tracking-wider uppercase py-4 px-4";

const BookingsReservationsTable: React.FC<BookingsReservationsTableProps> = ({
  data,
  currentPage,
  setCurrentPage,
  limit,
  total,
  onReview,
}) => {
  const columns: Column<IAmenityBooking>[] = [
    {
      header: "AMENITY SPACE",
      accessorKey: "id",
      headerClassName: HEADER_CLASS,
      cellClassName: "py-4 px-4",
      render: (_, row) => (
        <span className="text-sm font-semibold text-white tracking-tight line-clamp-2 max-w-xs">
          {bookingAmenityName(row)}
        </span>
      ),
    },
    {
      header: "RESIDENT & LOT",
      accessorKey: "user",
      headerClassName: HEADER_CLASS,
      cellClassName: "py-4 px-4",
      render: (_, row) => (
        <div className="flex flex-col">
          <span className="text-sm font-medium text-white">{bookingResidentName(row) ?? "—"}</span>
          {row.lot_number && <span className="text-xs text-[#60a5fa] mt-0.5 font-medium">{row.lot_number}</span>}
        </div>
      ),
    },
    {
      header: "DATE & TIME SLOT",
      accessorKey: "booking_date",
      headerClassName: HEADER_CLASS,
      cellClassName: "py-4 px-4",
      render: (_, row) => (
        <div className="flex flex-col">
          <span className="text-sm font-medium text-white">{formatDisplayDate(row.booking_date)}</span>
          <span className="text-xs text-[#94a3b8] mt-0.5">{bookingSlotLabel(row)}</span>
        </div>
      ),
    },
    {
      header: "EVENT & ATTENDEES",
      accessorKey: "event_title",
      headerClassName: HEADER_CLASS,
      cellClassName: "py-4 px-4",
      render: (_, row) => (
        <div className="flex flex-col max-w-xs">
          <span className="text-sm font-semibold text-white truncate" title={row.event_title ?? undefined}>
            {row.event_title || "—"}
          </span>
          {row.attendees != null && (
            <span className="text-xs text-[#94a3b8] mt-0.5">{row.attendees} Attendees</span>
          )}
        </div>
      ),
    },
    {
      header: "STATUS",
      accessorKey: "booking_status",
      headerClassName: HEADER_CLASS,
      cellClassName: "py-4 px-4",
      render: (_, row) => <BookingStatusBadge status={row.booking_status} />,
    },
    {
      header: "CREATED",
      accessorKey: "created_at",
      headerClassName: HEADER_CLASS,
      cellClassName: "py-4 px-4 text-xs text-[#94a3b8]",
      render: (_, row) => formatDisplayDate(row.created_at),
    },
    {
      header: "ACTIONS",
      accessorKey: "id",
      headerClassName: `${HEADER_CLASS} text-right`,
      cellClassName: "py-4 px-4 text-right",
      render: (_, row) => (
        <button
          type="button"
          onClick={() => onReview(row)}
          className="rounded-lg bg-[#1e293b] hover:bg-[#334155] text-xs font-medium text-white px-3 py-1.5 transition-colors cursor-pointer"
        >
          Review
        </button>
      ),
    },
  ];

  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0c1322] shadow-sm">
      <ReusableTable
        data={data}
        columns={columns}
        scroll={false}
        pagination={total > limit}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        limit={limit}
        total={total}
        containerClassName="border-0 shadow-none bg-transparent"
        tableClassName="bg-transparent"
        headerClassName="bg-transparent"
        headerRowClassName="border-b border-white/10 bg-[#080d19]/80 hover:bg-[#080d19]/80"
        rowClassName="border-b border-white/5 hover:bg-white/[0.02] transition-colors"
      />
    </div>
  );
};

export default BookingsReservationsTable;
