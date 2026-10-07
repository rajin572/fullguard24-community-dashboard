import React from "react";
import { Pencil } from "lucide-react";
import ReusableTable, { Column } from "@/Components/ui/CustomUi/ReuseableTable";
import { Button } from "@/Components/ui/button";
import { ILotItem } from "@/types";

interface LotRegisterTableProps {
  data: ILotItem[];
  onView: (lot: ILotItem) => void;
  onEdit: (lot: ILotItem) => void;
  currentPage: number;
  setCurrentPage: (page: number) => void;
  limit: number;
  total: number;
}

const LotRegisterTable: React.FC<LotRegisterTableProps> = ({
  data,
  onView,
  onEdit,
  currentPage,
  setCurrentPage,
  limit,
  total,
}) => {
  const columns: Column<ILotItem>[] = [
    {
      header: "LOT / UNIT NUMBER",
      accessorKey: "lotNumber",
      headerClassName: "text-[11px] font-semibold text-gray-400 tracking-wider uppercase py-4 px-4.5",
      cellClassName: "py-4 px-4.5",
      render: (_, row) => (
        <div className="flex flex-col">
          <span className="text-base font-bold text-[#11c186] tracking-tight">
            {row.lotNumber}
          </span>
          <span className="text-[11px] font-mono text-gray-400 tracking-wider mt-0.5">
            {row.rfidTag}
          </span>
        </div>
      ),
    },
    {
      header: "PRIMARY OWNER / OCCUPANT",
      accessorKey: "primaryResident",
      headerClassName: "text-[11px] font-semibold text-gray-400 tracking-wider uppercase py-4 px-4.5",
      cellClassName: "py-4 px-4.5",
      render: (_, row) => (
        <div className="flex flex-col">
          <span className="text-sm font-semibold text-white">
            {row.primaryResident}
          </span>
          <span className="text-xs text-gray-400 mt-0.5">
            {row.phone}
          </span>
        </div>
      ),
    },
    {
      header: "OCCUPANCY",
      accessorKey: "occupancy",
      headerClassName: "text-[11px] font-semibold text-gray-400 tracking-wider uppercase py-4 px-4.5",
      cellClassName: "py-4 px-4.5",
      render: (value: string) => {
        if (value === "OWNER OCCUPIED") {
          return (
            <span className="inline-block border border-blue-500/40 bg-blue-500/10 text-blue-400 text-[10px] font-bold px-2.5 py-0.5 rounded tracking-wider uppercase">
              OWNER OCCUPIED
            </span>
          );
        }
        if (value === "TENANT OCCUPIED") {
          return (
            <span className="inline-block border border-purple-500/40 bg-purple-500/10 text-purple-400 text-[10px] font-bold px-2.5 py-0.5 rounded tracking-wider uppercase">
              TENANT OCCUPIED
            </span>
          );
        }
        return (
          <span className="inline-block border border-gray-500/40 bg-gray-500/10 text-gray-300 text-[10px] font-bold px-2.5 py-0.5 rounded tracking-wider uppercase">
            {value}
          </span>
        );
      },
    },
    {
      header: "PHASE & STREET",
      accessorKey: "streetAddress",
      headerClassName: "text-[11px] font-semibold text-gray-400 tracking-wider uppercase py-4 px-4.5",
      cellClassName: "py-4 px-4.5",
      render: (_, row) => (
        <div className="flex flex-col">
          <span className="text-sm font-normal text-white">
            {row.streetAddress}
          </span>
          <span className="text-xs text-gray-400 mt-0.5">
            {row.phase}
          </span>
        </div>
      ),
    },
    {
      header: "FINANCIAL STATUS",
      accessorKey: "financialStatus",
      headerClassName: "text-[11px] font-semibold text-gray-400 tracking-wider uppercase py-4 px-4.5",
      cellClassName: "py-4 px-4.5",
      render: (value: string, row) => {
        if (value === "Current") {
          return (
            <div className="flex items-center gap-1.5 text-[#11c186] text-xs font-semibold">
              <span className="size-2 rounded-full bg-[#11c186] shrink-0" />
              <span>Current</span>
            </div>
          );
        }
        return (
          <div className="inline-flex items-center gap-1.5 bg-[#2a0e14] border border-red-500/40 text-red-400 text-[11px] font-semibold px-2.5 py-0.5 rounded">
            <span>Arrears: {row.arrearsAmount || "$43,500 JMD"}</span>
          </div>
        );
      },
    },
    {
      header: "VERIFICATION",
      accessorKey: "verificationStatus",
      headerClassName: "text-[11px] font-semibold text-gray-400 tracking-wider uppercase py-4 px-4.5",
      cellClassName: "py-4 px-4.5",
      render: (value: string) => {
        if (value === "Verified") {
          return (
            <span className="inline-flex items-center gap-1.5 border border-emerald-500/40 bg-emerald-500/10 text-emerald-400 text-[11px] font-semibold px-2.5 py-0.5 rounded-full">
              <span className="size-1.5 rounded-full bg-emerald-400 shrink-0" />
              <span>Verified</span>
            </span>
          );
        }
        if (value === "Under Review" || value === "Pending") {
          return (
            <span className="inline-flex items-center gap-1.5 border border-amber-500/40 bg-amber-500/10 text-amber-400 text-[11px] font-semibold px-2.5 py-0.5 rounded-full">
              <span className="size-1.5 rounded-full bg-amber-400 shrink-0" />
              <span>Under Review</span>
            </span>
          );
        }
        return (
          <span className="inline-flex items-center gap-1.5 border border-gray-500/40 bg-gray-500/10 text-gray-300 text-[11px] font-semibold px-2.5 py-0.5 rounded-full">
            <span>{value}</span>
          </span>
        );
      },
    },
    {
      header: "ACTIONS",
      accessorKey: "_id",
      headerClassName: "text-[11px] font-semibold text-gray-400 tracking-wider uppercase py-4 px-4.5 text-right",
      cellClassName: "py-4 px-4.5 text-right",
      render: (_, row) => (
        <div className="flex items-center justify-end gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => onView(row)}
            className="border-white/10 bg-white/5 hover:bg-white/10 hover:text-white text-white text-xs px-3.5 py-1.5 h-auto rounded-lg font-medium cursor-pointer shadow-sm transition-colors"
          >
            View
          </Button>

          <button
            type="button"
            onClick={() => onEdit(row)}
            aria-label={`Edit ${row.lotNumber}`}
            className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <Pencil className="size-4" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="bg-[#0c1322] border border-white/10 rounded-2xl overflow-hidden shadow-xl">
      <ReusableTable
        data={data}
        columns={columns}
        pagination
        scroll={false}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        limit={limit}
        total={total}
        containerClassName="p-0 overflow-x-auto"
        tableClassName="bg-transparent w-full"
        headerClassName="bg-[#080d19] border-b border-white/10"
        headerRowClassName="border-b border-white/10 hover:bg-transparent"
        rowClassName="border-b border-white/5 hover:bg-white/[0.02] transition-colors"
      />
    </div>
  );
};

export default LotRegisterTable;
