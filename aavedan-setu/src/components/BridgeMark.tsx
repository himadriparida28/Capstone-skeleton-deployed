type BridgeMarkProps = {
  className?: string;
};

/**
 * Signature mark: two nodes joined by a line — the citizen and the
 * government office, connected by Aavedan Setu. Reused as the logo,
 * loading indicator, and section divider throughout the app.
 */
export default function BridgeMark({ className = "h-6 w-10" }: BridgeMarkProps) {
  return (
    <svg
      viewBox="0 0 40 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <circle cx="6" cy="12" r="5" stroke="currentColor" strokeWidth="2" />
      <circle cx="34" cy="12" r="5" className="fill-current" />
      <line x1="11" y1="12" x2="29" y2="12" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}
