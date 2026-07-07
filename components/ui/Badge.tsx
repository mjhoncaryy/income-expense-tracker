import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  tone?: "neutral" | "income" | "expense" | "primary" | "warning";
};

const tones = {
  neutral: "bg-ink/6 text-muted ring-ink/10",
  income: "bg-income/10 text-income ring-income/20",
  expense: "bg-expense/10 text-expense ring-expense/20",
  primary: "bg-primary/10 text-primary ring-primary/20",
  warning: "bg-warning/14 text-ink ring-warning/25",
};

export function Badge({ tone = "neutral", className, ...props }: BadgeProps) {
  return <span className={cn("inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ring-1", tones[tone], className)} {...props} />;
}
