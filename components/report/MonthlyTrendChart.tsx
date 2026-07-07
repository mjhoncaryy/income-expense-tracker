import { Panel } from "@/components/ui/Panel";
import { formatCurrency } from "@/lib/format";
import type { getMonthlyTrend } from "@/lib/finance";

type Trend = ReturnType<typeof getMonthlyTrend>;

export function MonthlyTrendChart({ data }: { data: Trend }) {
  const max = Math.max(...data.flatMap((item) => [item.income, item.expense]), 1);

  return (
    <Panel>
      <h2 className="text-lg font-bold tracking-tight text-ink">Income vs expense trend</h2>
      <p className="mt-1 text-sm leading-6 text-muted">Side-by-side bars make the monthly comparison clear without overloading the page.</p>
      <div className="mt-6 grid gap-5">
        {data.map((item) => (
          <div key={item.monthKey} className="grid gap-2 sm:grid-cols-[5rem_1fr] sm:items-center">
            <p className="text-sm font-semibold text-muted">{item.monthKey}</p>
            <div className="grid gap-2">
              <div className="flex items-center gap-3">
                <span className="w-16 text-xs font-semibold text-income">Income</span>
                <div className="h-3 flex-1 overflow-hidden rounded-full bg-ink/7"><div className="h-full rounded-full bg-income" style={{ width: `${(item.income / max) * 100}%` }} /></div>
                <span className="w-28 text-right text-xs font-medium text-muted">{formatCurrency(item.income)}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-16 text-xs font-semibold text-expense">Expense</span>
                <div className="h-3 flex-1 overflow-hidden rounded-full bg-ink/7"><div className="h-full rounded-full bg-expense" style={{ width: `${(item.expense / max) * 100}%` }} /></div>
                <span className="w-28 text-right text-xs font-medium text-muted">{formatCurrency(item.expense)}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}
