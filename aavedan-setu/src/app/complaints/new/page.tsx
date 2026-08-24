import PageHeader from "@/components/PageHeader";

export const metadata = { title: "New Complaint — Aavedan Setu" };

export default function NewComplaintPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Grievances"
        title="File a new complaint"
        description="Describe the issue plainly. Aavedan Saathi will classify it and suggest the right department — or hand it off to the AI Assistant chat for a guided flow."
      />
      <div className="mx-auto max-w-xl px-4 py-10 sm:px-6">
        <form className="space-y-4">
          <div>
            <label htmlFor="category" className="block text-sm font-medium text-ink">
              Category
            </label>
            <select
              id="category"
              disabled
              className="mt-1 w-full rounded-md border border-line bg-paper-raised px-3 py-2 text-sm text-ink disabled:opacity-60"
            >
              <option>Auto-detected by AI</option>
            </select>
          </div>
          <div>
            <label htmlFor="description" className="block text-sm font-medium text-ink">
              Describe the issue
            </label>
            <textarea
              id="description"
              disabled
              rows={5}
              placeholder="e.g. The streetlight outside House No. 12, MG Road has been off for two weeks…"
              className="mt-1 w-full rounded-md border border-line bg-paper-raised px-3 py-2 text-sm text-ink placeholder:text-ink-soft/60 disabled:opacity-60"
            />
          </div>
          <div>
            <label htmlFor="evidence" className="block text-sm font-medium text-ink">
              Evidence photos
            </label>
            <input
              id="evidence"
              type="file"
              disabled
              className="mt-1 w-full rounded-md border border-dashed border-line bg-paper-raised px-3 py-2 text-sm text-ink-soft disabled:opacity-60"
            />
          </div>
          <button
            type="button"
            disabled
            className="w-full rounded-md bg-brass px-4 py-2 text-sm font-medium text-paper-raised opacity-60"
          >
            Submit (wired up in a later phase)
          </button>
        </form>
      </div>
    </div>
  );
}
