import PageHeader from "@/components/PageHeader";

export default async function SchemeDetailPage({
  params,
}: PageProps<"/schemes/[id]">) {
  const { id } = await params;
  const name = id
    .split("-")
    .map((word) => word[0]?.toUpperCase() + word.slice(1))
    .join(" ");

  return (
    <div>
      <PageHeader eyebrow="Scheme detail" title={name} description="Eligibility, required documents, and residency rules." />
      <div className="mx-auto max-w-2xl space-y-8 px-4 py-10 sm:px-6">
        <section>
          <h2 className="font-display text-lg font-semibold text-ink">Eligibility</h2>
          <ul className="mt-2 list-inside list-disc space-y-1 text-sm text-ink-soft">
            <li>Family income below the applicable threshold</li>
            <li>Valid state residency proof</li>
            <li>Age and category conditions as published by the department</li>
          </ul>
        </section>
        <section>
          <h2 className="font-display text-lg font-semibold text-ink">Required documents</h2>
          <ul className="mt-2 list-inside list-disc space-y-1 text-sm text-ink-soft">
            <li>Aadhaar card</li>
            <li>Income certificate</li>
            <li>Residency proof</li>
          </ul>
        </section>
        <section className="rounded-lg border border-dashed border-line bg-paper-raised p-5">
          <p className="font-data text-xs text-ink-soft">
            Eligibility check and residency enforcement wired to /api/schemes in a later phase.
          </p>
        </section>
      </div>
    </div>
  );
}
