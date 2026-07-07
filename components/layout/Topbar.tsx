"use client";

import { Button } from "@/components/ui/Button";
import { ButtonLink } from "@/components/ui/Button";
import { formatMonth } from "@/lib/format";

const pageMeta: Record<string, { title: string; subtitle: string }> = {
  "/dashboard": {
    title: "Dashboard",
    subtitle: "Your July cash flow, daily movement, and recent transactions in one calm view.",
  },
  "/dashboard/add-transaction": {
    title: "Add Transaction",
    subtitle: "Record income or expense quickly without leaving the flow.",
  },
  "/dashboard/add-category": {
    title: "Add Category",
    subtitle: "Keep categories useful, short, and easy to choose later.",
  },
  "/dashboard/report": {
    title: "Report",
    subtitle: "Review the month through readable summaries and focused charts.",
  },
};

export function Topbar({ pathname, onMenu }: { pathname: string; onMenu: () => void }) {
  const meta = pageMeta[pathname] ?? pageMeta["/dashboard"];

  return (
    <header className="liquid-glass border-b">
      <div className="page-gutters py-4 lg:py-6">
        <div className="content-shell flex items-center justify-between gap-4">
          <div className="flex min-w-0 items-center gap-3">
            <Button type="button" variant="secondary" className="shrink-0 px-3 lg:hidden" onClick={onMenu} aria-label="Open navigation">☰</Button>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <p className="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-bold text-primary">{formatMonth(new Date("2026-07-07"))}</p>
                <p className="hidden rounded-full bg-income/10 px-2.5 py-1 text-xs font-bold text-income sm:inline-flex">Demo data</p>
              </div>
              <h1 className="mt-2 text-2xl font-bold tracking-tight text-ink sm:text-3xl">{meta.title}</h1>
              <p className="mt-1 hidden max-w-2xl text-sm leading-6 text-muted md:block">{meta.subtitle}</p>
            </div>
          </div>
          <div className="hidden items-center gap-3 md:flex">
            <div className="rounded-2xl border border-line bg-surface px-4 py-2 text-sm font-bold text-muted">Demo user</div>
            <ButtonLink href="/dashboard/add-transaction" className="whitespace-nowrap">Add Transaction</ButtonLink>
          </div>
        </div>
      </div>
    </header>
  );
}
