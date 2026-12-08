import React, { useState } from "react";
import ReusableSheet from "@/Components/ui/CustomUi/ReuseableSheet";
import ConfirmModal from "@/Components/ui/CustomUi/Modal/ConfirmModal";
import { Skeleton } from "@/Components/ui/skeleton";
import { IWorkOrder } from "@/types";
import {
  useGetWorkOrderDetailsQuery,
  useResolveWorkOrderMutation,
} from "@/redux/features/maintenance/maintenanceApi";
import { apiErrorMessage } from "@/Components/Dashboard/Households/residentDisplay";
import tryCatchWrapper from "@/utils/tryCatchWrapper";
import { formatDate, formetDateAndTime } from "@/utils/dateFormet";
import { cn } from "@/lib/utils";
import AssignVendorModal from "./AssignVendorModal";
import {
  isUrgentPriority,
  workOrderPriorityLabel,
  workOrderStatusBadge,
  workOrderStatusLabel,
} from "./workOrderDisplay";
import { useCanManage } from "@/hooks/usePermissions";

interface WorkOrderDetailSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Row from the list; the sheet loads the full record by its id. */
  workOrder: IWorkOrder | null;
}

const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <h3 className="text-xs font-bold uppercase tracking-wider text-[#9fb3cf]/80">{children}</h3>
);

const InfoRow = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <div className="flex items-center justify-between gap-4">
    <span className="text-[#9fb3cf] shrink-0">{label}</span>
    <span className="text-right">{children}</span>
  </div>
);

