import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import Tag from "@/Components/ui/CustomUi/ReuseTag";
import { IDashboardPersona } from "@/types";
import usePermissions from "@/hooks/usePermissions";

interface PersonaBannerProps {
  persona: IDashboardPersona;
}

const PersonaBanner: React.FC<PersonaBannerProps> = ({ persona }) => {
  const { canViewPath } = usePermissions();

  return (
    <div className="flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-[#0c1322] px-5 py-4 shadow-sm lg:flex-row lg:items-center">
      <div className="flex items-start gap-4">
        <span
          aria-hidden="true"
          className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-sm font-bold text-white"
        >
          {persona.initials}
        </span>
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <h2 className="text-sm font-semibold text-white">Viewing Dashboard as:</h2>
            <Tag className="rounded-full border border-indigo-400/60 bg-indigo-500/15 px-2.5 py-0.5 text-[9px] font-bold uppercase text-indigo-200">
              {persona.roleLabel}
            </Tag>
          </div>
          <p className="mt-1 text-xs text-slate-300">{persona.description}</p>
        </div>
      </div>

      {canViewPath("settings/permissions") && (
        <Link
          to="/admin/settings/permissions"
          className="inline-flex h-9 shrink-0 items-center gap-1.5 self-start rounded-xl border border-indigo-400/60 bg-[#0b1530] px-4 text-xs font-semibold text-indigo-200 transition-colors hover:bg-[#13204a] lg:self-auto"
        >
          View Roles &amp; Permissions
          <ArrowUpRight className="size-3.5" />
        </Link>
      )}
    </div>
  );
};

export default PersonaBanner;
