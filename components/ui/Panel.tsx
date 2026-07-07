import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export function Panel({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  const usesCustomSurface = typeof className === "string" && className.includes("liquid-panel");

  return <div className={cn("rounded-3xl border border-line p-5 shadow-panel sm:p-6", !usesCustomSurface && "bg-surface", className)} {...props} />;
}
