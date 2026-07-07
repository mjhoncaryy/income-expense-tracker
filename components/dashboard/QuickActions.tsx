import { ButtonLink } from "@/components/ui/Button";
import { Panel } from "@/components/ui/Panel";

export function QuickActions() {
  return (
    <Panel className="liquid-panel grid content-start gap-5">
      <div>
        <p className="text-sm font-bold text-primary">Next best step</p>
        <h2 className="mt-1 text-lg font-bold tracking-tight text-ink">Keep the month current</h2>
        <p className="mt-2 text-sm leading-6 text-muted">Add a transaction now, or adjust categories before reports start to drift.</p>
      </div>
      <div className="grid gap-3">
        <ButtonLink href="/dashboard/add-transaction">Add Transaction</ButtonLink>
        <ButtonLink href="/dashboard/add-category" variant="secondary">Manage Categories</ButtonLink>
      </div>
      <div className="rounded-2xl bg-canvas p-4 text-sm leading-6 text-muted">
        <strong className="text-ink">Tip:</strong> short category names make hover details and reports easier to scan.
      </div>
    </Panel>
  );
}
