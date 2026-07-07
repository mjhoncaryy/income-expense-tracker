import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Panel } from "@/components/ui/Panel";

export default function RegisterPage() {
  return (
    <main className="min-h-screen page-gutters py-8 sm:py-12">
      <div className="content-shell grid min-h-[calc(100vh-6rem)] place-items-center">
        <Panel className="w-full max-w-md">
          <div className="mb-7">
            <p className="text-sm font-semibold text-primary">Create workspace</p>
            <h1 className="mt-2 text-2xl font-bold tracking-tight text-ink">Start tracking with a simple setup.</h1>
            <p className="mt-3 text-sm leading-6 text-muted">This demo keeps registration visual only. Supabase Auth can replace this action later.</p>
          </div>
          <form className="grid gap-5">
            <Input label="Name" placeholder="Your name" />
            <Input label="Email" type="email" placeholder="you@example.com" />
            <Input label="Password" type="password" placeholder="Create a password" />
            <ButtonLink href="/dashboard" className="mt-2">Create Demo Account</ButtonLink>
          </form>
          <p className="mt-6 text-center text-sm text-muted">Already have an account? <Link className="font-semibold text-primary focus-ring rounded" href="/auth/login">Sign in</Link></p>
        </Panel>
      </div>
    </main>
  );
}
