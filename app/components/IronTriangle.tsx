'use client';

import { useState } from 'react';
import { classNames } from '@/lib/design-system';

type Pillar = 'Good' | 'Fast' | 'Cheap';

const PILLARS: Pillar[] = ['Good', 'Fast', 'Cheap'];

const VERDICTS: Record<string, { headline: string; detail: string }> = {
  'Fast+Good': {
    headline: 'Good + Fast (How I work)',
    detail:
      'Production-grade architecture delivered on a focused timeline. Priced fairly for senior ownership.',
  },
  'Cheap+Good': {
    headline: 'Good + Affordable',
    detail:
      'Clean, maintainable engineering on a relaxed, asynchronous schedule when speed is not critical.',
  },
  'Cheap+Fast': {
    headline: 'Fast + Cheap',
    detail:
      'Short-term patches and technical debt. Rarely worth it for production cloud or AI infrastructure.',
  },
};

export default function IronTriangle() {
  const [selected, setSelected] = useState<Pillar[]>(['Good', 'Fast']);

  const toggle = (pillar: Pillar) => {
    setSelected((prev) => {
      if (prev.includes(pillar)) {
        if (prev.length <= 2) return prev;
        return prev.filter((item) => item !== pillar);
      }
      return [prev[1], pillar];
    });
  };

  const key = [...selected].sort().join('+');
  const verdict = VERDICTS[key] ?? VERDICTS['Fast+Good'];

  return (
    <div className="bg-[var(--surface)] border border-[var(--border)] rounded-xl p-6 sm:p-7 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
            The Engineering Tradeoff
          </p>
          <h2 className="mt-1 font-calligraphic text-2xl sm:text-3xl font-semibold text-[var(--ink)]">
            Good, Fast, or Cheap. <span className="italic text-[var(--accent)]">Pick two.</span>
          </h2>
        </div>
        <span className="font-mono text-xs text-[var(--ink-subtle)]">
          2 of 3 active
        </span>
      </div>

      <div className="grid grid-cols-3 gap-2.5" role="group" aria-label="Pick two engineering priorities">
        {PILLARS.map((pillar) => {
          const isOn = selected.includes(pillar);
          return (
            <button
              key={pillar}
              type="button"
              aria-pressed={isOn}
              onClick={() => toggle(pillar)}
              className={classNames(
                'flex items-center justify-between px-4 py-3 rounded-lg border font-mono text-xs sm:text-sm font-medium transition-all duration-150 cursor-pointer',
                isOn
                  ? 'bg-[var(--accent)] text-white border-[var(--accent)] shadow-[var(--shadow-accent)]'
                  : 'bg-[var(--surface-muted)] text-[var(--ink-muted)] border-[var(--border)] hover:border-[var(--accent)]/50 hover:text-[var(--ink)]'
              )}
            >
              <span>{pillar}</span>
              <span
                className={classNames(
                  'h-2 w-2 rounded-full',
                  isOn ? 'bg-[var(--accent-bright)]' : 'bg-[var(--border-strong)]'
                )}
                aria-hidden="true"
              />
            </button>
          );
        })}
      </div>

      <div className="pt-3 border-t border-[var(--border)] space-y-1">
        <p className="text-sm font-semibold text-[var(--ink)]">{verdict.headline}</p>
        <p className="text-sm text-[var(--ink-muted)]">{verdict.detail}</p>
      </div>
    </div>
  );
}
