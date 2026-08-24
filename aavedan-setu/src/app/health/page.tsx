import { headers } from "next/headers";
import PageHeader from "@/components/PageHeader";

export const metadata = { title: "System status — Aavedan Setu" };

type HealthResponse = {
  status: string;
  timestamp: string;
  services: { name: string; status: string }[];
};

async function getBaseUrl() {
  const requestHeaders = await headers();
  const host = requestHeaders.get("host") ?? "localhost:3000";
  const protocol = host.startsWith("localhost") ? "http" : "https";
  return `${protocol}://${host}`;
}

async function getHealth(): Promise<HealthResponse> {
  const baseUrl = await getBaseUrl();
  const res = await fetch(`${baseUrl}/api/health`, { cache: "no-store" });
  if (!res.ok) {
    throw new Error(`Health check failed with status ${res.status}`);
  }
  return res.json();
}

export default async function HealthPage() {
  const health = await getHealth();

  return (
    <div>
      <PageHeader
        eyebrow="Diagnostics"
        title="System status"
        description="Server-fetched from /api/health on every request — confirms the deployment can reach its own API routes."
      />
      <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
        <div className="mb-6 flex items-center justify-between rounded-lg border border-line bg-paper-raised p-5">
          <div>
            <p className="text-sm text-ink-soft">Overall status</p>
            <p className="font-display text-xl font-semibold text-ink">{health.status}</p>
          </div>
          <p className="font-data text-xs text-ink-soft">{health.timestamp}</p>
        </div>

        <div className="divide-y divide-line rounded-lg border border-line bg-paper-raised">
          {health.services.map((service) => (
            <div key={service.name} className="flex items-center justify-between px-5 py-4">
              <span className="font-data text-sm text-ink">{service.name}</span>
              <span
                className={`rounded-full px-3 py-1 text-xs font-medium ${
                  service.status === "ok" ? "bg-bridge-soft text-bridge" : "bg-signal-soft text-signal"
                }`}
              >
                {service.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
