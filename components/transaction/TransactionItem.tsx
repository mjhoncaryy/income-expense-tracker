import { Badge } from "@/components/ui/Badge";
import { formatCurrency, formatDate } from "@/lib/format";
import { getCategoryName } from "@/lib/finance";
import type { Category } from "@/types/category";
import type { Transaction } from "@/types/transaction";

export function TransactionItem({ transaction, categories }: { transaction: Transaction; categories: Category[] }) {
  const sign = transaction.type === "income" ? "+" : "-";

  return (
    <li className="grid gap-3 rounded-2xl border border-line bg-surface px-4 py-3 sm:grid-cols-[1fr_auto] sm:items-center">
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <p className="font-semibold text-ink">{transaction.title}</p>
          <Badge tone={transaction.type}>{getCategoryName(categories, transaction.categoryId)}</Badge>
        </div>
        <p className="mt-1 text-sm font-medium text-muted">{formatDate(transaction.transactionDate)}</p>
      </div>
      <p className={transaction.type === "income" ? "font-bold text-income" : "font-bold text-expense"}>{sign}{formatCurrency(transaction.amount)}</p>
    </li>
  );
}
