import PageHeader from "@/components/PageHeader";

export const metadata = { title: "Profile — Aavedan Setu" };

const FIELDS = [
  { label: "Full name", value: "—" },
  { label: "Email", value: "—" },
  { label: "District", value: "—" },
  { label: "State", value: "—" },
];

export default function ProfilePage() {
  return (
    <div>
      <PageHeader
        eyebrow="Account"
        title="Profile"
        description="Your contact and location details, used for complaint routing and scheme eligibility."
      />
      <div className="mx-auto max-w-xl px-4 py-10 sm:px-6">
        <dl className="divide-y divide-line rounded-lg border border-line bg-paper-raised">
          {FIELDS.map((field) => (
            <div key={field.label} className="flex items-center justify-between px-5 py-4">
              <dt className="text-sm text-ink-soft">{field.label}</dt>
              <dd className="font-medium text-ink">{field.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
