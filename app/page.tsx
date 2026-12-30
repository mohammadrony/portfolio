import Link from 'next/link';
import Image from 'next/image';
import { FaCalendarAlt, FaGithub, FaLinkedin, FaYoutube } from 'react-icons/fa';
import PublicShell from './components/PublicShell';
import SplitFlapDisplay from './components/SplitFlapDisplay';
import MagneticButton from './components/MagneticButton';
import GeometricDivider from './components/GeometricDivider';
import RemoteGlobe from './components/RemoteGlobe';
import { MotionHeroSection, MotionReveal, MotionTimeline } from './components/MotionPrimitives';
import { SITE_CONFIG, SPLIT_FLAP_MESSAGES, CORE_CAPABILITIES, CASE_STUDIES, EXPERIENCE_ITEMS, BACKGROUND_ITEMS, DOCS_TOPICS } from '@/lib/portfolio-data';
import { designSystem } from '@/lib/design-system';

export default function HomePage() {
  const featuredWork = CASE_STUDIES.slice(0, 2);

  return (
    <PublicShell>
      {/* HERO */}
      <MotionHeroSection id="hero" className="relative py-16 sm:py-24 border-b border-[var(--border)] bg-dot-grid">
        <div className="max-w-4xl mx-auto px-6 grid lg:grid-cols-[1fr_280px] items-center gap-10">
          <div className="space-y-6 min-w-0">
            <MotionReveal immediate delay={0} y={14}>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--accent-soft)] border border-[var(--accent)]/25 font-mono text-[11px] font-medium text-[var(--accent-deep)]">
                <span className="live-status-pulse h-2 w-2 rounded-full bg-[var(--accent-bright)]" aria-hidden="true" />
                Remote Worldwide | Dhaka, Bangladesh
              </div>
            </MotionReveal>

            <MotionReveal immediate delay={0.07} y={16}>
              <div className="flex items-center gap-4">
                <div className="relative h-16 w-16 rounded-full overflow-hidden ring-2 ring-[var(--accent)]/25 ring-offset-2 ring-offset-[var(--bg)] shrink-0">
                  <Image src="/image.jpeg" alt="Mohammad Rony" fill priority sizes="64px" className="object-cover" />
                </div>
                <div>
                  <h1 className="font-calligraphic text-4xl sm:text-5xl font-semibold tracking-[-0.015em] leading-none text-[var(--ink)]">
                    {SITE_CONFIG.name}
                  </h1>
                  <p className="mt-1 text-sm text-[var(--ink-muted)]">DevOps Engineer</p>
                </div>
              </div>
            </MotionReveal>

            <MotionReveal immediate delay={0.14} y={16}>
              <p className="text-lg sm:text-xl leading-relaxed text-[var(--ink)] max-w-2xl">
                I design and ship{' '}
                <span className="font-calligraphic italic text-2xl sm:text-[1.65rem] font-semibold text-[var(--accent)]">production cloud platforms</span>,
                Kubernetes infrastructure, and AI systems across AWS, Azure, and GCP.
              </p>
            </MotionReveal>

            <MotionReveal immediate delay={0.21} y={14}>
              <div>
                <SplitFlapDisplay messages={SPLIT_FLAP_MESSAGES} label="FOCUS" />
              </div>
            </MotionReveal>

            <MotionReveal immediate delay={0.27} y={14}>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <MagneticButton href="https://cal.com/mohammadrony" external variant="primary" icon={<FaCalendarAlt className="text-xs" />}>
                  Book a Call
                </MagneticButton>
                <MagneticButton href="/work" variant="secondary">
                  View Work
                </MagneticButton>
              </div>
            </MotionReveal>

            <MotionReveal immediate delay={0.33} y={12}>
              <div className="flex flex-wrap items-center gap-5 pt-2 text-xs font-mono font-medium text-[var(--ink-muted)]">
                <a
                  href={SITE_CONFIG.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[var(--accent)] transition-colors"
                >
                  <FaGithub aria-hidden="true" /> GitHub
                </a>
                <a
                  href={SITE_CONFIG.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[var(--accent)] transition-colors"
                >
                  <FaLinkedin aria-hidden="true" /> LinkedIn
                </a>
                <a
                  href={SITE_CONFIG.links.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[var(--accent)] transition-colors"
                >
                  <FaYoutube aria-hidden="true" /> YouTube
                </a>
              </div>
            </MotionReveal>
          </div>

          <MotionReveal immediate delay={0.18} y={16}>
            <RemoteGlobe />
          </MotionReveal>
        </div>
      </MotionHeroSection>

      {/* CAPABILITIES */}
      <section id="capabilities" className="py-14">
        <div className="max-w-4xl mx-auto px-6">
          <MotionReveal>
            <div className="flex items-baseline justify-between gap-4 mb-6">
              <h2 className="font-calligraphic text-3xl sm:text-4xl font-semibold text-[var(--ink)]">Capabilities</h2>
              <Link href="/services" className="font-mono text-xs font-medium text-[var(--accent)] hover:underline whitespace-nowrap">
                How I Work -&gt;
              </Link>
            </div>
          </MotionReveal>

          <div className="grid sm:grid-cols-2 gap-4">
            {CORE_CAPABILITIES.map((line, idx) => {
              const colonIdx = line.indexOf(':');
              const heading = colonIdx > -1 ? line.slice(0, colonIdx) : line;
              const body = colonIdx > -1 ? line.slice(colonIdx + 1).trim() : '';
              return (
                <MotionReveal key={line} delay={idx * 0.06} className="h-full">
                  <div className="motion-card-hairline h-full bg-[var(--surface)] border border-[var(--border)] rounded-xl p-5 transition-all duration-200 hover:border-[var(--accent)]/45 hover:shadow-[var(--shadow-tinted)] hover:-translate-y-0.5">
                    <div className="flex items-center gap-2.5 mb-2">
                      <span className="inline-block h-2 w-2 rotate-45 bg-[var(--accent)] shrink-0" aria-hidden="true" />
                      <h3 className="text-sm font-semibold text-[var(--ink)]">{heading}</h3>
                    </div>
                    <p className="text-sm leading-relaxed text-[var(--ink-muted)]">{body}</p>
                  </div>
                </MotionReveal>
              );
            })}
          </div>
        </div>
      </section>

      <GeometricDivider />

      {/* FEATURED WORK (teaser; full case studies & filters live on /work) */}
      <section id="work" className="py-14">
        <div className="max-w-4xl mx-auto px-6">
          <MotionReveal>
            <div className="flex items-baseline justify-between gap-4 mb-6">
              <h2 className="font-calligraphic text-3xl sm:text-4xl font-semibold text-[var(--ink)]">
                Featured <span className="italic text-[var(--accent)]">Work</span>
              </h2>
              <Link href="/work" className="font-mono text-xs font-medium text-[var(--accent)] hover:underline whitespace-nowrap">
                All {CASE_STUDIES.length} case studies -&gt;
              </Link>
            </div>
          </MotionReveal>

          <div className="grid gap-4">
            {featuredWork.map((study, idx) => (
              <MotionReveal key={study.id} delay={idx * 0.08}>
                <div className="motion-card-hairline bg-[var(--surface)] border border-[var(--border)] rounded-xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-start justify-between gap-4 transition-all duration-200 hover:border-[var(--accent)]/45 hover:shadow-[var(--shadow-tinted)] hover:-translate-y-0.5">
                  <div className="space-y-1.5 max-w-2xl">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <Link href={`/work#${study.slug}`} className="text-base font-semibold text-[var(--ink)] hover:text-[var(--accent)] transition-colors">
                        {study.title}
                      </Link>
                      <span className="px-2 py-0.5 rounded-full bg-[var(--accent-soft)] border border-[var(--accent)]/15 font-mono text-[11px] font-medium text-[var(--accent-deep)]">
                        {study.category}
                      </span>
                    </div>
                    <p className="text-sm text-[var(--ink-muted)]">{study.summary}</p>
                  </div>
                  <div className="flex flex-wrap gap-1.5 sm:justify-end shrink-0">
                    {study.stack.slice(0, 3).map((tech) => (
                      <span key={tech} className={designSystem.components.techTag}>
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      <GeometricDivider />

      {/* EXPERIENCE */}
      <section id="experience" className="py-14">
        <div className="max-w-4xl mx-auto px-6">
          <MotionReveal>
            <h2 className="mb-6 font-calligraphic text-3xl sm:text-4xl font-semibold text-[var(--ink)]">Experience</h2>
          </MotionReveal>

          <MotionTimeline>
            {EXPERIENCE_ITEMS.map((exp, idx) => (
              <MotionReveal key={exp.company} delay={idx * 0.06} y={14}>
                <div className="relative space-y-1">
                  <span className="absolute -left-[25px] top-2 h-2 w-2 rotate-45 bg-[var(--accent)] ring-4 ring-[var(--bg)]" aria-hidden="true" />
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <a
                      href={exp.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-base font-semibold text-[var(--ink)] hover:text-[var(--accent)] transition-colors"
                    >
                      {exp.company}
                    </a>
                    <span className="font-mono text-xs text-[var(--ink-subtle)]">{exp.period}</span>
                  </div>
                  <p className="font-mono text-xs font-medium text-[var(--accent)]">{exp.role}</p>
                  <p className="text-sm text-[var(--ink-muted)] pt-0.5">{exp.summary}</p>
                </div>
              </MotionReveal>
            ))}
          </MotionTimeline>
        </div>
      </section>

      <GeometricDivider />

      {/* EDUCATION & CERTIFICATION */}
      <section id="credentials" className="py-14">
        <div className="max-w-4xl mx-auto px-6">
          <MotionReveal>
            <h2 className="mb-6 font-calligraphic text-3xl sm:text-4xl font-semibold text-[var(--ink)]">
              Education &amp; <span className="italic text-[var(--accent)]">Credentials</span>
            </h2>
          </MotionReveal>
          <div className="grid sm:grid-cols-3 gap-4">
            {BACKGROUND_ITEMS.map((item, idx) => (
              <MotionReveal key={item.title} delay={idx * 0.06} className="h-full">
                <div className="motion-card-hairline h-full bg-[var(--surface)] border border-[var(--border)] rounded-xl p-5 flex flex-col justify-between gap-3 transition-all duration-200 hover:border-[var(--accent)]/40 hover:shadow-[var(--shadow-tinted)]">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2 py-0.5 rounded bg-[var(--gold-soft)] text-[var(--gold)] font-mono text-[10px] font-semibold uppercase tracking-wider">
                        {item.category}
                      </span>
                      <span className="font-mono text-[11px] text-[var(--ink-subtle)]">{item.period}</span>
                    </div>
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block text-sm font-semibold text-[var(--ink)] hover:text-[var(--accent)] transition-colors"
                    >
                      {item.organization}
                    </a>
                    <p className="font-mono text-xs text-[var(--accent)]">{item.title}</p>
                    <p className="text-xs leading-relaxed text-[var(--ink-muted)] pt-0.5">{item.details}</p>
                  </div>
                </div>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      <GeometricDivider />

      {/* DOCS */}
      <section id="notes" className="py-12">
        <MotionReveal>
          <div className="max-w-4xl mx-auto px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="font-calligraphic text-2xl sm:text-3xl font-semibold text-[var(--ink)]">
                Engineering <span className="italic text-[var(--accent)]">Notes</span>
              </h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {DOCS_TOPICS.map((topic) => (
                  <Link
                    key={topic.slug}
                    href={`/docs/${topic.slug}`}
                    className="px-3 py-1.5 rounded-lg bg-[var(--surface)] border border-[var(--border)] font-mono text-xs font-medium text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent)] hover:bg-[var(--accent-soft)]/50 transition-colors"
                  >
                    {topic.name}
                  </Link>
                ))}
              </div>
            </div>
            <Link href="/docs" className="font-mono text-xs font-semibold text-[var(--accent)] hover:underline whitespace-nowrap shrink-0">
              Browse docs -&gt;
            </Link>
          </div>
        </MotionReveal>
      </section>
    </PublicShell>
  );
}
