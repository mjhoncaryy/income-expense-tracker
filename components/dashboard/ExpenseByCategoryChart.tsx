import { Panel } from "@/components/ui/Panel";
import { formatCurrency, formatPercent } from "@/lib/format";
import type { getCategoryTotals } from "@/lib/finance";

type CategoryTotals = ReturnType<typeof getCategoryTotals>;

export function ExpenseByCategoryChart({ data }: { data: CategoryTotals }) {
  return (
    <Panel className="liquid-panel">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold tracking-tight text-ink">Expense by category</h2>
          <p className="mt-1 text-sm leading-6 text-muted">Clear proportions without crowding the dashboard.</p>
        </div>
      </div>
      <div className="mt-6 grid gap-4">
        {data.map((item) => (
          <div key={item.category.id} className="grid gap-2">
            <div className="flex items-center justify-between gap-4 text-sm">
              <span className="font-semibold text-ink">{item.category.name}</span>
              <span className="font-medium text-muted">{formatCurrency(item.amount)} · {formatPercent(item.ratio)}</span>
            </div>
            <div className="h-3 overflow-hidden rounded-full bg-ink/7">
              <div className="h-full rounded-full bg-primary" style={{ width: `${Math.max(item.ratio * 100, 4)}%` }} />
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}