const WorkOrderDetailSheet: React.FC<WorkOrderDetailSheetProps> = ({
  open,
  onOpenChange,
  workOrder,
}) => {
  const canManage = useCanManage();
  const [isAssignOpen, setIsAssignOpen] = useState(false);
  const [isCompleteConfirmOpen, setIsCompleteConfirmOpen] = useState(false);

  const { data, isFetching, isError, error } = useGetWorkOrderDetailsQuery(workOrder?.id ?? 0, {
    skip: !open || !workOrder,
    refetchOnMountOrArgChange: true,
  });
  const [resolveWorkOrder, { isLoading: isResolving }] = useResolveWorkOrderMutation();

  if (!workOrder) return null;

  const detail = data?.data;
  const attachments = detail?.attachments ?? [];
  const logs = detail?.logs ?? [];
  const reporter = workOrder.user ? `${workOrder.user.first_name} ${workOrder.user.last_name}`.trim() : null;
  const canAssignVendor = canManage && !!detail && detail.vendor_id == null && detail.status !== "completed";
  const canComplete = canManage && detail?.status === "in_progress";

  // POST /v1/work-orders/:id/resolve
  const handleComplete = async () => {
    const res = await tryCatchWrapper(
      resolveWorkOrder,
      { params: { id: workOrder.id } },
      { toastLoadingMessage: "Completing work order..." }
    );
    if (res?.success) setIsCompleteConfirmOpen(false);
  };

  const renderBody = () => {
    if (!detail && isFetching) {
      return (
        <div className="space-y-4 py-2">
          <Skeleton className="h-36 rounded-xl bg-white/5" />
          <Skeleton className="h-24 rounded-xl bg-white/5" />
          <Skeleton className="h-32 rounded-xl bg-white/5" />
        </div>
      );
    }
    if (isError || !detail) {
      return (
        <div className="rounded-xl border border-red-500/30 bg-red-500/5 p-4 text-center text-sm text-red-300">
          {apiErrorMessage(error, "Couldn't load this work order.")}
        </div>
      );
    }

    return (
      <div className={cn("flex flex-col gap-6 py-2 transition-opacity", isFetching && "opacity-60")}>
        {/* Section: TICKET OVERVIEW */}
        <div className="space-y-3">
          <SectionTitle>TICKET OVERVIEW</SectionTitle>

          <div className="space-y-3 text-sm border-t border-white/5 pt-3">
            <InfoRow label="Ticket ID:">
              <span className="font-mono text-slate-300 font-medium">{detail.ticket_number}</span>
            </InfoRow>
            <InfoRow label="Status:">
              <span
                className={cn(
                  "px-3 py-1 rounded-md text-[10px] font-bold tracking-wider uppercase inline-block border",
                  workOrderStatusBadge(detail.status)
                )}
              >
                {workOrderStatusLabel(detail.status)}
              </span>
            </InfoRow>
            <InfoRow label="Priority:">
              <span
                className={cn(
                  "font-bold uppercase tracking-wide",
                  isUrgentPriority(detail.priority) ? "text-[#facc15]" : "text-[#9fb3cf]"
                )}
              >
                {workOrderPriorityLabel(detail.priority)}
              </span>
            </InfoRow>
            <InfoRow label="Reported Date:">
              <span className="text-white font-medium">{formatDate(detail.created_at)}</span>
            </InfoRow>
            {reporter && (
              <InfoRow label="Reported By:">
                <span className="text-white font-medium">{reporter}</span>
              </InfoRow>
            )}
            <InfoRow label="Assigned Contractor:">
              {detail.vendor ? (
                <span className="flex flex-col items-end">
                  <span className="text-white font-medium">{detail.vendor.company_name}</span>
                  <span className="text-[11px] text-[#9fb3cf]">
                    {[detail.vendor.contact_person, detail.vendor.phone].filter(Boolean).join(" • ")}
                  </span>
                </span>
              ) : (
                <span className="text-[#9fb3cf] italic">Unassigned</span>
              )}
            </InfoRow>
          </div>
        </div>

        {/* Section: ISSUE DESCRIPTION */}
        <div className="space-y-3">
          <SectionTitle>ISSUE DESCRIPTION</SectionTitle>
          <div className="bg-[#080d19] border border-white/5 rounded-xl p-4 text-xs sm:text-sm text-slate-300 leading-relaxed whitespace-pre-line">
            {detail.description}
          </div>
        </div>

        {/* Section: ATTACHMENTS */}
        {attachments.length > 0 && (
          <div className="space-y-3">
            <SectionTitle>ATTACHMENTS ({attachments.length})</SectionTitle>
            <div className="grid grid-cols-3 gap-2.5">
              {attachments.map((url, index) => (
                <a
                  key={url}
                  href={url}
                  target="_blank"
                  rel="noreferrer"
                  className="block aspect-square overflow-hidden rounded-lg border border-white/10 bg-[#080d19] hover:border-white/30 transition-colors"
                >
                  <img
                    src={url}
                    alt={`Attachment ${index + 1}`}
                    loading="lazy"
                    className="size-full object-cover"
                  />
                </a>
              ))}
            </div>
          </div>
        )}

        {/* Section: ACTIVITY LOG */}
        {logs.length > 0 && (
          <div className="space-y-3">
            <SectionTitle>ACTIVITY LOG</SectionTitle>
            <ol className="relative space-y-4 border-l border-white/10 ml-1.5 pl-5">
              {logs.map((log) => (
                <li key={log.id} className="relative">
                  <span className="absolute -left-[25px] top-1 size-2.5 rounded-full bg-[#a855f7] ring-4 ring-[#0a0f1d]" />
                  <p className="text-sm font-semibold text-white">{log.title}</p>
                  {log.subtitle && <p className="text-xs text-[#9fb3cf] mt-0.5">{log.subtitle}</p>}
                  <p className="text-[11px] text-[#9fb3cf]/70 mt-1">{formetDateAndTime(log.occurred_at)}</p>
                </li>
              ))}
            </ol>
          </div>
        )}

        {/* Footer Actions */}
        <div className="flex flex-wrap items-center justify-end gap-3 pt-6 border-t border-white/5 mt-auto">
          {canAssignVendor && (
            <button
              type="button"
              onClick={() => setIsAssignOpen(true)}
              className="bg-[#a855f7] hover:bg-[#9333ea] text-white px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer shadow-md shadow-purple-950/30"
            >
              Assign Vendor
            </button>
          )}

          {canComplete && (
            <button
              type="button"
              onClick={() => setIsCompleteConfirmOpen(true)}
              className="bg-[#11c186] hover:bg-[#0ea371] text-white px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
            >
              Complete
            </button>
          )}

          <button
            type="button"
            onClick={() => onOpenChange(false)}
            className="bg-[#0c1322] border border-white/10 hover:bg-white/10 text-white px-5 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-colors cursor-pointer"
          >
            Close View
          </button>
        </div>
      </div>
    );
  };

  return (
    <>
      <ReusableSheet
        open={open}
        onOpenChange={onOpenChange}
        side="right"
        width="sm:max-w-lg"
        className="bg-[#0a0f1d] border-l border-white/10 text-white overflow-y-auto"
        headerClassName="border-b border-white/10 px-6 pt-7 pb-5"
        title={
          <div className="flex flex-col items-start text-left">
            <span className="bg-[#7c3aed]/20 text-[#c4b5fd] border border-[#7c3aed]/40 text-[10px] font-bold px-2.5 py-0.5 rounded tracking-wider uppercase inline-block mb-2">
              {workOrder.category}
            </span>
            <h2 className="text-xl font-bold text-white tracking-tight">{workOrder.issue_title}</h2>
            <p className="text-xs text-[#9fb3cf] font-normal mt-1 leading-relaxed">
              Location: {workOrder.location_details}
            </p>
          </div>
        }
      >
        {renderBody()}
      </ReusableSheet>

      <AssignVendorModal
        open={isAssignOpen}
        onOpenChange={setIsAssignOpen}
        workOrderId={workOrder.id}
        ticketNumber={workOrder.ticket_number}
        issueTitle={workOrder.issue_title}
      />

      <ConfirmModal<IWorkOrder>
        open={isCompleteConfirmOpen}
        onCancel={() => setIsCompleteConfirmOpen(false)}
        currentRecord={workOrder}
        onConfirm={handleComplete}
        title="Complete Work Order"
        description={`Mark ${workOrder.ticket_number} as completed? The work is done and verified.`}
        confirmText="Complete"
        cancelText="Cancel"
        variant="success"
        iconPreset="accept"
        loading={isResolving}
      />
    </>
  );
};

export default WorkOrderDetailSheet;
