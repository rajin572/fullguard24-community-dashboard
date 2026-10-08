import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import PageWraper from "@/Components/ui/CustomUi/PageWraper";
import FinanceHeader, {
  FinanceTabKey,
} from "@/Components/Dashboard/Finance/FinanceHeader";
import FinanceStatCards from "@/Components/Dashboard/Finance/FinanceStatCards";
import InvoicesView from "@/Components/Dashboard/Finance/Invoices/InvoicesView";
import PaymentsView from "@/Components/Dashboard/Finance/Payments/PaymentsView";
import DelinquencyView from "@/Components/Dashboard/Finance/Delinquency/DelinquencyView";
import ExpensesView from "@/Components/Dashboard/Finance/Expenses/ExpensesView";
import FeesChargesView from "@/Components/Dashboard/Finance/FeesCharges/FeesChargesView";
import BankReconciliationView from "@/Components/Dashboard/Finance/BankReconciliation/BankReconciliationView";
import {
  DUMMY_FINANCE_STATS,
  DUMMY_INVOICES,
  DUMMY_PAYMENTS,
  DUMMY_DELINQUENCY,
  DUMMY_EXPENSES,
} from "@/Components/Dashboard/Finance/financeDummyData";
// import { useGetFinanceStatsQuery } from "@/redux/features/finance/financeApi";

interface FinancePageProps {
  initialTab?: FinanceTabKey;
}

const FinancePage: React.FC<FinancePageProps> = ({ initialTab = "fees" }) => {
  const location = useLocation();
  const navigate = useNavigate();

  // Determine tab from pathname if sub-route was hit
  const getTabFromPath = (): FinanceTabKey => {
    const path = location.pathname;
    if (path.includes("/finance/invoices")) return "invoices";
    if (path.includes("/finance/payments")) return "payments";
    if (path.includes("/finance/delinquency")) return "delinquency";
    if (path.includes("/finance/expenses")) return "expenses";
    if (path.includes("/finance/fees")) return "fees";
    if (path.includes("/finance/reconciliation")) return "reconciliation";
    return initialTab;
  };

  const [activeTab, setActiveTab] = useState<FinanceTabKey>(getTabFromPath());

  useEffect(() => {
    setActiveTab(getTabFromPath());
  }, [location.pathname]);

  const handleTabChange = (tab: FinanceTabKey) => {
    setActiveTab(tab);
    switch (tab) {
      case "invoices":
        navigate("/admin/finance/invoices");
        break;
      case "payments":
        navigate("/admin/finance/payments");
        break;
      case "delinquency":
        navigate("/admin/finance/delinquency");
        break;
      case "expenses":
        navigate("/admin/finance/expenses");
        break;
      case "fees":
        navigate("/admin/finance/fees");
        break;
      case "reconciliation":
        navigate("/admin/finance/reconciliation");
        break;
      default:
        navigate("/admin/finance");
    }
  };

  // Real API integration stub (commented out per AGENTS.md §2.8)
  /*
  const { data: statsData } = useGetFinanceStatsQuery(undefined, {
    refetchOnMountOrArgChange: true,
  });
  */

  const stats = DUMMY_FINANCE_STATS;

  return (
    <PageWraper className="space-y-6">
      {/* Finance Header with Sub-tabs */}
      <FinanceHeader
        activeTab={activeTab}
        onTabChange={handleTabChange}
        invoicesCount={DUMMY_INVOICES.length}
        paymentsCount={DUMMY_PAYMENTS.length}
        delinquencyCount={DUMMY_DELINQUENCY.length}
        expensesCount={DUMMY_EXPENSES.length}
      />

      {/* Top 3 Summary Stat Cards */}
      <FinanceStatCards stats={stats} />

      {/* Active Sub-tab View */}
      {activeTab === "invoices" && <InvoicesView />}
      {activeTab === "payments" && <PaymentsView />}
      {activeTab === "delinquency" && <DelinquencyView />}
      {activeTab === "expenses" && <ExpensesView />}
      {activeTab === "fees" && <FeesChargesView />}
      {activeTab === "reconciliation" && <BankReconciliationView />}
    </PageWraper>
  );
};

export default FinancePage;

