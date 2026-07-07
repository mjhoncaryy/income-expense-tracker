import { TransactionForm } from "@/components/transaction/TransactionForm";
import { mockCategories } from "@/lib/mock-data";

export default function AddTransactionPage() {
  return (
    <div className="grid gap-6">
      <div className="mx-auto max-w-3xl text-center sm:text-left">
        <p className="text-sm font-semibold text-primary">Fast entry</p>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-ink">Add income or expense without breaking focus.</h2>
        <p className="mt-3 text-sm leading-6 text-muted">This frontend-only form validates locally and resets after success so repeated entry stays quick.</p>
      </div>
      <TransactionForm categories={mockCategories} />
    </div>
  );
}
