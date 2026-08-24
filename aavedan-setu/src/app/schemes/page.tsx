import Link from "next/link";
import PageHeader from "@/components/PageHeader";

export const metadata = { title: "Schemes — Aavedan Setu" };

const SAMPLE_SCHEMES = [
  { id: "biju-pucca-ghar-yojana", name: "Biju Pucca Ghar Yojana", region: "Odisha only", category: "Housing" },
  { id: "national-scholarship-portal", name: "National Scholarship Portal", region: "All states", category: "Education" },
  { id: "pm-kisan", name: "PM-KISAN", region: "All states", category: "Agriculture" },
];

export default function SchemesPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Welfare"
        title="Schemes for you"
        description="Matched against your state, income, age, and eligibility — region-locked schemes are flagged, not hidden."
      />
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SAMPLE_SCHEMES.map((scheme) => (
            <Link
              key={scheme.id}
              href={`/schemes/${scheme.id}`}
              className="rounded-lg border border-line bg-paper-raised p-5 hover:bg-paper"
            >
              <p className="font-data text-xs uppercase tracking-wide text-bridge">{scheme.category}</p>
              <h2 className="mt-2 font-display text-lg font-semibold text-ink">{scheme.name}</h2>
              <p className="mt-2 text-sm text-ink-soft">{scheme.region}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
