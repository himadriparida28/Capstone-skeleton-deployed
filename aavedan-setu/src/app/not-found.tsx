import Link from "next/link";
import BridgeMark from "@/components/BridgeMark";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-4 py-24 text-center sm:px-6">
      <BridgeMark className="h-8 w-14 text-brass" />
      <h1 className="mt-6 font-display text-3xl font-semibold text-ink">Page not found</h1>
      <p className="mt-3 text-ink-soft">
        The link you followed doesn&apos;t match any page here. Check the URL, or head back to the dashboard.
      </p>
      <Link
        href="/"
        className="mt-6 rounded-md bg-brass px-5 py-3 text-sm font-medium text-paper-raised hover:bg-ink transition-colors"
      >
        Back to home
      </Link>
    </div>
  );
}
