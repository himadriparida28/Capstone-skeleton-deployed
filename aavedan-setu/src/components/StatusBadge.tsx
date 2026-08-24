type Status = "pending" | "in-progress" | "resolved" | "rejected";

const STYLES: Record<Status, string> = {
  pending: "bg-brass-soft text-ink",
  "in-progress": "bg-bridge-soft text-bridge",
  resolved: "bg-bridge text-paper-raised",
  rejected: "bg-signal-soft text-signal",
};

const LABELS: Record<Status, string> = {
  pending: "Pending",
  "in-progress": "In progress",
  resolved: "Resolved",
  rejected: "Rejected",
};

export default function StatusBadge({ status }: { status: Status }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium tracking-wide ${STYLES[status]}`}
    >
      {LABELS[status]}
    </span>
  );
}
