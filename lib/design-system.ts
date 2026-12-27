// Unified Design System for mohammadrony.com
// Prophetic Green & Pure White with subtle warm brass geometric accents.

export const designSystem = {
  layout: {
    container: 'max-w-6xl mx-auto px-6',
    section: 'py-20 sm:py-24 border-b border-[var(--border)]',
    sectionCompact: 'py-14 sm:py-16 border-b border-[var(--border)]',
  },
  typography: {
    eyebrow:
      'inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent)]',
    h1: 'font-calligraphic text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold tracking-[-0.015em] leading-[1.06] text-[var(--ink)]',
    h2: 'font-calligraphic text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-[-0.01em] leading-[1.15] text-[var(--ink)]',
    h3: 'text-lg sm:text-xl font-semibold tracking-[-0.015em] text-[var(--ink)]',
    body: 'text-base leading-relaxed text-[var(--ink-muted)]',
    monoMetric: 'font-mono font-medium tracking-tight',
  },
  components: {
    card: 'bg-[var(--surface)] border border-[var(--border)] rounded-xl p-6 sm:p-7 transition-all duration-200 hover:border-[var(--accent)]/45 hover:shadow-[var(--shadow-tinted)] hover:-translate-y-0.5',
    darkCard:
      'bg-[var(--surface-dark)] text-[var(--ink-on-dark)] border border-[var(--border-dark)] rounded-xl p-6 sm:p-7',
    buttonPrimary:
      'inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 px-5 py-3 rounded-lg bg-gradient-to-b from-[var(--accent)] to-[var(--accent-deep)] text-white text-sm font-medium shadow-[var(--shadow-accent)] transition-all duration-200 hover:brightness-110 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]',
    buttonSecondary:
      'inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 px-5 py-3 rounded-lg bg-[var(--surface)] text-[var(--ink)] border border-[var(--border-strong)] text-sm font-medium transition-all duration-200 hover:border-[var(--accent)] hover:text-[var(--accent)] hover:bg-[var(--accent-soft)]/50 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]',
    pill: 'inline-flex items-center gap-2 whitespace-nowrap shrink-0 px-3 py-1 rounded-full border border-[var(--accent)]/20 bg-[var(--accent-soft)] font-mono text-xs font-medium text-[var(--accent-deep)]',
    techTag:
      'inline-flex items-center whitespace-nowrap px-2.5 py-1 rounded-md bg-[var(--surface-muted)] border border-[var(--border)] font-mono text-xs font-medium text-[var(--accent-deep)]',
    input:
      'w-full rounded-lg bg-[var(--surface)] border border-[var(--border-strong)] px-3.5 py-2.5 text-sm text-[var(--ink)] placeholder:text-[var(--ink-subtle)] transition-colors focus:border-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--accent)]',
  },
};

export const classNames = (...classes: (string | false | undefined | null)[]) => {
  return classes.filter(Boolean).join(' ');
};
