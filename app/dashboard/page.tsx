import { BalanceOverview } from "@/components/dashboard/BalanceOverview";
import { DashboardCharts } from "@/components/dashboard/DashboardCharts";
import { ExpenseByCategoryChart } from "@/components/dashboard/ExpenseByCategoryChart";
import { QuickActions } from "@/components/dashboard/QuickActions";
import { RecentTransactions } from "@/components/dashboard/RecentTransactions";
import { SummaryCard } from "@/components/dashboard/SummaryCard";
import { calculateTotals, filterTransactionsByMonth, getCategoryTotals, getCumulativeBalanceSeries, getDailyFlow, getRecentTransactions } from "@/lib/finance";
import { mockCategories, mockTransactions } from "@/lib/mock-data";

export default function DashboardPage() {
  const monthTransactions = filterTransactionsByMonth(mockTransactions, "2026-07");
  const totals = calculateTotals(monthTransactions);
  const categoryTotals = getCategoryTotals(monthTransactions, mockCategories);
  const recent = getRecentTransactions(monthTransactions, 5);
  const dailyFlow = getDailyFlow(mockTransactions, "2026-07");
  const cashFlow = getCumulativeBalanceSeries(mockTransactions, "2026-07");

  return (
    <div className="grid gap-6 lg:gap-8">
      <div className="grid gap-4 md:grid-cols-3">
        <SummaryCard label="Current balance" value={totals.balance} tone="primary" helper="Income minus expenses for July." />
        <SummaryCard label="Monthly income" value={totals.income} tone="income" helper="Money received this month." />
        <SummaryCard label="Monthly expense" value={totals.expense} tone="expense" helper="Money spent this month." />
      </div>

      <BalanceOverview income={totals.income} expense={totals.expense} balance={totals.balance} />

      <DashboardCharts cashFlow={cashFlow} dailyFlow={dailyFlow} />

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start">
        <ExpenseByCategoryChart data={categoryTotals} />
        <QuickActions />
      </div>

      <RecentTransactions transactions={recent} categories={mockCategories} />
    </div>
  );
}
