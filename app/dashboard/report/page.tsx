"use client";

import { useMemo, useState } from "react";
import { EmptyState } from "@/components/ui/EmptyState";
import { ExpensePieChart } from "@/components/report/ExpensePieChart";
import { MonthlyTrendChart } from "@/components/report/MonthlyTrendChart";
import { ReportFilter } from "@/components/report/ReportFilter";
import { ReportSummary } from "@/components/report/ReportSummary";
import { TopCategoryList } from "@/components/report/TopCategoryList";
import { calculateTotals, filterTransactionsByMonth, getCategoryTotals, getMonthlyTrend } from "@/lib/finance";
import { mockCategories, mockTransactions } from "@/lib/mock-data";

export default function ReportPage() {
  const [period, setPeriod] = useState("2026-07");
  const periodTransactions = useMemo(() => filterTransactionsByMonth(mockTransactions, period), [period]);
  const totals = calculateTotals(periodTransactions);
  const categoryTotals = getCategoryTotals(periodTransactions, mockCategories);
  const trend = getMonthlyTrend(mockTransactions);

  return (
    <div className="grid gap-6 lg:gap-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold text-primary">Monthly report</p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-ink">Understand the month without crowded analytics.</h2>
          <p className="mt-3 text-sm leading-6 text-muted">Use the period filter to inspect income, expense, net balance, and category concentration.</p>
        </div>
        <ReportFilter value={period} onChange={setPeriod} />
      </div>

      {periodTransactions.length ? (
        <>
          <ReportSummary income={totals.income} expense={totals.expense} balance={totals.balance} />
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start">
            <ExpensePieChart data={categoryTotals} />
            <TopCategoryList data={categoryTotals} />
          </div>
          <MonthlyTrendChart data={trend} />
        </>
      ) : (
        <EmptyState title="No data available for this period" description="Add a transaction first to view this report period." actionLabel="Add Transaction" actionHref="/dashboard/add-transaction" />
      )}
    </div>
  );
}
