import { Panel } from "@/components/ui/Panel";
import { formatCurrency } from "@/lib/format";

export function BalanceOverview({ income, expense, balance }: { income: number; expense: number; balance: number }) {
  const expenseRatio = income > 0 ? Math.min(expense / income, 1) : 0;

  return (
    <Panel className="liquid-panel-strong grid gap-6 lg:grid-cols-[1fr_15rem] lg:items-center">
      <div>
        <p className="text-sm font-semibold text-muted">Monthly flow</p>
        <h2 className="mt-2 max-w-2xl text-xl font-bold tracking-tight text-ink sm:text-2xl">Your July balance is positive, with spending kept below incoming cash.</h2>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">This overview uses local demo data. It is structured so real Supabase data can replace it later without changing the layout.</p>
      </div>
      <div className="rounded-3xl border border-line bg-surface/72 p-4 shadow-sm">
        <div className="flex items-center justify-between text-sm font-semibold">
          <span className="text-muted">Spent</span>
          <span className="text-expense">{formatCurrency(expense)}</span>
        </div>
        <div className="mt-3 h-3 overflow-hidden rounded-full bg-ink/10" aria-label="Expense ratio compared to income">
          <div className="h-full rounded-full bg-expense" style={{ width: `${expenseRatio * 100}%` }} />
        </div>
        <div className="mt-3 flex items-center justify-between text-sm font-semibold">
          <span className="text-muted">Income</span>
          <span className="text-income">{formatCurrency(income)}</span>
        </div>
        <div className="mt-4 border-t border-line pt-4 text-sm font-semibold text-ink">Net: {formatCurrency(balance)}</div>
      </div>
    </Panel>
  );
}
