import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import usePermissions from "@/hooks/usePermissions";

export type GovernanceTabKey = "elections" | "meetings" | "notices" | "documents";

interface GovernanceTab {
  key: GovernanceTabKey;
  label: string;
  url: string;
}

const GOVERNANCE_TABS: GovernanceTab[] = [
  { key: "elections", label: "Elections & Results", url: "/admin/governance/elections" },
  { key: "meetings", label: "Meetings & Agendas", url: "/admin/governance/meetings" },
  { key: "notices", label: "Notices", url: "/admin/governance/notices" },
  { key: "documents", label: "Document Library", url: "/admin/governance/documents" },
];

interface GovernanceHeaderProps {
  activeTab: GovernanceTabKey;
  counts: Partial<Record<GovernanceTabKey, number>>;
}

const GovernanceHeader: React.FC<GovernanceHeaderProps> = ({ activeTab, counts }) => {
  const { canViewPath } = usePermissions();

  return (
    <div className="flex flex-col justify-between gap-4 pb-2 xl:flex-row xl:items-center">
      <div>
        <h1 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
          Community Governance, Elections &amp; Community Administration
        </h1>
        <p className="mt-1 text-xs text-slate-400 sm:text-sm">
          Democratic secret ballots, meetings, official notices broadcast, and community bylaws repository.
        </p>
      </div>

      <nav
        aria-label="Governance sections"
        className="flex max-w-full shrink-0 items-center gap-1.5 self-start overflow-x-auto rounded-2xl border border-white/10 bg-[#0c1322] p-1 xl:self-auto"
      >
        {GOVERNANCE_TABS.filter((tab) => canViewPath(tab.url)).map((tab) => {
          const isActive = activeTab === tab.key;
          const count = counts[tab.key];
          return (
            <Link
              key={tab.key}
              to={tab.url}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "cursor-pointer whitespace-nowrap rounded-xl px-3.5 py-1.5 text-xs font-medium transition-colors",
                isActive
                  ? "bg-[#38bdf8] font-semibold text-slate-950 shadow-sm"
                  : "text-slate-300 hover:bg-white/5 hover:text-white"
              )}
            >
              {tab.label}
              {count !== undefined && ` (${count})`}
            </Link>
          );
        })}
      </nav>
    </div>
  );
};

export default GovernanceHeader;
