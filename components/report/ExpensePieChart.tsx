import { Panel } from "@/components/ui/Panel";
import { formatCurrency, formatPercent } from "@/lib/format";
import type { getCategoryTotals } from "@/lib/finance";

type CategoryTotals = ReturnType<typeof getCategoryTotals>;

export function ExpensePieChart({ data }: { data: CategoryTotals }) {
  return (
    <Panel>
      <h2 className="text-lg font-bold tracking-tight text-ink">Expense mix</h2>
      <p className="mt-1 text-sm leading-6 text-muted">A simple proportional view that keeps labels readable.</p>
      <div className="mt-6 grid gap-5 sm:grid-cols-[12rem_1fr] sm:items-center">
        <div className="relative mx-auto aspect-square w-44 rounded-full bg-[conic-gradient(oklch(var(--expense))_0_38%,oklch(var(--warning))_38%_58%,oklch(var(--primary))_58%_82%,oklch(var(--income))_82%_100%)] p-7" aria-hidden="true">
          <div className="flex h-full w-full items-center justify-center rounded-full bg-surface text-center text-sm font-bold text-ink shadow-inner">Expense<br />share</div>
        </div>
        <ul className="grid gap-3">
          {data.map((item) => (
            <li key={item.category.id} className="flex items-center justify-between gap-4 rounded-2xl bg-canvas px-4 py-3 text-sm">
              <span className="font-semibold text-ink">{item.category.name}</span>
              <span className="text-right font-medium text-muted">{formatCurrency(item.amount)} · {formatPercent(item.ratio)}</span>
            </li>
          ))}
        </ul>
      </div>
    </Panel>
  );
}
