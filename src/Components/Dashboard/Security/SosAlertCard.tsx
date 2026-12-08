import React from "react";
import { AlertTriangle, MapPin, Radio, UserCheck, Volume2, VolumeX } from "lucide-react";
import { ISosAlert } from "@/types";
import { cn } from "@/lib/utils";
import { formatReportedTime, lotLabel, personName, SOS_STATUS_CONFIG, sosMapUrl } from "./securityConstants";

interface SosAlertCardProps {
  alert: ISosAlert;
  onViewDetails: (alert: ISosAlert) => void;
}

const SUB_CARD = "bg-[#0f0b14]/80 border border-white/5 rounded-xl p-4";
const SUB_LABEL = "flex items-center gap-2 text-[#9fb3cf] text-[11px] font-bold tracking-wider uppercase";

/** Active alerts render as the red emergency card; other statuses use a calmer card in their own colour. */
const SosAlertCard: React.FC<SosAlertCardProps> = ({ alert, onViewDetails }) => {
  const isActive = alert.status === "active";
  const config = SOS_STATUS_CONFIG[alert.status];
  const lot = lotLabel(alert.lot_number ?? alert.resident?.lot_number);
  const mapUrl = sosMapUrl(alert);
  const responder = [alert.responding_officer, alert.patrol_unit].filter(Boolean).join(" • ");

  return (
    <div
      className={cn(
        "border rounded-2xl p-5 sm:p-6 relative overflow-hidden shadow-sm",
        config?.card ?? "bg-[#0c1322] border-white/10",
        isActive && "shadow-2xl"
      )}
    >
      {isActive && (
        <div className="absolute -top-24 -right-24 size-48 bg-rose-500/10 rounded-full blur-3xl pointer-events-none" />
      )}

      <div
        className={cn(
          "flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b pb-4",
          isActive ? "border-rose-500/20" : "border-white/5"
        )}
      >
        <div className="flex items-start gap-3 min-w-0">
          <div
            className={cn(
              "p-2.5 rounded-xl border shrink-0 mt-0.5",
              isActive ? "bg-rose-500/20 text-rose-400 border-rose-500/30" : "bg-white/5 text-[#9fb3cf] border-white/10"
            )}
          >
            <AlertTriangle className={cn("size-6 stroke-[2.2]", isActive && "animate-pulse")} />
          </div>
          <div className="min-w-0">
            <span
              className={cn(
                "text-[10px] font-bold px-2.5 py-0.5 rounded tracking-wider uppercase inline-block border",
                isActive ? "bg-[#521327] text-[#f87171] border-rose-500/40" : "bg-white/5 text-[#9fb3cf] border-white/10"
              )}
            >
              {alert.alert_code}
            </span>
            <h2
              className={cn(
                "font-bold text-white tracking-tight mt-1.5 truncate",
                isActive ? "text-xl sm:text-2xl" : "text-lg"
              )}
            >
              {[personName(alert.user) ?? "Resident", lot].filter(Boolean).join(" • ")}
            </h2>
          </div>
        </div>

        <div className="flex items-center gap-3 sm:flex-col sm:items-end shrink-0">
          <span className="text-sm font-medium text-slate-300">{formatReportedTime(alert.triggered_at ?? alert.created_at)}</span>
          <span className={cn("px-2.5 py-0.5 rounded-full text-xs font-bold uppercase border", config?.className)}>
            {config?.label ?? alert.status}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-5">
        <div className={SUB_CARD}>
          <div className={SUB_LABEL}>
            <UserCheck className="size-3.5" />
            <span>RESPONDING UNIT</span>
          </div>
          <div className="text-base font-bold text-white mt-2.5">{responder || "Awaiting dispatch"}</div>
          <div className="text-xs text-[#9fb3cf] mt-1">
            {[alert.patrol_phone, alert.eta_minutes != null ? `ETA ${alert.eta_minutes} min` : null]
              .filter(Boolean)
              .join(" • ") || "No officer assigned yet"}
          </div>
        </div>

        <div className={SUB_CARD}>
          <div className={SUB_LABEL}>
            {alert.is_audio_muted ? <VolumeX className="size-3.5" /> : <Volume2 className="size-3.5" />}
            <span>AUDIO STREAM</span>
          </div>
          <div className="flex items-center gap-2 mt-3">
            <span
              className={cn(
                "size-2.5 rounded-full shrink-0",
                alert.is_audio_streaming ? "bg-emerald-400 animate-pulse" : "bg-slate-500"
              )}
            />
            <span
              className={cn("text-sm font-semibold", alert.is_audio_streaming ? "text-emerald-400" : "text-[#9fb3cf]")}
            >
              {alert.is_audio_streaming ? (alert.is_audio_muted ? "Streaming (muted)" : "Live audio streaming") : "Not streaming"}
            </span>
          </div>
          {alert.audio_channel && (
            <div className="flex items-center gap-1.5 text-xs text-[#9fb3cf] mt-2 truncate">
              <Radio className="size-3.5 shrink-0" />
              <span className="truncate">{alert.audio_channel}</span>
            </div>
          )}
        </div>

        <div className={SUB_CARD}>
          <div className={SUB_LABEL}>
            <MapPin className="size-3.5" />
            <span>LOCATION</span>
          </div>
          <div className="text-base font-bold text-[#38bdf8] mt-2.5">{lot ?? "Unknown lot"}</div>
          {mapUrl ? (
            <a
              href={mapUrl}
              target="_blank"
              rel="noreferrer"
              className="text-xs text-[#60a5fa] hover:text-[#93c5fd] underline underline-offset-2 mt-1 inline-block"
            >
              {alert.latitude?.toFixed(4)}, {alert.longitude?.toFixed(4)} • Open in Maps
            </a>
          ) : (
            <div className="text-xs text-[#9fb3cf] mt-1">No GPS coordinates</div>
          )}
        </div>
      </div>

      <div className="flex justify-end mt-4">
        <button
          type="button"
          onClick={() => onViewDetails(alert)}
          className="bg-white/5 border border-white/10 hover:bg-white/10 text-white text-xs px-3.5 py-1.5 rounded-lg transition-colors font-medium cursor-pointer"
        >
          View Details
        </button>
      </div>
    </div>
  );
};

export default SosAlertCard;
