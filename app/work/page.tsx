'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import PublicShell from '../components/PublicShell';
import { MotionHeroSection, MotionReveal } from '../components/MotionPrimitives';
import { CASE_STUDIES, type CaseStudyCategory } from '@/lib/portfolio-data';
import { designSystem, classNames } from '@/lib/design-system';

const CATEGORIES: CaseStudyCategory[] = ['All', 'AI Infrastructure', 'Cloud & Kubernetes', 'DevSecOps'];

export default function WorkPage() {
  const prefersReducedMotion = useReducedMotion();
  const [selected, setSelected] = useState<CaseStudyCategory>('All');

  const filtered = selected === 'All' ? CASE_STUDIES : CASE_STUDIES.filter((study) => study.category === selected);

  return (
    <PublicShell>
      <MotionHeroSection className="py-14 sm:py-16 border-b border-[var(--border)] bg-dot-grid">
        <div className="max-w-4xl mx-auto px-6">
          <MotionReveal immediate delay={0} y={12}>
            <p className={designSystem.typography.eyebrow}>Work</p>
          </MotionReveal>
          <MotionReveal immediate delay={0.07} y={14}>
            <h1 className="mt-2 font-calligraphic text-4xl sm:text-5xl font-semibold tracking-[-0.015em] text-[var(--ink)]">
              Selected <span className="italic text-[var(--accent)]">Projects</span>
            </h1>
          </MotionReveal>

          <MotionReveal immediate delay={0.14} y={12}>
            <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="Filter projects by category">
              {CATEGORIES.map((category) => {
                const isActive = selected === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelected(category)}
                    className={classNames(
                      'relative whitespace-nowrap shrink-0 px-3.5 py-1.5 rounded-lg font-mono text-xs font-medium border transition-colors',
                      isActive
                        ? 'text-white border-[var(--accent)]'
                        : 'bg-[var(--surface)] text-[var(--ink-muted)] border-[var(--border-strong)] hover:border-[var(--accent)] hover:text-[var(--accent)]',
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="workCategoryPill"
                        transition={prefersReducedMotion ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-[7px] bg-[var(--accent)]"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{category}</span>
                  </button>
                );
              })}
            </div>
          </MotionReveal>
        </div>
      </MotionHeroSection>

      <section className="py-14">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div layout={!prefersReducedMotion} className="space-y-6">
            <AnimatePresence mode="popLayout">
              {filtered.map((study) => (
                <motion.article
                  key={study.id}
                  id={study.slug}
                  layout={!prefersReducedMotion}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0 }}
                  transition={{ duration: 0.22 }}
                  className={classNames(designSystem.components.card, 'motion-card-hairline')}
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h2 className="text-lg sm:text-xl font-semibold text-[var(--ink)]">{study.title}</h2>
                    <span className="font-mono text-xs text-[var(--accent)]">{study.category}</span>
                  </div>

                  <ul className="mt-4 space-y-2 text-sm text-[var(--ink-muted)]">
                    <li className="flex items-start gap-2">
                      <span className="font-mono text-[var(--accent)]">-</span>
                      <span>
                        <strong className="text-[var(--ink)]">Built:</strong> {study.built}
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="font-mono text-[var(--accent)]">-</span>
                      <span>
                        <strong className="text-[var(--ink)]">Outcome:</strong> {study.outcome}
                      </span>
                    </li>
                  </ul>

                  <div className="mt-4 pt-4 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-1.5">
                      {study.stack.map((tech) => (
                        <span key={tech} className={designSystem.components.techTag}>
                          {tech}
                        </span>
                      ))}
                    </div>
                    {(study.repoUrl || study.demoUrl) && (
                      <div className="flex items-center gap-4">
                        {study.repoUrl && (
                          <a
                            href={study.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-mono text-xs font-medium text-[var(--ink)] hover:text-[var(--accent)]"
                          >
                            Code -&gt;
                          </a>
                        )}
                        {study.demoUrl && (
                          <a
                            href={study.demoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-mono text-xs font-medium text-[var(--ink)] hover:text-[var(--accent)]"
                          >
                            Live -&gt;
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>

          <div className="mt-8">
            <Link href="/contact" className="font-mono text-xs font-medium text-[var(--accent)] hover:underline">
              Get in touch -&gt;
            </Link>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
