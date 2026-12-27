export default function GeometricDivider() {
  return (
    <div
      className="max-w-4xl mx-auto px-6 flex items-center justify-center gap-3 py-1"
      aria-hidden="true"
    >
      <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[var(--border-strong)] to-[var(--accent)]/35" />
      <span className="inline-flex items-center gap-2 text-[var(--gold)] text-[10px] leading-none select-none">
        <span className="h-1 w-1 rotate-45 bg-[var(--accent)]/50" />
        <span className="inline-block h-2.5 w-2.5 rotate-45 border border-[var(--gold)] bg-[var(--accent-soft)]" />
        <span className="h-1 w-1 rotate-45 bg-[var(--accent)]/50" />
      </span>
      <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[var(--border-strong)] to-[var(--accent)]/35" />
    </div>
  );
}
