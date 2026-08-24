import Link from "next/link";
import PageHeader from "@/components/PageHeader";

export const metadata = { title: "Register — Aavedan Setu" };

const FIELDS = [
  { id: "name", label: "Full name", type: "text", placeholder: "Asha Devi" },
  { id: "email", label: "Email", type: "email", placeholder: "you@example.com" },
  { id: "district", label: "District", type: "text", placeholder: "e.g. Cuttack" },
  { id: "state", label: "State", type: "text", placeholder: "e.g. Odisha" },
];

export default function RegisterPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Account"
        title="Create your account"
        description="Your district and state are used to route complaints and match welfare schemes."
      />
      <div className="mx-auto max-w-sm px-4 py-12 sm:px-6">
        <form className="space-y-4">
          {FIELDS.map((field) => (
            <div key={field.id}>
              <label htmlFor={field.id} className="block text-sm font-medium text-ink">
                {field.label}
              </label>
              <input
                id={field.id}
                type={field.type}
                disabled
                placeholder={field.placeholder}
                className="mt-1 w-full rounded-md border border-line bg-paper-raised px-3 py-2 text-sm text-ink placeholder:text-ink-soft/60 disabled:opacity-60"
              />
            </div>
          ))}
          <button
            type="button"
            disabled
            className="w-full rounded-md bg-brass px-4 py-2 text-sm font-medium text-paper-raised opacity-60"
          >
            Create account (wired up in a later phase)
          </button>
        </form>
        <p className="mt-6 text-sm text-ink-soft">
          Already registered?{" "}
          <Link href="/login" className="font-medium text-bridge hover:underline">
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
}
