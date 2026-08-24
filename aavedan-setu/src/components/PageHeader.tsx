import BridgeMark from "./BridgeMark";

export default function PageHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="border-b border-line bg-paper-raised">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <p className="mb-3 font-data text-xs uppercase tracking-[0.2em] text-brass">{eyebrow}</p>
        <h1 className="font-display text-3xl font-semibold text-ink sm:text-4xl">{title}</h1>
        <p className="mt-3 max-w-2xl text-base text-ink-soft">{description}</p>
        <BridgeMark className="mt-6 h-4 w-8 text-line" />
      </div>
    </div>
  );
}
