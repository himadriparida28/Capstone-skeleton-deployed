import PageHeader from "@/components/PageHeader";
import StatusBadge from "@/components/StatusBadge";
import BridgeMark from "@/components/BridgeMark";

const TIMELINE = [
  { label: "Filed", detail: "Submitted by citizen", done: true },
  { label: "Classified", detail: "Routed to Public Works Department", done: true },
  { label: "Email dispatched", detail: "Sent to district office with evidence attached", done: true },
  { label: "Resolved", detail: "Awaiting confirmation from department", done: false },
];

export default async function ComplaintDetailPage({
  params,
}: PageProps<"/complaints/[id]">) {
  const { id } = await params;

  return (
    <div>
      <PageHeader eyebrow="Grievance detail" title={id} description="Full timeline and dispatched email for this complaint." />
      <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
        <div className="mb-8 flex items-center justify-between rounded-lg border border-line bg-paper-raised p-5">
          <div>
            <p className="font-medium text-ink">Streetlight not working — MG Road</p>
            <p className="mt-1 text-sm text-ink-soft">Public Works Department · Cuttack, Odisha</p>
          </div>
          <StatusBadge status="in-progress" />
        </div>

        <ol className="space-y-6">
          {TIMELINE.map((step, i) => (
            <li key={step.label} className="flex gap-4">
              <div className="flex flex-col items-center">
                <span
                  className={`flex h-6 w-6 items-center justify-center rounded-full text-xs font-medium ${
                    step.done ? "bg-bridge text-paper-raised" : "border border-line text-ink-soft"
                  }`}
                >
                  {i + 1}
                </span>
                {i < TIMELINE.length - 1 && <span className="mt-1 h-full w-px flex-1 bg-line" />}
              </div>
              <div className="pb-6">
                <p className="font-medium text-ink">{step.label}</p>
                <p className="text-sm text-ink-soft">{step.detail}</p>
              </div>
            </li>
          ))}
        </ol>

        <BridgeMark className="mt-4 h-4 w-8 text-line" />
      </div>
    </div>
  );
}
