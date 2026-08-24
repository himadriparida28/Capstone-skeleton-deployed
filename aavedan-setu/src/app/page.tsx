import Link from "next/link";
import BridgeMark from "@/components/BridgeMark";

const PILLARS = [
  {
    title: "File a grievance",
    body: "Describe your issue to Aavedan Saathi in your own words. It classifies, drafts, and routes the email to the right department office.",
  },
  {
    title: "Track resolution",
    body: "Every complaint gets a tracking ID and a visible timeline, from filed to resolved.",
  },
  {
    title: "Discover schemes",
    body: "Get welfare schemes matched to your state, income, age, and eligibility — not a generic list.",
  },
];

export default function Home() {
  return (
    <div>
      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
          <div className="flex items-center gap-3 text-brass">
            <BridgeMark className="h-6 w-11" />
            <span className="font-data text-xs uppercase tracking-[0.25em]">Citizen &harr; Government</span>
          </div>
          <h1 className="mt-6 max-w-2xl font-display text-4xl font-semibold leading-tight text-ink sm:text-6xl">
            The bridge between your complaint and the office that can fix it.
          </h1>
          <p className="mt-5 max-w-xl text-lg text-ink-soft">
            Aavedan Setu turns a plain-language grievance into a routed, tracked complaint —
            and matches you with welfare schemes you actually qualify for.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/register"
              className="rounded-md bg-brass px-5 py-3 text-sm font-medium text-paper-raised hover:bg-ink transition-colors"
            >
              File a complaint
            </Link>
            <Link
              href="/schemes"
              className="rounded-md border border-line px-5 py-3 text-sm font-medium text-ink hover:bg-paper-raised transition-colors"
            >
              Browse welfare schemes
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-3">
          {PILLARS.map((pillar, i) => (
            <div key={pillar.title} className="border-t-2 border-brass pt-4">
              <p className="font-data text-xs text-ink-soft">{String(i + 1).padStart(2, "0")}</p>
              <h2 className="mt-2 font-display text-xl font-semibold text-ink">{pillar.title}</h2>
              <p className="mt-2 text-sm text-ink-soft">{pillar.body}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
