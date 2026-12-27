// Unified Design System for mohammadrony.com
// Single warm-stone / deep-forest hue family (no mixed grays).

export const designSystem = {
  layout: {
    container: 'max-w-6xl mx-auto px-6',
    section: 'py-20 sm:py-24 border-b border-[var(--border)]',
    sectionCompact: 'py-14 sm:py-16 border-b border-[var(--border)]',
  },
  typography: {
    eyebrow:
      'font-mono text-xs font-medium uppercase tracking-[0.14em] text-[var(--ink-muted)]',
    h1: 'text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold tracking-[-0.03em] leading-[1.08] text-[var(--ink)]',
    h2: 'text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-[-0.025em] leading-[1.15] text-[var(--ink)]',
    h3: 'text-lg sm:text-xl font-semibold tracking-[-0.015em] text-[var(--ink)]',
    body: 'text-base leading-relaxed text-[var(--ink-muted)]',
    monoMetric: 'font-mono font-medium tracking-tight',
  },
  components: {
    card: 'bg-[var(--surface)] border border-[var(--border)] rounded-xl p-6 sm:p-7 transition-colors duration-200 hover:border-[var(--border-strong)]',
    darkCard:
      'bg-[var(--surface-dark)] text-[var(--ink-on-dark)] border border-[var(--border-dark)] rounded-xl p-6 sm:p-7',
    buttonPrimary:
      'inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 px-5 py-3 rounded-lg bg-[var(--ink)] text-[var(--bg)] text-sm font-medium transition-colors duration-200 hover:bg-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]',
    buttonSecondary:
      'inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 px-5 py-3 rounded-lg bg-[var(--surface)] text-[var(--ink)] border border-[var(--border-strong)] text-sm font-medium transition-colors duration-200 hover:border-[var(--ink)] hover:bg-[var(--surface-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]',
    pill: 'inline-flex items-center gap-2 whitespace-nowrap shrink-0 px-3 py-1 rounded-full border border-[var(--border)] bg-[var(--surface)] font-mono text-xs font-medium text-[var(--ink-muted)]',
    techTag:
      'inline-flex items-center whitespace-nowrap px-2.5 py-1 rounded-md bg-[var(--surface-muted)] border border-[var(--border)] font-mono text-xs font-medium text-[var(--ink)]',
    input:
      'w-full rounded-lg bg-[var(--surface)] border border-[var(--border-strong)] px-3.5 py-2.5 text-sm text-[var(--ink)] placeholder:text-[var(--ink-subtle)] transition-colors focus:border-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--accent)]',
  },
};

export const classNames = (...classes: (string | false | undefined | null)[]) => {
  return classes.filter(Boolean).join(' ');
};
