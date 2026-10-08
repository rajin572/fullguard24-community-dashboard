import { useState } from "react";
import Tag from "@/Components/ui/CustomUi/ReuseTag";
import { DUMMY_AUDIT_LOGS } from "../settingsDummyData";
import SettingsSectionCard from "../SettingsSectionCard";
import AuditLogTable from "./AuditLogTable";
// import { useGetAuditLogsQuery } from "@/redux/features/settings/settingsApi";

const LIMIT = 10;

const AuditLogView: React.FC = () => {
  const [currentPage, setCurrentPage] = useState(1);

  // TODO: wire to useGetAuditLogsQuery once the endpoint exists.
  // const { data, isFetching } = useGetAuditLogsQuery(
  //   { page: currentPage, limit: LIMIT },
  //   { refetchOnMountOrArgChange: true }
  // );
  // const logs = data?.data?.data ?? [];
  // const total = data?.data?.meta?.total ?? 0;
  const isFetching = false;
  const logs = DUMMY_AUDIT_LOGS;
  const total = logs.length;

  return (
    <div className="space-y-5">
      <SettingsSectionCard
        title="Immutable Regulatory Audit Trail"
        description="Read-only activity log capturing actor, role, modified object, prior state, and justification."
        action={
          <Tag className="rounded-md border border-white/20 bg-[#0b1324] px-2.5 py-1 text-[10px] font-semibold text-white">
            Read-Only
          </Tag>
        }
      />

      <AuditLogTable
        logs={logs}
        isFetching={isFetching}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        limit={LIMIT}
        total={total}
      />
    </div>
  );
};

export default AuditLogView;
