import { EmptyState } from "@/components/ui/EmptyState";
import { Panel } from "@/components/ui/Panel";
import { TransactionItem } from "@/components/transaction/TransactionItem";
import type { Category } from "@/types/category";
import type { Transaction } from "@/types/transaction";

export function RecentTransactions({ transactions, categories }: { transactions: Transaction[]; categories: Category[] }) {
  return (
    <Panel className="liquid-panel p-4 sm:p-5">
      <div className="mb-4 flex items-start justify-between gap-4 px-1">
        <div>
          <h2 className="text-lg font-bold tracking-tight text-ink">Recent transactions</h2>
          <p className="mt-1 text-sm leading-6 text-muted">Latest movement, with category context.</p>
        </div>
      </div>
      {transactions.length ? (
        <ul className="grid gap-3">
          {transactions.map((transaction) => <TransactionItem key={transaction.id} transaction={transaction} categories={categories} />)}
        </ul>
      ) : (
        <EmptyState title="No transactions yet" description="Add your first income or expense to make the dashboard useful." actionLabel="Add Transaction" actionHref="/dashboard/add-transaction" />
      )}
    </Panel>
  );
}
