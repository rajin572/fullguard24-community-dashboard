import React, { useState } from "react";
import dayjs from "dayjs";
import { Ban } from "lucide-react";
import ReuseableModal from "@/Components/ui/CustomUi/ReuseableModal";
import ReusablePagination from "@/Components/ui/CustomUi/ReusablePagination";
import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";
import ConfirmModal from "@/Components/ui/CustomUi/Modal/ConfirmModal";
import { Input } from "@/Components/ui/input";
import { IAmenityBlockedDate } from "@/types";
import {
  useGetBlockedDatesQuery,
  useReleaseAmenityBlockMutation,
} from "@/redux/features/amenity/amenityApi";
import { MAX_PAGE_LIMIT } from "@/utils/authSession";
import tryCatchWrapper from "@/utils/tryCatchWrapper";
import { formatDisplayDate } from "./amenityConstants";
import { useCanManage } from "@/hooks/usePermissions";

interface BlockedDatesModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  amenity: { id: number; name: string } | null;
  onBlockSlot: () => void;
}

const BlockedDatesModal: React.FC<BlockedDatesModalProps> = ({ open, onOpenChange, amenity, onBlockSlot }) => {
  const canManage = useCanManage();
  const [month, setMonth] = useState(dayjs().format("YYYY-MM"));
  const [page, setPage] = useState(1);
  const [releasing, setReleasing] = useState<IAmenityBlockedDate | null>(null);

  // GET /v1/amenities/:id/blocked-dates?page=&per_page=&month=
  const { data, isFetching, isError } = useGetBlockedDatesQuery(
    { amenityId: amenity?.id ?? 0, page, per_page: MAX_PAGE_LIMIT, month: month || undefined },
    { skip: !open || !amenity, refetchOnMountOrArgChange: true }
  );
  const blocks = data?.data?.data ?? [];
  const total = data?.data?.total ?? 0;

  const [releaseBlock, { isLoading: isReleasing }] = useReleaseAmenityBlockMutation();

  const handleRelease = async (block: IAmenityBlockedDate) => {
    const res = await tryCatchWrapper(
      releaseBlock,
      { params: { blockId: block.id } },
      { toastLoadingMessage: "Releasing block..." }
    );
    if (res?.success) setReleasing(null);
  };

  const renderList = () => {
    if (isFetching) {
      return (
        <div className="py-12 flex justify-center">
          <SpinLoader />
        </div>
      );
    }
    if (isError) return <p className="py-10 text-center text-sm text-red-300">Couldn't load blocked dates.</p>;
    if (blocks.length === 0) {
      return <p className="py-10 text-center text-sm text-[#94a3b8]">No blocked slots for this month.</p>;
    }
    return (
      <div className="space-y-2.5">
        {blocks.map((block) => (
          <div
            key={block.id}
            className="rounded-xl border border-white/5 bg-[#090f1d] px-4 py-3 flex items-center justify-between gap-3"
          >
            <div className="min-w-0">
              <p className="text-sm font-semibold text-white">
                {formatDisplayDate(block.blocked_date)}
                <span className="text-[#93c5fd] font-medium"> • {block.slot_name}</span>
              </p>
              <p className="text-[11px] text-[#f87171] mt-0.5">Reason: {block.reason}</p>
            </div>
            {canManage && (
              <button
                type="button"
                onClick={() => setReleasing(block)}
                className="shrink-0 rounded-lg bg-[#7f1d1d]/30 hover:bg-[#7f1d1d]/50 px-3 py-1.5 text-xs font-semibold text-[#fb7185] transition-colors cursor-pointer"
              >
                Release Block
              </button>
            )}
          </div>
        ))}
      </div>
    );
  };

  return (
    <>
      <ReuseableModal
        open={open}
        onOpenChange={onOpenChange}
        title="Scheduled Maintenance / Closed Blocks"
        headerClassName="hidden"
        className="max-w-xl bg-[#0d1527] border-white/10 text-white p-6"
      >
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-4 border-b border-white/5">
          <div className="min-w-0">
            <h2 className="text-base font-bold text-white">Scheduled Maintenance / Closed Blocks</h2>
            <p className="text-xs text-[#94a3b8] mt-1 truncate">{amenity?.name}</p>
          </div>
          {canManage && (
            <button
              type="button"
              onClick={onBlockSlot}
              className="shrink-0 px-3.5 py-2 rounded-xl border border-[#ef4444]/40 bg-[#7f1d1d]/20 hover:bg-[#7f1d1d]/35 text-[#f87171] text-xs font-semibold flex items-center gap-2 transition-colors cursor-pointer"
            >
              <Ban className="size-3.5" />
              Block Time Slot
            </button>
          )}
        </div>

        <div className="flex items-center justify-between gap-3 py-4">
          <span className="text-[11px] font-bold tracking-wider uppercase text-[#64748b]">
            {total} blocked slot{total === 1 ? "" : "s"}
          </span>
          <Input
            type="month"
            aria-label="Month"
            value={month}
            onChange={(e) => {
              setMonth(e.target.value);
              setPage(1);
            }}
            className="w-44 bg-[#0b1324] border-white/10 text-white text-xs h-9 px-3 rounded-xl"
          />
        </div>

        {renderList()}

        {total > MAX_PAGE_LIMIT && (
          <div className="pt-4">
            <ReusablePagination currentPage={page} setCurrentPage={setPage} limit={MAX_PAGE_LIMIT} total={total} />
          </div>
        )}
      </ReuseableModal>

      <ConfirmModal<IAmenityBlockedDate>
        open={releasing != null}
        onCancel={() => setReleasing(null)}
        currentRecord={releasing}
        onConfirm={handleRelease}
        title="Release Block"
        description={
          releasing
            ? `Reopen ${formatDisplayDate(releasing.blocked_date)} • ${releasing.slot_name} for resident bookings?`
            : undefined
        }
        confirmText="Release"
        variant="warning"
        iconPreset="unblock"
        loading={isReleasing}
      />
    </>
  );
};

export default BlockedDatesModal;
