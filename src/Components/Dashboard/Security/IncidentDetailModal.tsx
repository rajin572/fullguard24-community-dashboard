import React from "react";
import ReuseableModal from "@/Components/ui/CustomUi/ReuseableModal";
import { IIncidentItem } from "@/types";
// import { useGetIncidentByIdQuery } from "@/redux/features/security/securityApi";

interface IncidentDetailModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  incident: IIncidentItem | null;
}

const IncidentDetailModal: React.FC<IncidentDetailModalProps> = ({
  open,
  onOpenChange,
  incident,
}) => {
  // TODO: wire to useGetIncidentByIdQuery once the endpoint exists.
  /*
  const { data: incidentDetailData, isFetching } = useGetIncidentByIdQuery(incident?._id ?? "", {
    skip: !open || !incident?._id,
    refetchOnMountOrArgChange: true,
  });
  const detail = incidentDetailData?.data ?? incident;
  */
  const detail = incident;

  if (!detail) return null;

  return (
    <ReuseableModal
      open={open}
      onOpenChange={onOpenChange}
      title=""
      className="bg-[#0c1322] border-white/10 text-white max-w-lg p-6 rounded-2xl"
      showCloseButton={false}
      headerClassName="hidden"
      bodyClassName="py-0 px-0"
    >
      <div className="flex flex-col gap-4">
        {/* Category Pill Tag */}
        <div>
          <span className="bg-[#7c3aed]/20 text-[#c4b5fd] border border-[#7c3aed]/40 text-[10px] font-bold px-2.5 py-0.5 rounded tracking-wider uppercase inline-block">
            {detail.category}
          </span>
          <h2 className="text-xl font-bold text-white mt-2">
            Incident Detail: #{detail.incidentId}
          </h2>
        </div>

        {/* Key Detail List */}
        <div className="space-y-2.5 text-sm border-t border-white/5 pt-3">
          <div className="flex items-start justify-between gap-4">
            <span className="text-[#9fb3cf]/70 shrink-0">Location:</span>
            <span className="text-white font-medium text-right">{detail.location}</span>
          </div>

          <div className="flex items-start justify-between gap-4">
            <span className="text-[#9fb3cf]/70 shrink-0">Reported Time:</span>
            <span className="text-white font-medium text-right">{detail.reportedTime}</span>
          </div>

          <div className="flex items-start justify-between gap-4">
            <span className="text-[#9fb3cf]/70 shrink-0">Current Status:</span>
            <span className="text-[#38bdf8] font-bold tracking-wide text-right">
              {detail.status}
            </span>
          </div>
        </div>

        {/* Description Quote Box */}
        <div className="bg-[#080d19] border border-white/5 rounded-xl p-4 text-sm text-slate-300 leading-relaxed mt-2">
          &ldquo;{detail.description}&rdquo;
        </div>

        {/* Footer Actions */}
        <div className="flex justify-end pt-3">
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            className="w-full sm:w-auto bg-[#2061ef] hover:bg-[#1a4ec4] text-white px-6 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer shadow-sm"
          >
            Close View
          </button>
        </div>
      </div>
    </ReuseableModal>
  );
};

export default IncidentDetailModal;
