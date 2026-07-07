import type { SelectHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type SelectProps = SelectHTMLAttributes<HTMLSelectElement> & {
  label: string;
  error?: string;
  options: Array<{ label: string; value: string }>;
};

export function Select({ label, error, options, className, id, ...props }: SelectProps) {
  const inputId = id ?? label.toLowerCase().replace(/\s+/g, "-");

  return (
    <label className="grid gap-2 text-sm font-medium text-ink" htmlFor={inputId}>
      <span>{label}</span>
      <select
        id={inputId}
        className={cn(
          "min-h-11 rounded-xl border border-line bg-surface px-3.5 py-2.5 text-sm text-ink transition duration-200 ease-out hover:border-primary/35 focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/15",
          error && "border-danger focus:border-danger focus:ring-danger/15",
          className,
        )}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${inputId}-error` : undefined}
        {...props}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>{option.label}</option>
        ))}
      </select>
      {error ? <span id={`${inputId}-error`} className="text-sm font-medium text-danger">{error}</span> : null}
    </label>
  );
}
