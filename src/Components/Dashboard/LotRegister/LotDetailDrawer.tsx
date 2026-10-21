import React from "react";
import ReusableSheet from "@/Components/ui/CustomUi/ReuseableSheet";
import { Button } from "@/Components/ui/button";
import { ILotItem } from "@/types";
import { cn } from "@/lib/utils";
// import { useGetLotDetailsQuery } from "@/redux/features/lot/lotApi";

interface LotDetailDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  lot: ILotItem | null;
}

const LotDetailDrawer: React.FC<LotDetailDrawerProps> = ({
  open,
  onOpenChange,
  lot,
}) => {
  // TODO: wire to useGetLotDetailsQuery once the endpoint exists.
  // const { data: detailResponse, isFetching } = useGetLotDetailsQuery(lot?._id ?? "", {
  //   skip: !open || !lot?._id,
  //   refetchOnMountOrArgChange: true,
  // });
  // const currentLot = detailResponse?.data ?? lot;
  const currentLot = lot;

  if (!currentLot) return null;

  const phaseUpper = currentLot.phase.toUpperCase();
  const masterRecordBadge = `${phaseUpper} MASTER RECORD`;

  return (
    <ReusableSheet
      open={open}
      onOpenChange={onOpenChange}
      side="right"
      width="w-full sm:max-w-lg md:max-w-xl"
      className="bg-[#0c1322] border-l border-white/10 text-white shadow-2xl flex flex-col"
      headerClassName="px-6 pt-6 pb-4 border-b border-white/10"
      contentClassName="space-y-4 px-6 py-5 bg-[#0c1322]"
      footerClassName="px-6 py-4 border-t border-white/10 bg-[#0c1322]"
      title={
        <div className="space-y-2">
          <span className="inline-block border border-emerald-500/40 bg-emerald-500/10 text-emerald-400 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
            {masterRecordBadge}
          </span>
          <div className="text-2xl font-bold text-white tracking-tight">
            {currentLot.lotNumber}
          </div>
        </div>
      }
      description={
        <span className="text-xs sm:text-sm text-gray-400 block -mt-1">
          {currentLot.streetAddress}
        </span>
      }
      footer={
        <Button
          type="button"
          onClick={() => onOpenChange(false)}
          className="w-full bg-[#17233c] hover:bg-[#1f2f50] text-white font-semibold py-3 h-auto rounded-xl border border-white/10 cursor-pointer shadow-md transition-colors"
        >
          Close Drawer
        </Button>
      }
    >
      {/* 1. LOT & OCCUPANCY INFORMATION */}
      <div className="bg-[#080d19] border border-white/10 rounded-xl p-4.5 space-y-3">
        <h3 className="text-[11px] font-bold tracking-wider text-gray-400 uppercase">
          Lot &amp; Occupancy Information
        </h3>
        <div className="space-y-2.5 text-xs sm:text-sm">
          <div className="flex items-center justify-between">
            <span className="text-gray-400">Street Name:</span>
            <span className="text-white font-medium">{currentLot.streetAddress}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-400">Estate Phase:</span>
            <span className="text-white font-medium">{currentLot.phase}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-400">Occupancy Type:</span>
            <span className={cn(
              "font-semibold",
              currentLot.occupancy === "OWNER OCCUPIED" ? "text-blue-400" : "text-purple-400"
            )}>
              {currentLot.occupancy === "OWNER OCCUPIED" ? "Owner Occupied" : "Tenant Occupied"}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-400">RFID Barrier Tag:</span>
            <span className="text-[#11c186] font-mono font-semibold">{currentLot.rfidTag}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-400">Move-in Date:</span>
            <span className="text-white font-mono">{currentLot.moveInDate || "2023-04-12"}</span>
          </div>
        </div>
      </div>

      {/* 2. PRIMARY RESIDENT / OWNER */}
      <div className="bg-[#080d19] border border-white/10 rounded-xl p-4.5 space-y-3">
        <h3 className="text-[11px] font-bold tracking-wider text-gray-400 uppercase">
          Primary Resident / Owner
        </h3>
        <div className="space-y-2.5 text-xs sm:text-sm">
          <div className="flex items-center justify-between">
            <span className="text-gray-400">Full Name:</span>
            <span className="text-white font-medium">{currentLot.primaryResident}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-400">Phone Contact:</span>
            <span className="text-white font-medium">{currentLot.phone}</span>
          </div>
          <div className="flex items-center justify-between gap-4">
            <span className="text-gray-400 shrink-0">Email Address:</span>
            <span className="text-white text-xs truncate max-w-[240px] text-right font-medium">
              {currentLot.email}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-400">Role:</span>
            <span className="text-white font-medium">{currentLot.occupancyRole || "Homeowner"}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-400">Verification:</span>
            <span className="text-[#11c186] font-semibold">
              {currentLot.verificationStatus}
            </span>
          </div>
        </div>
      </div>

      {/* 3. FINANCIAL STANDING & COMMUNITY DUES */}
      <div className="bg-[#080d19] border border-white/10 rounded-xl p-4.5 space-y-3">
        <h3 className="text-[11px] font-bold tracking-wider text-gray-400 uppercase">
          Financial Standing &amp; Community Dues
        </h3>
        <div className="space-y-2.5 text-xs sm:text-sm">
          <div className="flex items-center justify-between">
            <span className="text-gray-400">Dues Assessment:</span>
            <span className="text-white font-semibold">
              {currentLot.duesAssessment || "$15,000 JMD / Month"}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-400">Current Ledger Balance:</span>
            <span className={cn(
              "font-semibold",
              currentLot.financialStatus === "Current" ? "text-[#11c186]" : "text-red-400"
            )}>
              {currentLot.ledgerBalance || "$0 JMD (Balanced)"}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-400">Status:</span>
            <span className={cn(
              "text-xs font-bold tracking-wider uppercase",
              currentLot.financialStatus === "Current" ? "text-[#11c186]" : "text-red-400"
            )}>
              {currentLot.standingStatus || (currentLot.financialStatus === "Current" ? "UP TO DATE" : "IN DUES ARREARS")}
            </span>
          </div>
        </div>
      </div>

      {/* 4. LOT ACTIVITY HISTORY */}
      <div className="bg-[#080d19] border border-white/10 rounded-xl p-4.5 space-y-3.5">
        <h3 className="text-[11px] font-bold tracking-wider text-gray-400 uppercase">
          Lot Activity History
        </h3>
        <div className="space-y-3">
          {(currentLot.activityHistory && currentLot.activityHistory.length > 0
            ? currentLot.activityHistory
            : [
                {
                  id: "act-1",
                  title: "HOA Maintenance Payment Verified",
                  meta: "Sept 2, 2026 • Receipt #RCC-PPV1-99124",
                  dotColor: "green",
                },
                {
                  id: "act-2",
                  title: "RFID Barrier Fast-Pass Scanned at Gate 1",
                  meta: "Today, 8:42 AM • 2024 Toyota HiLux",
                  dotColor: "blue",
                },
                {
                  id: "act-3",
                  title: "Work Order Resolved: Boundary Hedge Pruning",
                  meta: "Aug 16, 2026 • Supervisor R. Bryan",
                  dotColor: "purple",
                },
              ]
          ).map((activity) => (
            <div key={activity.id} className="flex items-start gap-3">
              <div className="mt-1 shrink-0">
                {activity.dotColor === "green" && (
                  <span className="size-2 rounded-full bg-[#11c186] inline-block shadow-[0_0_8px_rgba(17,193,134,0.6)]" />
                )}
                {activity.dotColor === "blue" && (
                  <span className="size-2 rounded-full bg-[#3b82f6] inline-block shadow-[0_0_8px_rgba(59,130,246,0.6)]" />
                )}
                {activity.dotColor === "purple" && (
                  <span className="size-2 rounded-full bg-[#a855f7] inline-block shadow-[0_0_8px_rgba(168,85,247,0.6)]" />
                )}
                {activity.dotColor === "amber" && (
                  <span className="size-2 rounded-full bg-[#ffa500] inline-block shadow-[0_0_8px_rgba(255,165,0,0.6)]" />
                )}
              </div>
              <div className="min-w-0">
                <p className="text-xs sm:text-sm font-semibold text-white leading-tight">
                  {activity.title}
                </p>
                <p className="text-[11px] text-gray-400 mt-0.5">
                  {activity.meta}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </ReusableSheet>
  );
};

export default LotDetailDrawer;
