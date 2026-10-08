import React from "react";
import { AlertTriangle, TrendingUp } from "lucide-react";
import { IFinanceStats } from "@/types";

interface FinanceStatCardsProps {
  stats: IFinanceStats;
}

const FinanceStatCards: React.FC<FinanceStatCardsProps> = ({ stats }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {/* 1. Monthly Dues Collected */}
      <div className="bg-[#11192e] border border-white/10 rounded-2xl p-5 shadow-sm flex flex-col justify-between">
        <div>
          <span className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">
            MONTHLY DUES COLLECTED
          </span>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl md:text-3xl font-bold text-white tracking-tight">
              ${stats.monthlyDuesCollected.toLocaleString()}
            </span>
            <span className="text-xs font-semibold text-slate-400">JMD</span>
          </div>
        </div>
        <div className="mt-3 flex items-center gap-1.5 text-xs text-emerald-400 font-medium">
          <TrendingUp className="size-3.5" />
          <span>{stats.monthlyDuesTargetPercent}% of Monthly Target Collected</span>
        </div>
      </div>

      {/* 2. Book Ledger Operating Balance */}
      <div className="bg-[#11192e] border border-white/10 rounded-2xl p-5 shadow-sm flex flex-col justify-between">
        <div>
          <span className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">
            BOOK LEDGER OPERATING BALANCE
          </span>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl md:text-3xl font-bold text-emerald-400 tracking-tight">
              ${stats.operatingBalance.toLocaleString()}
            </span>
            <span className="text-xs font-semibold text-slate-400">JMD</span>
          </div>
        </div>
        <div className="mt-3 text-xs text-slate-400 font-medium">
          NCB Operating Reserve Account {stats.operatingAccountMask}
        </div>
      </div>

      {/* 3. Total Arrears Ledger */}
      <div className="bg-[#11192e] border border-white/10 rounded-2xl p-5 shadow-sm flex flex-col justify-between">
        <div>
          <span className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">
            TOTAL ARREARS LEDGER
          </span>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl md:text-3xl font-bold text-rose-400 tracking-tight">
              ${stats.totalArrears.toLocaleString()}
            </span>
            <span className="text-xs font-semibold text-slate-400">JMD</span>
          </div>
        </div>
        <div className="mt-3 flex items-center gap-1.5 text-xs text-amber-400 font-medium">
          <AlertTriangle className="size-3.5" />
          <span>
            {stats.delinquentUnitsCount} delinquent units under human payment plans
          </span>
        </div>
      </div>
    </div>
  );
};

export default FinanceStatCards;

