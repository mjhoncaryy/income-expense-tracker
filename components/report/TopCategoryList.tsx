import { Panel } from "@/components/ui/Panel";
import { formatCurrency } from "@/lib/format";
import type { getCategoryTotals } from "@/lib/finance";

type CategoryTotals = ReturnType<typeof getCategoryTotals>;

export function TopCategoryList({ data }: { data: CategoryTotals }) {
  return (
    <Panel>
      <h2 className="text-lg font-bold tracking-tight text-ink">Top categories</h2>
      <p className="mt-1 text-sm leading-6 text-muted">The places your spending is concentrated.</p>
      <ol className="mt-5 grid gap-3">
        {data.slice(0, 4).map((item, index) => (
          <li key={item.category.id} className="flex items-center gap-4 rounded-2xl bg-canvas px-4 py-3">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">{index + 1}</span>
            <div className="min-w-0 flex-1">
              <p className="font-semibold text-ink">{item.category.name}</p>
              <p className="text-sm font-medium text-muted">{formatCurrency(item.amount)}</p>
            </div>
          </li>
        ))}
      </ol>
    </Panel>
  );
}
