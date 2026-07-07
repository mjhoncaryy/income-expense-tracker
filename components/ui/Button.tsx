import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  isLoading?: boolean;
};

const variants = {
  primary: "bg-primary text-primaryInk shadow-sm hover:bg-primary/90 active:bg-primary/80",
  secondary: "border border-line bg-surface text-ink hover:border-primary/40 hover:bg-primary/5 active:bg-primary/10",
  ghost: "text-muted hover:bg-ink/5 hover:text-ink active:bg-ink/10",
  danger: "bg-danger text-white hover:bg-danger/90 active:bg-danger/80",
};

export function Button({ className, variant = "primary", isLoading, disabled, children, ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-canvas disabled:cursor-not-allowed disabled:opacity-55",
        variants[variant],
        className,
      )}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-r-transparent" aria-hidden="true" /> : null}
      {children}
    </button>
  );
}

export function ButtonLink({ href, children, className, variant = "primary" }: { href: string; children: ReactNode; className?: string; variant?: keyof typeof variants }) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-canvas",
        variants[variant],
        className,
      )}
    >
      {children}
    </Link>
  );
}
