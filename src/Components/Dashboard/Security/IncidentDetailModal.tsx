import React, { useState } from "react";
import { X } from "lucide-react";
import ReuseableModal from "@/Components/ui/CustomUi/ReuseableModal";
import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";
import AttachmentViewerModal from "@/Components/Dashboard/VerificationRequests/AttachmentViewerModal";
import { attachmentFileName } from "@/Components/Dashboard/Governance/Documents/documentConstants";
import { useGetIncidentDetailsQuery } from "@/redux/features/security/securityApi";
import { cn } from "@/lib/utils";
import IncidentStatusBadge from "./IncidentStatusBadge";
import { formatReportedTime, incidentCode, lotLabel, personName, SEVERITY_CLASS } from "./securityConstants";

interface IncidentDetailModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  incidentId: number | null;
}

const Row: React.FC<{ label: string; children: React.ReactNode }> = ({ label, children }) => (
  <div className="flex items-start justify-between gap-4">
    <span className="text-[#9fb3cf]/70 shrink-0">{label}:</span>
    <span className="text-white font-medium text-right min-w-0 break-words">{children}</span>
  </div>
);

const IncidentDetailModal: React.FC<IncidentDetailModalProps> = ({ open, onOpenChange, incidentId }) => {
  const [viewerIndex, setViewerIndex] = useState<number | null>(null);

  // GET /v1/incident/:id
  const { data, isFetching, isError } = useGetIncidentDetailsQuery(incidentId ?? 0, {
    skip: !open || incidentId == null,
    refetchOnMountOrArgChange: true,
  });
  const incident = data?.data;
  const attachments = incident?.attachments ?? [];

  const renderBody = () => {
    if (isFetching && !incident) {
      return (
        <div className="py-16 flex justify-center">
          <SpinLoader />
        </div>
      );
    }
    if (isError || !incident) {
      return <p className="py-12 text-center text-sm text-red-300">Couldn't load this incident.</p>;
    }

    const reporter = personName(incident.user);
    const lot = lotLabel(incident.resident?.lot_number);

    return (
      <div className="flex flex-col gap-4">
        <div>
          <span className="bg-[#7c3aed]/20 text-[#c4b5fd] border border-[#7c3aed]/40 text-[10px] font-bold px-2.5 py-0.5 rounded tracking-wider uppercase inline-block">
            {incident.classification}
          </span>
          <h2 className="text-xl font-bold text-white mt-2">Incident Detail: #{incidentCode(incident.id)}</h2>
        </div>

        <div className="space-y-2.5 text-sm border-t border-white/5 pt-3">
          <Row label="Location">{incident.location_details || "—"}</Row>
          <Row label="Reported By">
            {[reporter, lot].filter(Boolean).join(" • ") || "—"}
            {incident.user?.phone && <span className="block text-xs text-[#9fb3cf]">{incident.user.phone}</span>}
          </Row>
          <Row label="Reported Time">{formatReportedTime(incident.created_at)}</Row>
          {incident.category && (
            <Row label="Category">
              <span
                className={cn(
                  "px-2.5 py-0.5 rounded-full text-xs font-medium border capitalize inline-block",
                  SEVERITY_CLASS[incident.category.toLowerCase()] ?? "bg-white/5 text-[#9fb3cf] border-white/10"
                )}
              >
                {incident.category}
              </span>
            </Row>
          )}
          <Row label="Current Status">
            <IncidentStatusBadge status={incident.status} />
          </Row>
          <Row label="Assigned Officer">
            {[incident.assigned_officer, incident.assigned_unit].filter(Boolean).join(" • ") || "Not assigned"}
          </Row>
        </div>

        {incident.details && (
          <div className="bg-[#080d19] border border-white/5 rounded-xl p-4 text-sm text-slate-300 leading-relaxed whitespace-pre-line">
            &ldquo;{incident.details}&rdquo;
          </div>
        )}

        {attachments.length > 0 && (
          <div>
            <span className="text-[10px] font-bold tracking-wider uppercase text-[#64748b] block mb-2">
              ATTACHMENTS ({attachments.length})
            </span>
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
              {attachments.map((url, index) => (
                <button
                  key={url}
                  type="button"
                  onClick={() => setViewerIndex(index)}
                  className="aspect-square rounded-lg overflow-hidden border border-white/10 hover:border-white/30 bg-[#080d19] cursor-pointer"
                  title={attachmentFileName(url)}
                >
                  <img src={url} alt={`Attachment ${index + 1}`} className="size-full object-cover" />
                </button>
              ))}
            </div>
          </div>
        )}

        {incident.logs.length > 0 && (
          <div>
            <span className="text-[10px] font-bold tracking-wider uppercase text-[#64748b] block mb-2">ACTIVITY LOG</span>
            <ol className="border-l border-white/10 ml-1.5 space-y-3">
              {incident.logs.map((log) => (
                <li key={log.id} className="relative pl-4">
                  <span className="absolute -left-[5px] top-1.5 size-2.5 rounded-full bg-[#2061ef]" />
                  <p className="text-sm font-semibold text-white">{log.title}</p>
                  <p className="text-xs text-[#9fb3cf]">
                    {[log.subtitle, personName(log.actor)].filter(Boolean).join(" • ")}
                  </p>
                  <p className="text-[11px] text-[#64748b] mt-0.5">{formatReportedTime(log.occurred_at)}</p>
                </li>
              ))}
            </ol>
          </div>
        )}

        <div className="flex justify-end pt-1">
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            className="w-full sm:w-auto bg-[#2061ef] hover:bg-[#1a4ec4] text-white px-6 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer shadow-sm"
          >
            Close View
          </button>
        </div>
      </div>
    );
  };

  return (
    <>
      <ReuseableModal
        open={open}
        onOpenChange={onOpenChange}
        title={incident ? `Incident ${incidentCode(incident.id)}` : "Incident Detail"}
        className="bg-[#0c1322] border-white/10 text-white max-w-lg p-6 rounded-2xl"
        showCloseButton={false}
        headerClassName="hidden"
        bodyClassName="py-0 px-0"
      >
        <button
          type="button"
          aria-label="Close"
          onClick={() => onOpenChange(false)}
          className="absolute top-4 right-4 text-[#9fb3cf] hover:text-white cursor-pointer"
        >
          <X className="size-4" />
        </button>
        {renderBody()}
      </ReuseableModal>

      <AttachmentViewerModal
        open={viewerIndex != null}
        onOpenChange={(next) => !next && setViewerIndex(null)}
        proofs={attachments.map((url, index) => ({
          id: url,
          name: `Attachment ${index + 1}`,
          fileName: attachmentFileName(url),
          url,
        }))}
        initialIndex={viewerIndex ?? 0}
      />
    </>
  );
};

export default IncidentDetailModal;
