'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

interface SplitFlapDisplayProps {
  messages: string[];
  intervalMs?: number;
  label?: string;
}

export default function SplitFlapDisplay({
  messages,
  intervalMs = 3000,
  label = 'FOCUS',
}: SplitFlapDisplayProps) {
  const prefersReducedMotion = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (messages.length <= 1) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % messages.length);
    }, intervalMs);
    return () => clearInterval(timer);
  }, [messages.length, intervalMs]);

  const current = messages[index] ?? '';

  return (
    <div
      className="inline-flex items-center gap-3 rounded-lg bg-[var(--surface)] border border-[var(--border-strong)] px-3.5 py-2 max-w-full"
      aria-label={`${label}: ${current}`}
    >
      <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent)] whitespace-nowrap shrink-0">
        <span className="h-2 w-2 rounded-full bg-[var(--accent)]" aria-hidden="true" />
        {label}
      </span>

      <span className="h-4 w-[1px] bg-[var(--border-strong)] shrink-0" aria-hidden="true" />

      <div className="relative h-5 overflow-hidden min-w-[200px] sm:min-w-[240px] flex items-center">
        {prefersReducedMotion ? (
          <span className="font-mono text-xs sm:text-sm font-medium text-[var(--ink)] whitespace-nowrap">
            {current}
          </span>
        ) : (
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={current}
              initial={{ y: 12, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -12, opacity: 0 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="font-mono text-xs sm:text-sm font-medium text-[var(--ink)] whitespace-nowrap"
            >
              {current}
            </motion.span>
          </AnimatePresence>
        )}
      </div>
    </div>
  );
}
