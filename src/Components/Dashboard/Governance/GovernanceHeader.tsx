import React from "react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

interface GovernanceHeaderProps {
  activeTab: "elections" | "meetings" | "notices" | "documents";
}

const GovernanceHeader: React.FC<GovernanceHeaderProps> = ({ activeTab }) => {
  const tabs = [
    {
      id: "elections",
      label: "Elections & Results",
      url: "/admin/governance/elections",
      badge: undefined,
    },
    {
      id: "meetings",
      label: "Meetings & Agendas",
      url: "/admin/governance/meetings",
      badge: "2",
    },
    {
      id: "notices",
      label: "Notices & Broadcasts",
      url: "/admin/governance/notices",
      badge: "3",
    },
    {
      id: "documents",
      label: "Document Library",
      url: "/admin/governance/documents",
      badge: "4",
    },
  ];

  return (
    <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 pb-2">
      {/* Title & Subtitle */}
      <div>
        <h1 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
          Community Governance, Elections & Community Administration
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 mt-1">
          Democratic secret ballots, meetings, official notices broadcast, and community bylaws repository.
        </p>
      </div>

      {/* Nav Tabs */}
      <div className="flex items-center gap-1.5 p-1 bg-[#0c1322] border border-white/10 rounded-2xl self-start xl:self-auto overflow-x-auto max-w-full shrink-0">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <Link
              key={tab.id}
              to={tab.url}
              className={cn(
                "px-3.5 py-1.5 rounded-xl text-xs font-medium transition-all whitespace-nowrap flex items-center gap-1.5 cursor-pointer",
                isActive
                  ? "bg-[#38bdf8] text-slate-950 font-semibold shadow-sm"
                  : "text-slate-400 hover:text-white hover:bg-white/5"
              )}
            >
              <span>{tab.label}</span>
              {tab.badge && (
                <span
                  className={cn(
                    "text-[10px] font-bold px-1.5 py-0.2 rounded-full",
                    isActive
                      ? "bg-slate-950/20 text-slate-950"
                      : "bg-white/10 text-slate-300"
                  )}
                >
                  ({tab.badge})
                </span>
              )}
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default GovernanceHeader;
