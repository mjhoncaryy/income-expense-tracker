import { ButtonLink } from "@/components/ui/Button";
import { Panel } from "@/components/ui/Panel";

export default function HomePage() {
  return (
    <main className="min-h-screen page-gutters py-8 sm:py-12">
      <div className="content-shell grid min-h-[calc(100vh-6rem)] items-center">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_24rem] lg:items-center">
          <section className="max-w-3xl">
            <p className="text-sm font-semibold text-primary">Frontend-only MVP</p>
            <h1 className="mt-4 text-4xl font-bold tracking-tight text-ink sm:text-5xl">A calm personal finance workspace for daily tracking.</h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-muted">Trackly helps users record income, expenses, and categories, then review the month through a clean dashboard. This version uses mock data so the frontend can be refined before Supabase is connected.</p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/dashboard">Open Dashboard</ButtonLink>
              <ButtonLink href="/auth/login" variant="secondary">View Login</ButtonLink>
            </div>
          </section>
          <Panel className="grid gap-5">
            <div>
              <p className="text-sm font-semibold text-muted">Design priorities</p>
              <h2 className="mt-2 text-xl font-bold tracking-tight text-ink">Focused, readable, balanced.</h2>
            </div>
            <ul className="grid gap-3 text-sm leading-6 text-muted">
              <li className="rounded-2xl bg-canvas p-4"><strong className="text-ink">Fast entry:</strong> add a transaction in under 30 seconds.</li>
              <li className="rounded-2xl bg-canvas p-4"><strong className="text-ink">Clear reports:</strong> income, expense, and balance are easy to verify.</li>
              <li className="rounded-2xl bg-canvas p-4"><strong className="text-ink">No clutter:</strong> restrained spacing and hierarchy keep money data calm.</li>
            </ul>
          </Panel>
        </div>
      </div>
    </main>
  );
}
