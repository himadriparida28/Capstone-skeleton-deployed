import PageHeader from "@/components/PageHeader";

export const metadata = { title: "Dashboard — Aavedan Setu" };

const STATS = [
  { label: "Complaints filed", value: "—" },
  { label: "Avg. resolution time", value: "—" },
  { label: "Resolved this month", value: "—" },
  { label: "Eligible schemes", value: "—" },
];

const CHART_SLOTS = [
  { title: "Resolution time trend", note: "Line chart — Chart.js, wired to /api/complaints/stats" },
  { title: "Complaints by department", note: "Bar chart — department distribution" },
];

export default function DashboardPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Overview"
        title="Dashboard"
        description="A snapshot of your complaints, resolution times, and scheme matches."
      />
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map((stat) => (
            <div key={stat.label} className="rounded-lg border border-line bg-paper-raised p-5">
              <p className="font-data text-2xl font-medium text-ink">{stat.value}</p>
              <p className="mt-1 text-sm text-ink-soft">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 grid gap-4 lg:grid-cols-2">
          {CHART_SLOTS.map((chart) => (
            <div
              key={chart.title}
              className="flex h-56 flex-col justify-between rounded-lg border border-dashed border-line bg-paper-raised p-5"
            >
              <h2 className="font-display text-lg font-semibold text-ink">{chart.title}</h2>
              <p className="font-data text-xs text-ink-soft">{chart.note}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
