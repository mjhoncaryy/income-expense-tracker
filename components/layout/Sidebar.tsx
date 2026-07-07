"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/dashboard", label: "Dashboard", description: "Monthly overview", mark: "D" },
  { href: "/dashboard/add-transaction", label: "Add Transaction", description: "Fast income or expense entry", mark: "+" },
  { href: "/dashboard/add-category", label: "Add Category", description: "Organize your money", mark: "C" },
  { href: "/dashboard/report", label: "Report", description: "Trends and categories", mark: "R" },
];

export function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();

  return (
    <aside className="liquid-glass flex h-full flex-col gap-7 border-r px-4 py-5">
      <Link href="/dashboard" onClick={onNavigate} className="focus-ring rounded-3xl px-2 py-1">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary text-base font-black text-primaryInk shadow-sm" aria-hidden="true">T</div>
          <div>
            <div className="text-lg font-bold tracking-tight text-ink">Trackly</div>
            <div className="mt-0.5 text-xs font-semibold text-muted">Money, made readable</div>
          </div>
        </div>
      </Link>

      <nav className="grid gap-2" aria-label="Dashboard navigation">
        {navItems.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              className={cn(
                "focus-ring group flex min-h-[4.25rem] items-center gap-3 rounded-3xl px-3 py-3 text-sm transition duration-200 ease-out",
                active ? "bg-primary text-primaryInk shadow-sm" : "bg-surface/66 text-muted ring-1 ring-line/70 hover:bg-surface hover:text-ink",
              )}
              aria-current={active ? "page" : undefined}
            >
              <span
                className={cn(
                  "flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl text-xs font-black transition duration-200 ease-out",
                  active ? "bg-primaryInk/16 text-primaryInk" : "bg-canvas/90 text-muted ring-1 ring-line/70 group-hover:bg-surface group-hover:text-primary",
                )}
                aria-hidden="true"
              >
                {item.mark}
              </span>
              <span className="min-w-0">
                <span className="block font-bold leading-5">{item.label}</span>
                <span className={cn("mt-0.5 block text-xs leading-5", active ? "text-primaryInk/76" : "text-muted")}>{item.description}</span>
              </span>
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto grid gap-3 rounded-3xl border border-line bg-surface/72 p-4 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-income/12 text-sm font-black text-income" aria-hidden="true">✓</div>
          <div>
            <p className="text-sm font-bold text-ink">Frontend demo</p>
            <p className="text-xs font-medium text-muted">Local data is active</p>
          </div>
        </div>
        <Link href="/auth/login" className="focus-ring rounded-2xl border border-line bg-surface px-3 py-2 text-center text-sm font-bold text-muted transition duration-200 ease-out hover:border-primary/35 hover:text-primary">
          Exit demo
        </Link>
      </div>
    </aside>
  );
}
