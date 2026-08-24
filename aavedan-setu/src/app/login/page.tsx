import Link from "next/link";
import PageHeader from "@/components/PageHeader";

export const metadata = { title: "Log in — Aavedan Setu" };

export default function LoginPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Account"
        title="Log in"
        description="Access your complaints, tracking history, and scheme matches."
      />
      <div className="mx-auto max-w-sm px-4 py-12 sm:px-6">
        <form className="space-y-4">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-ink">
              Email
            </label>
            <input
              id="email"
              type="email"
              disabled
              placeholder="you@example.com"
              className="mt-1 w-full rounded-md border border-line bg-paper-raised px-3 py-2 text-sm text-ink placeholder:text-ink-soft/60 disabled:opacity-60"
            />
          </div>
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-ink">
              Password
            </label>
            <input
              id="password"
              type="password"
              disabled
              placeholder="••••••••"
              className="mt-1 w-full rounded-md border border-line bg-paper-raised px-3 py-2 text-sm text-ink placeholder:text-ink-soft/60 disabled:opacity-60"
            />
          </div>
          <button
            type="button"
            disabled
            className="w-full rounded-md bg-brass px-4 py-2 text-sm font-medium text-paper-raised opacity-60"
          >
            Log in (wired up in a later phase)
          </button>
        </form>
        <p className="mt-6 text-sm text-ink-soft">
          New here?{" "}
          <Link href="/register" className="font-medium text-bridge hover:underline">
            File your first complaint
          </Link>
        </p>
      </div>
    </div>
  );
}
