import React from "react";
import ReusableTable, { Column } from "@/Components/ui/CustomUi/ReuseableTable";
import { IAmenityReservationItem } from "@/types";
import { cn } from "@/lib/utils";

interface BookingsReservationsTableProps {
  data: IAmenityReservationItem[];
  currentPage?: number;
  setCurrentPage?: (page: number) => void;
  limit?: number;
  total?: number;
  onReview: (reservation: IAmenityReservationItem) => void;
  onApprove: (reservation: IAmenityReservationItem) => void;
  onReject: (reservation: IAmenityReservationItem) => void;
}

const BookingsReservationsTable: React.FC<BookingsReservationsTableProps> = ({
  data,
  currentPage = 1,
  setCurrentPage = () => {},
  limit = 10,
  total = data.length,
  onReview,
  onApprove,
  onReject,
}) => {
  const columns: Column<IAmenityReservationItem>[] = [
    {
      header: "AMENITY SPACE",
      accessorKey: "amenityName",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 tracking-wider uppercase py-4 px-4",
      cellClassName: "py-4 px-4",
      render: (_, row) => (
        <div className="flex flex-col">
          <span className="text-sm font-semibold text-white tracking-tight">
            {row.amenityName}
          </span>
          <span className="text-xs text-[#60a5fa] font-mono mt-0.5">
            {row.reservationCode}
          </span>
        </div>
      ),
    },
    {
      header: "RESIDENT & LOT",
      accessorKey: "residentName",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 tracking-wider uppercase py-4 px-4",
      cellClassName: "py-4 px-4",
      render: (_, row) => (
        <div className="flex flex-col">
          <span className="text-sm font-medium text-white">
            {row.residentName}
          </span>
          <span className="text-xs text-[#60a5fa] mt-0.5 font-medium">
            {row.lotNumber}
          </span>
        </div>
      ),
    },
    {
      header: "DATE & TIME SLOT",
      accessorKey: "scheduledDate",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 tracking-wider uppercase py-4 px-4",
      cellClassName: "py-4 px-4",
      render: (_, row) => (
        <div className="flex flex-col">
          <span className="text-sm font-medium text-white">
            {row.scheduledDate}
          </span>
          <span className="text-xs text-[#94a3b8] mt-0.5">
            {row.timeSlot}
          </span>
        </div>
      ),
    },
    {
      header: "GUESTS & PURPOSE",
      accessorKey: "guestCount",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 tracking-wider uppercase py-4 px-4",
      cellClassName: "py-4 px-4",
      render: (_, row) => (
        <div className="flex flex-col max-w-xs">
          <span className="text-sm font-semibold text-white">
            {row.guestCountLabel || `${row.guestCount} Guests`}
          </span>
          <span className="text-xs text-[#94a3b8] mt-0.5 truncate">
            {row.purpose}
          </span>
        </div>
      ),
    },
    {
      header: "STATUS",
      accessorKey: "status",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 tracking-wider uppercase py-4 px-4",
      cellClassName: "py-4 px-4",
      render: (_, row) => {
        const isConfirmed = row.status === "CONFIRMED";
        const isUpcoming = row.status === "UPCOMING";
        const isPending = row.status === "PENDING APPROVAL";

        return (
          <span
            className={cn(
              "px-2.5 py-1 rounded-full text-xs font-semibold inline-block border",
              isConfirmed &&
                "bg-[#064e3b]/60 text-[#34d399] border-[#10b981]/30",
              isUpcoming &&
                "bg-[#1e3a8a]/60 text-[#60a5fa] border-[#3b82f6]/30",
              isPending &&
                "bg-[#713f12]/50 text-[#facc15] border-[#eab308]/30",
              !isConfirmed &&
                !isUpcoming &&
                !isPending &&
                "bg-white/10 text-slate-300 border-white/10"
            )}
          >
            {row.status}
          </span>
        );
      },
    },
    {
      header: "CREATED",
      accessorKey: "createdDate",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 tracking-wider uppercase py-4 px-4",
      cellClassName: "py-4 px-4 text-xs text-[#94a3b8]",
      render: (_, row) => row.createdDate,
    },
    {
      header: "ACTIONS",
      accessorKey: "_id",
      headerClassName: "text-[11px] font-semibold text-[#9fb3cf]/70 tracking-wider uppercase py-4 px-4 text-right",
      cellClassName: "py-4 px-4 text-right",
      render: (_, row) => {
        const isPending = row.status === "PENDING APPROVAL";

        return (
          <div className="flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => onReview(row)}
              className="rounded-lg bg-[#1e293b] hover:bg-[#334155] text-xs font-medium text-white px-3 py-1.5 transition-colors cursor-pointer"
            >
              Review
            </button>

            {isPending && (
              <>
                <button
                  type="button"
                  onClick={() => onApprove(row)}
                  className="rounded-lg bg-[#10b981] hover:bg-[#059669] text-xs font-semibold text-white px-3 py-1.5 transition-colors shadow-sm cursor-pointer"
                >
                  Approve
                </button>
                <button
                  type="button"
                  onClick={() => onReject(row)}
                  className="rounded-lg bg-[#ef4444]/20 hover:bg-[#ef4444]/30 text-[#f87171] border border-[#ef4444]/30 text-xs font-semibold px-3 py-1.5 transition-colors cursor-pointer"
                >
                  Reject
                </button>
              </>
            )}
          </div>
        );
      },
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
