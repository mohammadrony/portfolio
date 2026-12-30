import type { Metadata } from 'next';
import Link from 'next/link';
import { FaCheck } from 'react-icons/fa';
import PublicShell from '../components/PublicShell';
import IronTriangle from '../components/IronTriangle';
import { MotionHeroSection, MotionReveal } from '../components/MotionPrimitives';
import { CAPABILITY_MODELS } from '@/lib/portfolio-data';
import { designSystem } from '@/lib/design-system';

export const metadata: Metadata = {
  title: 'How I Work | Mohammad Rony',
  description: 'Goal-based DevOps, Cloud and Kubernetes platform engineering, DevSecOps, and AI infrastructure.',
  alternates: { canonical: '/services' },
  openGraph: {
    title: 'How I Work | Mohammad Rony',
    description: 'Goal-based DevOps, Cloud and Kubernetes platform engineering, DevSecOps, and AI infrastructure.',
    url: 'https://mohammadrony.com/services',
    images: [{ url: '/og-image.png', width: 1344, height: 756 }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
  },
};

export default function ServicesPage() {
  return (
    <PublicShell>
      <MotionHeroSection className="py-14 sm:py-16 border-b border-[var(--border)] bg-dot-grid">
        <div className="max-w-4xl mx-auto px-6 space-y-3">
          <MotionReveal immediate delay={0} y={12}>
            <p className={designSystem.typography.eyebrow}>How I Work</p>
          </MotionReveal>
          <MotionReveal immediate delay={0.07} y={14}>
            <h1 className="font-calligraphic text-4xl sm:text-5xl font-semibold tracking-[-0.015em] text-[var(--ink)]">
              Goal-Based Engineering <span className="italic text-[var(--accent)]">Ownership</span>
            </h1>
          </MotionReveal>
          <MotionReveal immediate delay={0.14} y={12}>
            <p className="text-sm sm:text-base text-[var(--ink-muted)] max-w-2xl">
              Scoped around clear production outcomes, maintainable architecture, and clean handoff to your team.
            </p>
          </MotionReveal>
        </div>
      </MotionHeroSection>

      <section className="py-14">
        <div className="max-w-4xl mx-auto px-6 space-y-5">
          {CAPABILITY_MODELS.map((model, idx) => (
            <MotionReveal key={model.id} delay={idx * 0.07}>
              <div className={`${designSystem.components.card} motion-card-hairline`}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="text-lg font-semibold text-[var(--ink)]">{model.name}</h2>
                  <span className="font-mono text-xs font-medium px-2.5 py-0.5 rounded bg-[var(--accent-soft)] text-[var(--accent)]">{model.focus}</span>
                </div>

                <p className="mt-2 text-sm text-[var(--ink-muted)]">{model.summary}</p>

                <ul className="mt-4 space-y-2 text-sm text-[var(--ink-muted)]">
                  {model.outcomes.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <FaCheck className="text-[11px] text-[var(--accent)] mt-1 shrink-0" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </MotionReveal>
          ))}

          <MotionReveal delay={0.1}>
            <IronTriangle />
          </MotionReveal>

          <div className="pt-4 flex flex-wrap items-center gap-6">
            <a
              href="https://cal.com/mohammadrony"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs font-semibold text-[var(--accent)] hover:underline"
            >
              Book a call -&gt;
            </a>
            <Link href="/contact" className="font-mono text-xs font-medium text-[var(--ink-muted)] hover:text-[var(--accent)] hover:underline">
              Send a message -&gt;
            </Link>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
