import { SummaryCard } from "@/components/dashboard/SummaryCard";

export function ReportSummary({ income, expense, balance }: { income: number; expense: number; balance: number }) {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      <SummaryCard label="Income" value={income} tone="income" helper="Money received in this period." />
      <SummaryCard label="Expense" value={expense} tone="expense" helper="Money spent in this period." />
      <SummaryCard label="Net balance" value={balance} tone="primary" helper="Income minus expenses." />
    </div>
  );
}
