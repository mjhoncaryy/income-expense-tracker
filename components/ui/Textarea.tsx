import type { TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label: string;
  error?: string;
};

export function Textarea({ label, error, className, id, ...props }: TextareaProps) {
  const inputId = id ?? label.toLowerCase().replace(/\s+/g, "-");

  return (
    <label className="grid gap-2 text-sm font-medium text-ink" htmlFor={inputId}>
      <span>{label}</span>
      <textarea
        id={inputId}
        className={cn(
          "min-h-28 resize-y rounded-xl border border-line bg-surface px-3.5 py-2.5 text-sm text-ink transition duration-200 ease-out placeholder:text-muted hover:border-primary/35 focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/15",
          error && "border-danger focus:border-danger focus:ring-danger/15",
          className,
        )}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${inputId}-error` : undefined}
        {...props}
      />
      {error ? <span id={`${inputId}-error`} className="text-sm font-medium text-danger">{error}</span> : null}
    </label>
  );
}
