import { AlertTriangle, Building2, Car, Diamond, DollarSign, TrendingUp, Wrench } from "lucide-react";
import { IDashboardMetrics } from "@/types";
import { formatCompactMoney } from "@/utils/formatMoney";
import StatCard from "./StatCard";

interface OverviewStatsGridProps {
  metrics: IDashboardMetrics;
}

const FooterHighlight: React.FC<{ className: string; children: React.ReactNode }> = ({
  className,
  children,
}) => (
  <span className={`inline-flex items-center gap-1 font-semibold ${className}`}>{children}</span>
);

const FooterMuted: React.FC<{ className?: string; children: React.ReactNode }> = ({
  className = "text-slate-400",
  children,
}) => <span className={className}>{children}</span>;

const OverviewStatsGrid: React.FC<OverviewStatsGridProps> = ({ metrics }) => {
  const { residences, gateTraffic, dues, facilities } = metrics;
  const occupancyPercent =
    residences.total > 0 ? ((residences.occupied / residences.total) * 100).toFixed(1) : "0.0";

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard
        label="Total Residences"
        value={residences.occupied}
        suffix={`/ ${residences.total}`}
        icon={Building2}
        iconTone="green"
        footerLeft={
          <FooterHighlight className="text-emerald-400">
            <TrendingUp className="size-3" />
            {occupancyPercent}% Occupancy
          </FooterHighlight>
        }
        footerRight={<FooterMuted>{residences.residents} Residents</FooterMuted>}
      />

      <StatCard
        label="Gate Traffic Today"
        value={gateTraffic.entries}
        suffix="entries"
        icon={Car}
        iconTone="blue"
        footerLeft={
          <FooterHighlight className="text-blue-400">
            <Diamond className="size-3" />
            {gateTraffic.activeGuardPosts} Guard Posts Active
          </FooterHighlight>
        }
        footerRight={<FooterMuted>{gateTraffic.exits} Exits</FooterMuted>}
      />

      <StatCard
        label="Monthly Dues Collected"
        value={formatCompactMoney(dues.collectedAmount)}
        suffix={dues.currency}
        icon={DollarSign}
        iconTone="amber"
        footerLeft={
          <FooterHighlight className="text-emerald-400">
            {dues.targetPercent}% of Monthly Target
          </FooterHighlight>
        }
        footerRight={
          <FooterMuted className="text-rose-400">
            {formatCompactMoney(dues.arrearsAmount)} Arrears
          </FooterMuted>
        }
      />

      <StatCard
        label="Facilities & Work Orders"
        value={facilities.openWorkOrders}
        suffix="open"
        icon={Wrench}
        iconTone="purple"
        footerLeft={
          <FooterHighlight className="text-red-400">
            <AlertTriangle className="size-3" />
            {facilities.highPriority} High Priority
          </FooterHighlight>
        }
        footerRight={<FooterMuted>{facilities.contractorsOnCall} Contractors On-Call</FooterMuted>}
      />
    </div>
  );
};

export default OverviewStatsGrid;
