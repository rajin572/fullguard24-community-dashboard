import { Link } from "react-router-dom";
import { Settings } from "lucide-react";
import { cn } from "@/lib/utils";
import usePermissions from "@/hooks/usePermissions";
import { SETTINGS_TABS, SettingsTabKey } from "./settingsConstants";

interface SettingsHeaderProps {
  activeTab: SettingsTabKey;
  counts: Partial<Record<SettingsTabKey, number>>;
}

const SettingsHeader: React.FC<SettingsHeaderProps> = ({ activeTab, counts }) => {
  const { canViewPath } = usePermissions();

  return (
    <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-4 xl:flex-row xl:items-center">
      <div>
        <h1 className="flex items-center gap-2.5 text-xl font-bold tracking-tight text-white sm:text-2xl">
          <Settings className="size-5 shrink-0 text-indigo-400" />
          Community Settings &amp; System Administration
        </h1>
        <p className="mt-1 text-xs text-slate-400 sm:text-sm">
          Configure estate rules, manage community users, and decide what each role can see and do.
        </p>
      </div>

      <nav
        aria-label="Settings sections"
        className="flex max-w-full shrink-0 items-center gap-1 self-start overflow-x-auto rounded-xl border border-white/10 bg-[#0b1324] p-1 xl:self-auto"
      >
        {SETTINGS_TABS.filter((tab) => canViewPath(tab.url)).map((tab) => {
          const isActive = activeTab === tab.key;
          const count = counts[tab.key];
          return (
            <Link
              key={tab.key}
              to={tab.url}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "cursor-pointer whitespace-nowrap rounded-lg px-4 py-2 text-xs font-semibold transition-colors",
                isActive
                  ? "bg-[#1f6df2] text-white shadow-sm"
                  : "text-slate-200 hover:bg-white/5 hover:text-white"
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

export default SettingsHeader;
