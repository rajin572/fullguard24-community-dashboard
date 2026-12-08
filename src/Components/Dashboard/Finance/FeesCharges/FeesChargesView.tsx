import React, { useState } from "react";
import { Button } from "@/Components/ui/button";
import AdjustFeeScheduleModal from "./AdjustFeeScheduleModal";
import { DUMMY_FEE_SCHEDULE } from "../financeDummyData";
import { IFeeSchedule } from "@/types";
import { useCanManage } from "@/hooks/usePermissions";
// import { useGetFeeScheduleQuery } from "@/redux/features/finance/financeApi";

const FeesChargesView: React.FC = () => {
  const canManage = useCanManage();
  const [isAdjustOpen, setIsAdjustOpen] = useState(false);
  const [feeSchedule, setFeeSchedule] = useState<IFeeSchedule>(DUMMY_FEE_SCHEDULE);

  // Real API integration stub (commented out per AGENTS.md §2.8)
  /*
  const { data: apiData, isFetching } = useGetFeeScheduleQuery(undefined, {
    refetchOnMountOrArgChange: true,
  });
  */

  return (
    <div className="space-y-4">
      {/* Section Header Card */}
      <div className="bg-[#11192e] border border-white/10 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-base font-semibold text-white tracking-tight">
            Community Bylaw Fee Schedule
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Statutory monthly maintenance assessments, late grace periods, and amenity rental pricing.
          </p>
        </div>

        {canManage && (
          <Button
            type="button"
            onClick={() => setIsAdjustOpen(true)}
            className="bg-orange-500 hover:bg-orange-600 text-white font-medium text-xs h-10 px-5 rounded-xl cursor-pointer shadow-sm shrink-0 transition-all"
          >
            Adjust Fee Schedule
          </Button>
        )}
      </div>

      {/* 2 Main Card Panels Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Panel 1: Standard Recurring Community Assessments */}
        <div className="bg-[#11192e] border border-white/10 rounded-2xl p-6 shadow-sm">
          <h3 className="text-sm font-semibold text-white tracking-tight mb-4">
            Standard Recurring Community Assessments
          </h3>

          <div className="space-y-3">
            {/* Item 1: Standard Monthly Fee */}
            <div className="bg-[#0b1324] border border-white/10 rounded-xl p-4 flex items-center justify-between">
              <div>
                <span className="text-xs font-semibold text-white block">
                  Standard Residential Monthly Fee
                </span>
                <span className="text-[11px] text-slate-400 mt-0.5 block">
                  Due on the 1st of each calendar month
                </span>
              </div>
              <div className="text-right">
                <span className="text-base font-bold text-white tracking-tight">
                  ${feeSchedule.standardResidentialMonthlyFee.toLocaleString()} JMD
                </span>
              </div>
            </div>

            {/* Item 2: Late Payment Admin Fee */}
            <div className="bg-[#0b1324] border border-white/10 rounded-xl p-4 flex items-center justify-between">
              <div>
                <span className="text-xs font-semibold text-white block">
                  Statutory Late Payment Administration Fee
                </span>
                <span className="text-[11px] text-slate-400 mt-0.5 block">
                  Assessed after 30-day grace period
                </span>
              </div>
              <div className="text-right">
                <span className="text-base font-bold text-rose-400 tracking-tight">
                  ${feeSchedule.latePaymentAdminFee.toLocaleString()} JMD
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Panel 2: Amenity & Ancillary Charges */}
        <div className="bg-[#11192e] border border-white/10 rounded-2xl p-6 shadow-sm">
          <h3 className="text-sm font-semibold text-white tracking-tight mb-4">
            Amenity & Ancillary Charges
          </h3>

          <div className="space-y-3">
            {/* Item 1: Clubhouse Event Rental */}
            <div className="bg-[#0b1324] border border-white/10 rounded-xl p-4 flex items-center justify-between">
              <div>
                <span className="text-xs font-semibold text-white block">
                  Community Clubhouse Event Rental
                </span>
                <span className="text-[11px] text-slate-400 mt-0.5 block">
                  4-Hour block (Refundable security deposit: $
                  {feeSchedule.clubhouseSecurityDeposit.toLocaleString()})
                </span>
              </div>
              <div className="text-right">
                <span className="text-base font-bold text-white tracking-tight">
                  ${feeSchedule.clubhouseRentalFee.toLocaleString()} JMD
                </span>
              </div>
            </div>

            {/* Item 2: RFID Vehicle Barrier Tag */}
            <div className="bg-[#0b1324] border border-white/10 rounded-xl p-4 flex items-center justify-between">
              <div>
                <span className="text-xs font-semibold text-white block">
                  Replacement RFID Vehicle Barrier Tag
                </span>
                <span className="text-[11px] text-slate-400 mt-0.5 block">
                  Includes cryptographic reader encoding
                </span>
              </div>
              <div className="text-right">
                <span className="text-base font-bold text-white tracking-tight">
                  ${feeSchedule.rfidTagFee.toLocaleString()} JMD
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Adjust Fee Schedule Modal */}
      <AdjustFeeScheduleModal
        open={isAdjustOpen}
        onOpenChange={setIsAdjustOpen}
        feeSchedule={feeSchedule}
        onSuccess={() => {
          setFeeSchedule((prev) => ({ ...prev }));
        }}
      />
    </div>
  );
};

export default FeesChargesView;
