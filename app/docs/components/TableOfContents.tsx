'use client';

import { useEffect, useState } from 'react';
import { Heading } from '@/lib/docs';

interface Props {
  headings: Heading[];
}

export default function TableOfContents({ headings }: Props) {
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    const els = headings.map((h) => document.getElementById(h.id)).filter(Boolean) as HTMLElement[];

    if (!els.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
            break;
          }
        }
      },
      { rootMargin: '0px 0px -60% 0px', threshold: 0 },
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [headings]);

  if (headings.length === 0) return null;

  return (
    <aside className="hidden xl:block w-56 flex-shrink-0">
      <div className="sticky top-24">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--ink-subtle)] mb-3">On this page</p>
        <nav aria-label="Table of contents">
          <ul className="space-y-1 border-l border-[var(--border)]">
            {headings.map((h) => {
              const isActive = activeId === h.id;
              return (
                <li key={h.id}>
                  <a
                    href={`#${h.id}`}
                    style={{ paddingLeft: h.level <= 2 ? 12 : 22 }}
                    className={`
                      block -ml-px border-l-2 text-sm py-0.5 leading-snug transition-colors truncate
                      ${
                        isActive
                          ? 'border-[var(--accent)] text-[var(--accent)] font-medium'
                          : 'border-transparent text-[var(--ink-muted)] hover:border-[var(--border-strong)] hover:text-[var(--ink)]'
                      }
                    `}
                  >
                    {h.text}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </aside>
  );
}
