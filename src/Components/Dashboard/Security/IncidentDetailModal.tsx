import React, { useEffect, useState } from "react";
import { toast } from "sonner";
import ReuseableModal from "@/Components/ui/CustomUi/ReuseableModal";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/Components/ui/select";
import { IIncidentItem, IncidentStatus, IGuardRosterItem } from "@/types";
// import { useUpdateIncidentStatusMutation } from "@/redux/features/security/securityApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

const INCIDENT_STATUSES: IncidentStatus[] = [
  "REPORTED",
  "INVESTIGATING",
  "PATROL DISPATCHED",
  "RESOLVED",
];

const SELECT_TRIGGER_CLASS =
  "w-full bg-[#080d19] border-white/10 text-white rounded-xl text-xs sm:text-sm h-10";
const SELECT_CONTENT_CLASS = "bg-[#10192c] border-white/10 text-white";

interface IncidentDetailModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  incident: IIncidentItem | null;
  officers: IGuardRosterItem[];
  onStatusUpdated: (updated: IIncidentItem) => void;
}

const IncidentDetailModal: React.FC<IncidentDetailModalProps> = ({
  open,
  onOpenChange,
  incident,
  officers,
  onStatusUpdated,
}) => {
  const [status, setStatus] = useState<IncidentStatus>("REPORTED");
  const [officerId, setOfficerId] = useState("");

  useEffect(() => {
    if (open && incident) {
      setStatus(incident.status);
      setOfficerId(incident.assignedOfficer?._id ?? "");
    }
  }, [open, incident]);

  if (!incident) return null;

  const needsOfficer = status !== "REPORTED";
  const hasChanges =
    status !== incident.status || officerId !== (incident.assignedOfficer?._id ?? "");

  // TODO: wire to useUpdateIncidentStatusMutation once the endpoint exists.
  // const [updateIncidentStatus] = useUpdateIncidentStatusMutation();
  const handleUpdate = () => {
    if (needsOfficer && !officerId) {
      toast.error("Assign a security officer for this status.");
      return;
    }
    const officer = officers.find((item) => item._id === officerId);
    /*
    const res = await tryCatchWrapper(
      updateIncidentStatus,
      { id: incident._id, body: { status, assignedOfficerId: officerId || undefined } },
      { toastLoadingMessage: "Updating incident..." }
    );
    if (!res?.success) return;
    */
    onStatusUpdated({
      ...incident,
      status,
      assignedOfficer: officer
        ? { _id: officer._id, officerName: officer.officerName }
        : undefined,
    });
    toast.success("Incident status updated.");
    onOpenChange(false);
  };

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
        <div>
          <span className="bg-[#7c3aed]/20 text-[#c4b5fd] border border-[#7c3aed]/40 text-[10px] font-bold px-2.5 py-0.5 rounded tracking-wider uppercase inline-block">
            {incident.category}
          </span>
          <h2 className="text-xl font-bold text-white mt-2">
            Incident Detail: #{incident.incidentId}
          </h2>
        </div>

        <div className="space-y-2.5 text-sm border-t border-white/5 pt-3">
          <div className="flex items-start justify-between gap-4">
            <span className="text-[#9fb3cf]/70 shrink-0">Location:</span>
            <span className="text-white font-medium text-right">{incident.location}</span>
          </div>

          <div className="flex items-start justify-between gap-4">
            <span className="text-[#9fb3cf]/70 shrink-0">Reported Time:</span>
            <span className="text-white font-medium text-right">{incident.reportedTime}</span>
          </div>

          <div className="flex items-start justify-between gap-4">
            <span className="text-[#9fb3cf]/70 shrink-0">Current Status:</span>
            <span className="text-[#38bdf8] font-bold tracking-wide text-right">
              {incident.status}
            </span>
          </div>

          <div className="flex items-start justify-between gap-4">
            <span className="text-[#9fb3cf]/70 shrink-0">Assigned Officer:</span>
            <span className="text-white font-medium text-right">
              {incident.assignedOfficer?.officerName ?? "Not assigned"}
            </span>
          </div>
        </div>

        <div className="bg-[#080d19] border border-white/5 rounded-xl p-4 text-sm text-slate-300 leading-relaxed">
          &ldquo;{incident.description}&rdquo;
        </div>

        <div className="border-t border-white/5 pt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-[#9fb3cf]">Update Status</label>
            <Select value={status} onValueChange={(value) => setStatus(value as IncidentStatus)}>
              <SelectTrigger className={SELECT_TRIGGER_CLASS}>
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent className={SELECT_CONTENT_CLASS}>
                {INCIDENT_STATUSES.map((item) => (
                  <SelectItem key={item} value={item}>
                    {item}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-[#9fb3cf]">
              Assign Security Officer
              {needsOfficer && <span className="text-rose-400"> *</span>}
            </label>
            <Select value={officerId} onValueChange={setOfficerId}>
              <SelectTrigger className={SELECT_TRIGGER_CLASS}>
                <SelectValue placeholder="Select officer" />
              </SelectTrigger>
              <SelectContent className={SELECT_CONTENT_CLASS}>
                {officers.map((officer) => (
                  <SelectItem key={officer._id} value={officer._id}>
                    {officer.officerName} · {officer.badgeNumber}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="flex flex-col-reverse sm:flex-row justify-end gap-2 pt-1">
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            className="bg-white/5 border border-white/10 hover:bg-white/10 text-white px-6 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
          >
            Close View
          </button>
          <button
            type="button"
            onClick={handleUpdate}
            disabled={!hasChanges}
            className="bg-[#2061ef] hover:bg-[#1a4ec4] disabled:opacity-50 disabled:cursor-not-allowed text-white px-6 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer shadow-sm"
          >
            Update Status
          </button>
        </div>
      </div>
    </ReuseableModal>
  );
};

export default IncidentDetailModal;
