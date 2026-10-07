import React from "react";
import ReusableSheet from "@/Components/ui/CustomUi/ReuseableSheet";
import { IWorkOrderItem } from "@/types";
// import { useGetWorkOrderByIdQuery, useAssignContractorMutation } from "@/redux/features/maintenance/maintenanceApi";

interface WorkOrderDetailSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  workOrder: IWorkOrderItem | null;
  onAssignClick?: (workOrder: IWorkOrderItem) => void;
}

const WorkOrderDetailSheet: React.FC<WorkOrderDetailSheetProps> = ({
  open,
  onOpenChange,
  workOrder,
  onAssignClick,
}) => {
  // TODO: wire to useGetWorkOrderByIdQuery once the endpoint exists.
  /*
  const { data: detailData } = useGetWorkOrderByIdQuery(workOrder?._id ?? "", {
    skip: !open || !workOrder?._id,
    refetchOnMountOrArgChange: true,
  });
  const detail = detailData?.data ?? workOrder;
  */
  const detail = workOrder;

  if (!detail) return null;

  return (
    <ReusableSheet
      open={open}
      onOpenChange={onOpenChange}
      side="right"
      width="sm:max-w-lg"
      className="bg-[#0a0f1d] border-l border-white/10 text-white"
      headerClassName="border-b border-white/10 px-6 pt-7 pb-5"
      title={
        <div className="flex flex-col items-start text-left">
          <span className="bg-[#7c3aed]/20 text-[#c4b5fd] border border-[#7c3aed]/40 text-[10px] font-bold px-2.5 py-0.5 rounded tracking-wider uppercase inline-block mb-2">
            {detail.category}
          </span>
          <h2 className="text-xl font-bold text-white tracking-tight">
            {detail.issueTitle}
          </h2>
          <p className="text-xs text-[#9fb3cf] font-normal mt-1 leading-relaxed">
            Location: {detail.location}
          </p>
        </div>
      }
    >
      <div className="flex flex-col gap-6 py-2">
        {/* Section: TICKET OVERVIEW */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#9fb3cf]/80">
            TICKET OVERVIEW
          </h3>

          <div className="space-y-3 text-sm border-t border-white/5 pt-3">
            <div className="flex items-center justify-between">
              <span className="text-[#9fb3cf]">Status:</span>
              <span className="text-[#38bdf8] font-bold uppercase tracking-wide">
                {detail.status}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-[#9fb3cf]">Priority:</span>
              <span className="text-[#facc15] font-bold uppercase tracking-wide">
                {detail.priority}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-[#9fb3cf]">Reported Date:</span>
              <span className="text-white font-medium">
                {detail.reportedDate}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-[#9fb3cf]">Assigned Contractor:</span>
              <span className="text-white font-medium">
                {detail.assignedContractor}
              </span>
            </div>
          </div>
        </div>

        {/* Section: ISSUE DESCRIPTION */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#9fb3cf]/80">
            ISSUE DESCRIPTION
          </h3>

          <div className="bg-[#080d19] border border-white/5 rounded-xl p-4 text-xs sm:text-sm text-slate-300 leading-relaxed">
            {detail.description}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-end gap-3 pt-6 border-t border-white/5 mt-auto">
          <button
            type="button"
            onClick={() => {
              if (onAssignClick && detail) {
                onAssignClick(detail);
              }
            }}
            className="bg-[#a855f7] hover:bg-[#9333ea] text-white px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer shadow-md shadow-purple-950/30"
          >
            Assign Contractor Vendor
          </button>

          <button
            type="button"
            onClick={() => onOpenChange(false)}
            className="bg-[#0c1322] border border-white/10 hover:bg-white/10 text-white px-5 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-colors cursor-pointer"
          >
            Close View
          </button>
        </div>
      </div>
    </ReusableSheet>
  );
};

export default WorkOrderDetailSheet;

