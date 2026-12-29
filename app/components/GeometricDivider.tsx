'use client';

import { motion, useReducedMotion } from 'framer-motion';

const EASE_EDITORIAL: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function GeometricDivider() {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return (
      <div className="max-w-4xl mx-auto px-6 flex items-center justify-center gap-3 py-1" aria-hidden="true">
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

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.6 }}
      className="max-w-4xl mx-auto px-6 flex items-center justify-center gap-3 py-1"
      aria-hidden="true"
    >
      <motion.span
        variants={{
          hidden: { scaleX: 0, opacity: 0 },
          visible: { scaleX: 1, opacity: 1 },
        }}
        transition={{ duration: 0.7, ease: EASE_EDITORIAL }}
        className="h-px flex-1 origin-right bg-gradient-to-r from-transparent via-[var(--border-strong)] to-[var(--accent)]/35"
      />
      <motion.span
        variants={{
          hidden: { scale: 0.65, rotate: -45, opacity: 0 },
          visible: { scale: 1, rotate: 0, opacity: 1 },
        }}
        transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
        className="inline-flex items-center gap-2 text-[var(--gold)] text-[10px] leading-none select-none"
      >
        <span className="h-1 w-1 rotate-45 bg-[var(--accent)]/50" />
        <span className="inline-block h-2.5 w-2.5 rotate-45 border border-[var(--gold)] bg-[var(--accent-soft)]" />
        <span className="h-1 w-1 rotate-45 bg-[var(--accent)]/50" />
      </motion.span>
      <motion.span
        variants={{
          hidden: { scaleX: 0, opacity: 0 },
          visible: { scaleX: 1, opacity: 1 },
        }}
        transition={{ duration: 0.7, ease: EASE_EDITORIAL }}
        className="h-px flex-1 origin-left bg-gradient-to-l from-transparent via-[var(--border-strong)] to-[var(--accent)]/35"
      />
    </motion.div>
  );
}
