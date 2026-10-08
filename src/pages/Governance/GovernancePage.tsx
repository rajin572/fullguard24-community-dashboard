import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import PageWraper from "@/Components/ui/CustomUi/PageWraper";
import GovernanceHeader from "@/Components/Dashboard/Governance/GovernanceHeader";
import CommunityNoticesView from "@/Components/Dashboard/Governance/CommunityNotices/CommunityNoticesView";

export type GovernanceTabKey =
  | "elections"
  | "meetings"
  | "notices"
  | "documents";

interface GovernancePageProps {
  initialTab?: GovernanceTabKey;
}

const GovernancePage: React.FC<GovernancePageProps> = ({
  initialTab = "notices",
}) => {
  const location = useLocation();

  const getTabFromPath = (): GovernanceTabKey => {
    const path = location.pathname;
    if (path.includes("/governance/elections")) return "elections";
    if (path.includes("/governance/meetings")) return "meetings";
    if (path.includes("/governance/notices")) return "notices";
    if (path.includes("/governance/documents")) return "documents";
    return initialTab;
  };

  const [activeTab, setActiveTab] = useState<GovernanceTabKey>(getTabFromPath());

  useEffect(() => {
    setActiveTab(getTabFromPath());
  }, [location.pathname]);

  return (
    <PageWraper>
      <div className="space-y-4">
        {/* Top Header with Tab Switcher */}
        <GovernanceHeader activeTab={activeTab} />

        {/* Tab Views */}
        {activeTab === "notices" && <CommunityNoticesView />}

        {activeTab === "elections" && (
          <div className="p-12 text-center rounded-2xl border border-white/10 bg-[#0c1322]">
            <h3 className="text-lg font-bold text-white mb-2">
              Democratic Secret Ballots & Executive Committee Elections
            </h3>
            <p className="text-xs text-slate-400 max-w-md mx-auto">
              Certified voting roster, digital candidate bios, and cryptographic ballot verification.
            </p>
          </div>
        )}

        {activeTab === "meetings" && (
          <div className="p-12 text-center rounded-2xl border border-white/10 bg-[#0c1322]">
            <h3 className="text-lg font-bold text-white mb-2">
              Board Meetings & AGM Agendas
            </h3>
            <p className="text-xs text-slate-400 max-w-md mx-auto">
              Scheduled board sessions, quorum tracking, and published meeting agendas.
            </p>
          </div>
        )}

        {activeTab === "documents" && (
          <div className="p-12 text-center rounded-2xl border border-white/10 bg-[#0c1322]">
            <h3 className="text-lg font-bold text-white mb-2">
              Community Bylaws & Official Document Repository
            </h3>
            <p className="text-xs text-slate-400 max-w-md mx-auto">
              Archived HOA declarations, audited financial statements, and estate deed covenants.
            </p>
          </div>
        )}
      </div>
    </PageWraper>
  );
};

export default GovernancePage;

