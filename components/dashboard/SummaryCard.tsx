import { Badge } from "@/components/ui/Badge";
import { Panel } from "@/components/ui/Panel";
import { formatCurrency } from "@/lib/format";
import { cn } from "@/lib/utils";

export function SummaryCard({
  label,
  value,
  tone = "neutral",
  helper,
}: {
  label: string;
  value: number;
  tone?: "neutral" | "income" | "expense" | "primary";
  helper: string;
}) {
  const toneClass = {
    neutral: "text-ink",
    income: "text-income",
    expense: "text-expense",
    primary: "text-primary",
  }[tone];

  const badgeLabel = tone === "expense" ? "Outflow" : tone === "income" ? "Inflow" : "Net";
  const mark = tone === "expense" ? "−" : tone === "income" ? "+" : "=";

  return (
    <Panel className="liquid-panel flex min-h-40 flex-col justify-between gap-6 transition duration-200 ease-out hover:-translate-y-0.5 hover:shadow-panel">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className={cn("flex h-10 w-10 items-center justify-center rounded-2xl text-base font-black", tone === "expense" ? "bg-expense/10 text-expense" : tone === "income" ? "bg-income/10 text-income" : "bg-primary/10 text-primary")} aria-hidden="true">
            {mark}
          </span>
          <p className="text-sm font-bold text-muted">{label}</p>
        </div>
        <Badge tone={tone === "neutral" ? "primary" : tone}>{badgeLabel}</Badge>
      </div>
      <div>
        <p className={cn("text-2xl font-black tracking-tight sm:text-3xl", toneClass)}>{formatCurrency(value)}</p>
        <p className="mt-2 text-sm leading-6 text-muted">{helper}</p>
      </div>
    </Panel>
  );
}
