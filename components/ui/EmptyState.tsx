import { ButtonLink } from "./Button";

export function EmptyState({ title, description, actionLabel, actionHref }: { title: string; description: string; actionLabel?: string; actionHref?: string }) {
  return (
    <div className="rounded-3xl border border-dashed border-line bg-surface/70 px-5 py-10 text-center">
      <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-xl font-bold text-primary" aria-hidden="true">＋</div>
      <h3 className="text-base font-semibold text-ink">{title}</h3>
      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted">{description}</p>
      {actionLabel && actionHref ? <ButtonLink href={actionHref} className="mt-5">{actionLabel}</ButtonLink> : null}
    </div>
  );
}
