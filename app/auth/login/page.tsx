import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Panel } from "@/components/ui/Panel";

export default function LoginPage() {
  return (
    <main className="min-h-screen page-gutters py-8 sm:py-12">
      <div className="content-shell grid min-h-[calc(100vh-6rem)] place-items-center">
        <Panel className="w-full max-w-md">
          <div className="mb-7">
            <p className="text-sm font-semibold text-primary">Welcome back</p>
            <h1 className="mt-2 text-2xl font-bold tracking-tight text-ink">Sign in to Trackly</h1>
            <p className="mt-3 text-sm leading-6 text-muted">Frontend-only screen. Continue to the dashboard to explore the app shell and mock data.</p>
          </div>
          <form className="grid gap-5">
            <Input label="Email" type="email" placeholder="you@example.com" />
            <Input label="Password" type="password" placeholder="Enter your password" />
            <ButtonLink href="/dashboard" className="mt-2">Continue to Dashboard</ButtonLink>
          </form>
          <p className="mt-6 text-center text-sm text-muted">New here? <Link className="font-semibold text-primary focus-ring rounded" href="/auth/register">Create an account</Link></p>
        </Panel>
      </div>
    </main>
  );
}
