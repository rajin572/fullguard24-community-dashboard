import React from "react";
import { AlertTriangle, X } from "lucide-react";
import ReuseableModal from "@/Components/ui/CustomUi/ReuseableModal";
import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";
import { useGetSosAlertDetailsQuery } from "@/redux/features/security/securityApi";
import { cn } from "@/lib/utils";
import { formatReportedTime, lotLabel, personName, SOS_STATUS_CONFIG, sosMapUrl } from "./securityConstants";

interface SosAlertDetailModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  alertId: number | null;
}

const SECTION_LABEL = "text-[10px] font-bold tracking-wider uppercase text-[#64748b] block mb-2";
const BOX = "rounded-xl border border-white/5 bg-[#080d19] p-4 grid grid-cols-2 gap-y-3 gap-x-4";

const Info: React.FC<{ label: string; children: React.ReactNode }> = ({ label, children }) => (
  <div className="min-w-0">
    <span className="text-[11px] text-[#64748b] block">{label}</span>
    <span className="text-sm font-semibold text-white mt-0.5 block break-words">{children}</span>
  </div>
);

const SosAlertDetailModal: React.FC<SosAlertDetailModalProps> = ({ open, onOpenChange, alertId }) => {
  // GET /v1/panic-alerts/:id
  const { data, isFetching, isError } = useGetSosAlertDetailsQuery(alertId ?? 0, {
    skip: !open || alertId == null,
    refetchOnMountOrArgChange: true,
  });
  const alert = data?.data;

  const renderBody = () => {
    if (isFetching && !alert) {
      return (
        <div className="py-16 flex justify-center">
          <SpinLoader />
        </div>
      );
    }
    if (isError || !alert) {
      return <p className="py-12 text-center text-sm text-red-300">Couldn't load this SOS alert.</p>;
    }

    const isActive = alert.status === "active";
    const config = SOS_STATUS_CONFIG[alert.status];
    const mapUrl = sosMapUrl(alert);

    return (
      <div className="space-y-4">
        <div className={cn("flex items-start gap-3 pb-4 border-b", isActive ? "border-rose-500/20" : "border-white/5")}>
          <div
            className={cn(
              "p-2.5 rounded-xl border shrink-0",
              isActive ? "bg-rose-500/20 text-rose-400 border-rose-500/30" : "bg-white/5 text-[#9fb3cf] border-white/10"
            )}
          >
            <AlertTriangle className="size-5" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs font-bold tracking-wider uppercase text-[#38bdf8]">{alert.alert_code}</span>
              <span className={cn("px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase border", config?.className)}>
                {config?.label ?? alert.status}
              </span>
            </div>
            <h2 className="text-lg font-bold text-white mt-1">
              {[personName(alert.user) ?? "Resident", lotLabel(alert.lot_number ?? alert.resident?.lot_number)]
                .filter(Boolean)
                .join(" • ")}
            </h2>
            {alert.community?.name && <p className="text-xs text-[#9fb3cf] mt-0.5">{alert.community.name}</p>}
          </div>
        </div>

        <div>
          <span className={SECTION_LABEL}>RESIDENT CONTACT</span>
          <div className={BOX}>
            <Info label="Phone">{alert.user?.phone ?? "—"}</Info>
            <Info label="Email">{alert.user?.email ?? "—"}</Info>
          </div>
        </div>

        <div>
          <span className={SECTION_LABEL}>TIMELINE</span>
          <div className={BOX}>
            <Info label="Triggered">{formatReportedTime(alert.triggered_at ?? alert.created_at)}</Info>
            <Info label="Dispatched">{formatReportedTime(alert.dispatched_at)}</Info>
            <Info label="Resolved">{formatReportedTime(alert.resolved_at)}</Info>
            <Info label="Cancelled">{formatReportedTime(alert.cancelled_at)}</Info>
          </div>
        </div>

        <div>
          <span className={SECTION_LABEL}>RESPONSE</span>
          <div className={BOX}>
            <Info label="Responding Officer">{alert.responding_officer ?? "Not assigned"}</Info>
            <Info label="Patrol Unit">{alert.patrol_unit ?? "—"}</Info>
            <Info label="Patrol Phone">{alert.patrol_phone ?? "—"}</Info>
            <Info label="ETA">{alert.eta_minutes != null ? `${alert.eta_minutes} min` : "—"}</Info>
          </div>
        </div>

        <div>
          <span className={SECTION_LABEL}>LOCATION & AUDIO</span>
          <div className={BOX}>
            <Info label="GPS">
              {mapUrl ? (
                <a
                  href={mapUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#60a5fa] hover:text-[#93c5fd] underline underline-offset-2"
                >
                  {alert.latitude?.toFixed(4)}, {alert.longitude?.toFixed(4)}
                </a>
              ) : (
                "—"
              )}
            </Info>
            <Info label="Audio Stream">
              <span className={alert.is_audio_streaming ? "text-emerald-400" : "text-[#9fb3cf]"}>
                {alert.is_audio_streaming ? (alert.is_audio_muted ? "Streaming (muted)" : "Live") : "Not streaming"}
              </span>
            </Info>
          </div>
        </div>

        <div className="flex justify-end pt-1">
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            className="bg-[#2061ef] hover:bg-[#1a4ec4] text-white px-6 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    );
  };

  return (
    <ReuseableModal
      open={open}
      onOpenChange={onOpenChange}
      title={alert?.alert_code ?? "SOS Alert"}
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
  );
};

export default SosAlertDetailModal;
