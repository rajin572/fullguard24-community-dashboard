import React, { useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Volume2,
  Radio,
  Building2,
  UserCheck,
  RotateCcw,
} from "lucide-react";
import { ISosAlertItem } from "@/types";
import { DUMMY_ACTIVE_SOS_ALERT } from "./securityDummyData";
// import { useGetSosAlertsQuery, useResolveSosAlertMutation } from "@/redux/features/security/securityApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

interface ResidentSosAlertsViewProps {
  initialAlert?: ISosAlertItem | null;
}

const ResidentSosAlertsView: React.FC<ResidentSosAlertsViewProps> = ({
  initialAlert = DUMMY_ACTIVE_SOS_ALERT,
}) => {
  // Local state to toggle between Active Emergency and All Clear view
  const [activeAlert, setActiveAlert] = useState<ISosAlertItem | null>(initialAlert);

  // TODO: wire to useGetSosAlertsQuery and useResolveSosAlertMutation once endpoints exist.
  /*
  const { data: sosData, isFetching } = useGetSosAlertsQuery(undefined, {
    refetchOnMountOrArgChange: true,
  });
  const [resolveSosAlert, { isLoading: isResolving }] = useResolveSosAlertMutation();

  const handleResolveAlert = async (id: string) => {
    const res = await tryCatchWrapper(
      resolveSosAlert,
      {
        params: { id },
        body: { status: "RESOLVED", notes: "Emergency resolved on site." },
      },
      {
        toastLoadingMessage: "Resolving SOS alert...",
        toastSuccessMessage: "SOS alert resolved successfully",
      }
    );
    if (res?.success) {
      setActiveAlert(null);
    }
  };
  */

  const handleToggleState = () => {
    if (activeAlert) {
      setActiveAlert(null);
    } else {
      setActiveAlert(DUMMY_ACTIVE_SOS_ALERT);
    }
  };

  return (
    <div className="space-y-4">
      {/* State Switcher for Review / Demonstration */}
      <div className="flex justify-end items-center gap-2">
        <button
          type="button"
          onClick={handleToggleState}
          className="text-[11px] text-[#9fb3cf] hover:text-white bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer"
        >
          <RotateCcw className="size-3" />
          <span>Toggle View ({activeAlert ? "All Clear State" : "Active Emergency State"})</span>
        </button>
      </div>

      {activeAlert ? (
        /* Active Emergency State (matches media_1791381186245_096dcef8.png) */
        <div className="bg-[#180a13] border border-rose-500/50 rounded-2xl p-6 sm:p-7 shadow-2xl shadow-rose-950/20 relative overflow-hidden transition-all">
          {/* Subtle glowing ambient pulse */}
          <div className="absolute -top-24 -right-24 size-48 bg-rose-500/10 rounded-full blur-3xl pointer-events-none" />

          {/* Top Row: Type Badge, Resident Name & Lot, Timestamp, Status */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-rose-500/20 pb-5">
            <div className="flex items-start gap-3">
              <div className="p-2.5 rounded-xl bg-rose-500/20 text-rose-400 border border-rose-500/30 shrink-0 mt-0.5">
                <AlertTriangle className="size-6 text-rose-400 stroke-[2.2]" />
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="bg-[#521327] text-[#f87171] border border-rose-500/40 text-[10px] font-bold px-2.5 py-0.5 rounded tracking-wider uppercase inline-block">
                    {activeAlert.alertType}
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight mt-1.5">
                  {activeAlert.residentName} • {activeAlert.lot}
                </h2>
              </div>
            </div>

            <div className="text-left sm:text-right shrink-0">
              <div className="text-sm font-medium text-slate-300">
                {activeAlert.time}
              </div>
              <div className="text-sm font-bold text-rose-400 tracking-wide mt-0.5">
                Status: {activeAlert.status}
              </div>
            </div>
          </div>

          {/* 3 Detail Sub-Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
            {/* Card 1: ASSIGNED UNIT */}
            <div className="bg-[#0f0b14] border border-white/5 rounded-xl p-4.5 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-[#9fb3cf] text-[11px] font-bold tracking-wider uppercase">
                  <UserCheck className="size-3.5 text-[#9fb3cf]" />
                  <span>ASSIGNED UNIT</span>
                </div>
                <div className="text-base font-bold text-white mt-2.5">
                  {activeAlert.assignedUnit.officerName}
                </div>
                <div className="text-xs text-[#9fb3cf] mt-1 leading-relaxed">
                  {activeAlert.assignedUnit.post}
                </div>
              </div>
            </div>

            {/* Card 2: AUDIO STREAM */}
            <div className="bg-[#0f0b14] border border-white/5 rounded-xl p-4.5 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-[#9fb3cf] text-[11px] font-bold tracking-wider uppercase">
                  <Volume2 className="size-3.5 text-[#9fb3cf]" />
                  <span>AUDIO STREAM</span>
                </div>
                <div className="flex items-center gap-2 mt-3">
                  <span className="size-2.5 rounded-full bg-emerald-400 animate-pulse shrink-0" />
                  <span className="text-sm font-semibold text-emerald-400">
                    {activeAlert.audioStream.label}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-[#9fb3cf] mt-2">
                  <Radio className="size-3.5 text-emerald-400" />
                  <span>Channel encrypted &amp; recording</span>
                </div>
              </div>
            </div>

            {/* Card 3: AUTHORITIES NOTIFIED */}
            <div className="bg-[#0f0b14] border border-white/5 rounded-xl p-4.5 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-[#9fb3cf] text-[11px] font-bold tracking-wider uppercase">
                  <Building2 className="size-3.5 text-[#9fb3cf]" />
                  <span>AUTHORITIES NOTIFIED</span>
                </div>
                <div className="text-base font-bold text-[#38bdf8] mt-2.5">
                  {activeAlert.authoritiesNotified.station}
                </div>
                <div className="text-xs text-[#9fb3cf] mt-1 leading-relaxed">
                  {activeAlert.authoritiesNotified.status}
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* All Clear State (matches media_1791381186247_d6a6c45f.png) */
        <div className="bg-[#0c1322] border border-white/10 rounded-2xl p-16 sm:p-20 text-center flex flex-col items-center justify-center min-h-[420px] shadow-sm">
          <div className="size-14 rounded-full border-2 border-emerald-400 text-emerald-400 flex items-center justify-center bg-emerald-500/10 mb-5">
            <CheckCircle2 className="size-8 stroke-[2.2]" />
          </div>

          <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">
            All Clear • No Active Resident SOS Alarms
          </h3>

          <p className="text-xs sm:text-sm text-[#9fb3cf] max-w-lg mt-2 leading-relaxed">
            Phoenix Park Village 2 security perimeter is peaceful. SOS panic alerts triggered by residents will appear immediately here.
          </p>
        </div>
      )}
    </div>
  );
};

export default ResidentSosAlertsView;

