import BridgeMark from "./BridgeMark";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-paper">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 text-sm text-ink-soft sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex items-center gap-2">
          <BridgeMark className="h-4 w-7 text-ink-soft" />
          <span>Aavedan Setu — a bridge between citizens and government</span>
        </div>
        <div className="flex gap-4">
          <a href="/health" className="hover:text-ink">
            System status
          </a>
          <span>Smart India Hackathon project</span>
        </div>
      </div>
    </footer>
  );
}
