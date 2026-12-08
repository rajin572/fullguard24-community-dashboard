import React, { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import ReuseFilterSelect from "@/Components/ui/CustomUi/ReuseForm/ReuseFilterSelect";
import ReusablePagination from "@/Components/ui/CustomUi/ReusablePagination";
import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";
import { ISosAlert, SosAlertStatus } from "@/types";
import { useGetSosAlertsQuery } from "@/redux/features/security/securityApi";
import { MAX_PAGE_LIMIT } from "@/utils/authSession";
import SosAlertCard from "./SosAlertCard";
import { SOS_STATUS_CONFIG, SOS_STATUS_FILTER_OPTIONS } from "./securityConstants";

interface ResidentSosAlertsViewProps {
  onViewDetails: (alert: ISosAlert) => void;
}

const ResidentSosAlertsView: React.FC<ResidentSosAlertsViewProps> = ({ onViewDetails }) => {
  const [status, setStatus] = useState("ALL");
  const [page, setPage] = useState(1);

  // GET /v1/panic-alerts?page=&per_page=&status=
  const { data, isFetching, isError } = useGetSosAlertsQuery(
    {
      page,
      per_page: MAX_PAGE_LIMIT,
      status: status in SOS_STATUS_CONFIG ? (status as SosAlertStatus) : undefined,
    },
    { refetchOnMountOrArgChange: true }
  );
  const alerts = data?.data?.data ?? [];
  const total = data?.data?.total ?? 0;
  const showAllClear = status === "ALL" || status === "active";

  const renderList = () => {
    if (isFetching) {
      return (
        <div className="py-20 flex justify-center">
          <SpinLoader />
        </div>
      );
    }
    if (isError) {
      return <div className="py-16 text-center text-sm text-red-300">Couldn't load SOS alerts. Please try again.</div>;
    }
    if (alerts.length === 0 && showAllClear) {
      return (
        <div className="bg-[#0c1322] border border-white/10 rounded-2xl p-16 sm:p-20 text-center flex flex-col items-center justify-center min-h-[420px] shadow-sm">
          <div className="size-14 rounded-full border-2 border-emerald-400 text-emerald-400 flex items-center justify-center bg-emerald-500/10 mb-5">
            <CheckCircle2 className="size-8 stroke-[2.2]" />
          </div>
          <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">
            All Clear • No Active Resident SOS Alarms
          </h3>
          <p className="text-xs sm:text-sm text-[#9fb3cf] max-w-lg mt-2 leading-relaxed">
            The community security perimeter is peaceful. SOS panic alerts triggered by residents will appear here.
          </p>
        </div>
      );
    }
    if (alerts.length === 0) {
      return (
        <div className="py-16 text-center text-sm text-[#9fb3cf] rounded-2xl border border-white/10 bg-[#0c1322]">
          No {SOS_STATUS_CONFIG[status as SosAlertStatus]?.label.toLowerCase()} SOS alerts.
        </div>
      );
    }
    return (
      <div className="space-y-4">
        {alerts.map((alert) => (
          <SosAlertCard key={alert.id} alert={alert} onViewDetails={onViewDetails} />
        ))}
      </div>
    );
  };

  return (
    <div className="space-y-4">
      <div className="bg-[#0c1322] border border-white/10 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
        <span className="text-xs text-[#9fb3cf] font-medium">
          {total} SOS alert{total === 1 ? "" : "s"}
        </span>
        <div className="w-44 self-end sm:self-auto">
          <ReuseFilterSelect
            value={status}
            onChange={(value) => {
              setStatus(value);
              setPage(1);
            }}
            options={SOS_STATUS_FILTER_OPTIONS}
            placeholder="All Statuses"
          />
        </div>
      </div>

      {renderList()}

      {total > MAX_PAGE_LIMIT && (
        <ReusablePagination currentPage={page} setCurrentPage={setPage} limit={MAX_PAGE_LIMIT} total={total} />
      )}
    </div>
  );
};

export default ResidentSosAlertsView;
