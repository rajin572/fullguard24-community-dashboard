import React from "react";
import ReusableTable, { Column } from "@/Components/ui/CustomUi/ReuseableTable";
import { IAmenityBooking } from "@/types";
import { cn } from "@/lib/utils";
import { useCanManage } from "@/hooks/usePermissions";
import BookingStatusBadge from "./BookingStatusBadge";
import {
  IBookingPaymentInfo,
  bookingAmenityName,
  bookingPaymentInfo,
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
  onRecordPayment: (booking: IAmenityBooking) => void;
}

const PAYMENT_TONE_CLASS: Record<IBookingPaymentInfo["tone"], { text: string; dot: string }> = {
  paid: { text: "text-[#34d399]", dot: "bg-[#34d399]" },
  due: { text: "text-[#f59e0b]", dot: "bg-[#f59e0b]" },
  muted: { text: "text-[#94a3b8]", dot: "border border-[#94a3b8]" },
};

const HEADER_CLASS = "text-[11px] font-semibold text-[#9fb3cf]/70 tracking-wider uppercase py-4 px-4";

const BookingsReservationsTable: React.FC<BookingsReservationsTableProps> = ({
  data,
  currentPage,
  setCurrentPage,
  limit,
  total,
  onReview,
  onRecordPayment,
}) => {
  const canManage = useCanManage();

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
          <span className="text-xs text-[#60a5fa] mt-0.5">{bookingSlotLabel(row)}</span>
        </div>
      ),
    },
    {
      header: "GUESTS & PURPOSE",
      accessorKey: "event_title",
      headerClassName: HEADER_CLASS,
      cellClassName: "py-4 px-4",
      render: (_, row) => (
        <div className="flex flex-col max-w-xs">
          <span className="text-sm font-semibold text-white">
            {row.attendees != null ? `${row.attendees} Guests` : "—"}
          </span>
          {row.event_title && (
            <span className="text-xs text-[#94a3b8] mt-0.5 truncate" title={row.event_title}>
              {row.event_title}
            </span>
          )}
        </div>
      ),
    },
    {
      header: "STATUS / PAYMENT",
      accessorKey: "booking_status",
      headerClassName: HEADER_CLASS,
      cellClassName: "py-4 px-4",
      render: (_, row) => {
        const payment = bookingPaymentInfo(row);
        const tone = payment ? PAYMENT_TONE_CLASS[payment.tone] : null;
        return (
          <div className="flex flex-col items-start gap-1.5">
            <BookingStatusBadge
              status={row.booking_status}
              awaitingPayment={payment?.awaitingOfficePayment && row.booking_status === "confirmed"}
              className="px-2 py-0.5 text-[10px] uppercase tracking-wide"
            />
            {payment && tone && (
              <span className={cn("inline-flex items-center gap-1.5 text-[11px] font-medium", tone.text)}>
                <span className={cn("size-1.5 shrink-0 rounded-full", tone.dot)} />
                {payment.label}
              </span>
            )}
          </div>
        );
      },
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
      // Review stays on every row: it holds Cancel Booking, as in the calendar view.
      render: (_, row) => (
        <div className="flex items-center justify-end gap-2">
          {canManage && bookingPaymentInfo(row)?.awaitingOfficePayment && (
            <button
              type="button"
              onClick={() => onRecordPayment(row)}
              className="rounded-lg border border-[#f59e0b]/40 bg-[#f59e0b]/10 hover:bg-[#f59e0b]/20 text-xs font-semibold text-[#f59e0b] px-3 py-1.5 transition-colors cursor-pointer whitespace-nowrap"
            >
              Record Payment
            </button>
          )}
          <button
            type="button"
            onClick={() => onReview(row)}
            className="rounded-lg bg-[#1e293b] hover:bg-[#334155] text-xs font-medium text-white px-3 py-1.5 transition-colors cursor-pointer"
          >
            Review
          </button>
        </div>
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
