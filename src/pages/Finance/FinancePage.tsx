import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import PageWraper from "@/Components/ui/CustomUi/PageWraper";
import FinanceHeader, { FinanceTabKey } from "@/Components/Dashboard/Finance/FinanceHeader";
import FinanceStatCards from "@/Components/Dashboard/Finance/FinanceStatCards";
import InvoicesView from "@/Components/Dashboard/Finance/Invoices/InvoicesView";
import ExpensesView from "@/Components/Dashboard/Finance/Expenses/ExpensesView";
import { DUMMY_FINANCE_STATS } from "@/Components/Dashboard/Finance/financeDummyData";
// import { useGetFinanceStatsQuery } from "@/redux/features/finance/financeApi";

const TAB_PATHS: Record<FinanceTabKey, string> = {
  invoices: "/admin/finance/invoices",
  expenses: "/admin/finance/expenses",
};

interface FinancePageProps {
  initialTab?: FinanceTabKey;
}

const FinancePage: React.FC<FinancePageProps> = ({ initialTab = "invoices" }) => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const activeTab: FinanceTabKey = pathname.includes("/finance/expenses")
    ? "expenses"
    : pathname.includes("/finance/invoices")
      ? "invoices"
      : initialTab;

  // Real API integration stub (commented out per AGENTS.md §2.8)
  /*
  const { data: statsData } = useGetFinanceStatsQuery(undefined, {
    refetchOnMountOrArgChange: true,
  });
  */
  const stats = DUMMY_FINANCE_STATS;

  return (
    <PageWraper className="space-y-6">
      <FinanceHeader activeTab={activeTab} onTabChange={(tab) => navigate(TAB_PATHS[tab])} />

      <FinanceStatCards stats={stats} />

      {activeTab === "invoices" && <InvoicesView />}
      {activeTab === "expenses" && <ExpensesView />}
    </PageWraper>
  );
};

export default FinancePage;
