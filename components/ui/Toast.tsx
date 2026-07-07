import { cn } from "@/lib/utils";

export function Toast({ message, tone = "success" }: { message: string; tone?: "success" | "error" }) {
  if (!message) return null;

  return (
    <div
      role="status"
      className={cn(
        "rounded-2xl border px-4 py-3 text-sm font-medium shadow-panel",
        tone === "success" ? "border-income/20 bg-income/10 text-income" : "border-danger/20 bg-danger/10 text-danger",
      )}
    >
      {message}
    </div>
  );
}
