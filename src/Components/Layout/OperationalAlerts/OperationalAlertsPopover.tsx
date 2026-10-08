import { useEffect, useRef, useState } from "react";
import { Bell } from "lucide-react";
import OperationalAlertCard from "./OperationalAlertCard";
import { DUMMY_OPERATIONAL_ALERTS } from "./operationalAlertsDummyData";
// import { useGetOperationalAlertsQuery } from "@/redux/features/dashboard/dashboardApi";

const CLOSE_DELAY_MS = 150;

const OperationalAlertsPopover = () => {
  const [isOpen, setIsOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // TODO: wire to useGetOperationalAlertsQuery once the endpoint exists.
  // const { data } = useGetOperationalAlertsQuery(undefined, { pollingInterval: 60000 });
  // const alertsData = data?.data;
  const alertsData = DUMMY_OPERATIONAL_ALERTS;

  const cancelClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  };

  const open = () => {
    cancelClose();
    setIsOpen(true);
  };

  const scheduleClose = () => {
    cancelClose();
    closeTimer.current = setTimeout(() => setIsOpen(false), CLOSE_DELAY_MS);
  };

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    const handlePointerDown = (event: PointerEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) setIsOpen(false);
    };
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [isOpen]);

  useEffect(
    () => () => {
      if (closeTimer.current) clearTimeout(closeTimer.current);
    },
    []
  );

  return (
    <>
      {isOpen && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-40 bg-black/60 backdrop-blur-[3px]"
        />
      )}

      <div
        ref={containerRef}
        className="relative z-50"
        onMouseEnter={open}
        onMouseLeave={scheduleClose}
      >
        <button
          type="button"
          aria-label="Operational alerts"
          aria-expanded={isOpen}
          onClick={open}
          className="cursor-pointer rounded-full border border-white/10 bg-[#10192c] p-2 shadow-sm transition-colors hover:bg-white/5"
        >
          <Bell className="size-5 text-white" />
        </button>

        {isOpen && alertsData && (
          <div
            role="dialog"
            aria-label="Operational alerts"
            className="absolute right-0 top-full mt-2 w-[21rem] rounded-xl border border-white/15 bg-[#11192e] p-2.5 text-white shadow-2xl"
          >
            <div className="flex items-start justify-between gap-3 px-1">
              <h2 className="text-sm font-semibold">Operational Alerts</h2>
              <span className="text-[9px] text-slate-400">{alertsData.estateName}</span>
            </div>

            <div className="mt-3 space-y-2">
              {alertsData.alerts.length === 0 ? (
                <p className="py-4 text-center text-xs text-secondbase-color">
                  No active alerts.
                </p>
              ) : (
                alertsData.alerts.map((alert) => (
                  <OperationalAlertCard
                    key={alert._id}
                    alert={alert}
                    onNavigate={() => setIsOpen(false)}
                  />
                ))
              )}
            </div>

            <p className="mt-3 text-center text-[9px] text-slate-400">
              {alertsData.statusMessage}
            </p>
          </div>
        )}
      </div>
    </>
  );
};

export default OperationalAlertsPopover;
