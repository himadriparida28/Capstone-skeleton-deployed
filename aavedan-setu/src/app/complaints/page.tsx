import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import StatusBadge from "@/components/StatusBadge";

export const metadata = { title: "My Complaints — Aavedan Setu" };

const SAMPLE_COMPLAINTS = [
  { id: "GC-2026-00841", title: "Streetlight not working — MG Road", status: "in-progress" as const, filed: "3 Aug 2026" },
  { id: "GC-2026-00799", title: "Water leakage near municipal park", status: "pending" as const, filed: "28 Jul 2026" },
  { id: "GC-2026-00612", title: "Pothole repair request", status: "resolved" as const, filed: "12 Jul 2026" },
];

export default function ComplaintsPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Grievances"
        title="My complaints"
        description="Every complaint you've filed, with its live status and tracking ID."
      />
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="mb-6 flex justify-end">
          <Link
            href="/complaints/new"
            className="rounded-md bg-brass px-4 py-2 text-sm font-medium text-paper-raised hover:bg-ink transition-colors"
          >
            New complaint
          </Link>
        </div>

        <div className="divide-y divide-line rounded-lg border border-line bg-paper-raised">
          {SAMPLE_COMPLAINTS.map((c) => (
            <Link
              key={c.id}
              href={`/complaints/${c.id}`}
              className="flex flex-col gap-2 p-5 hover:bg-paper sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <p className="font-data text-xs text-ink-soft">{c.id} · filed {c.filed}</p>
                <p className="mt-1 font-medium text-ink">{c.title}</p>
              </div>
              <StatusBadge status={c.status} />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
