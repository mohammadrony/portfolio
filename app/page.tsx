import Link from 'next/link';
import Image from 'next/image';
import {
  FaCalendarAlt,
  FaGithub,
  FaLinkedin,
  FaYoutube,
  FaBookOpen,
} from 'react-icons/fa';
import PublicShell from './components/PublicShell';
import SplitFlapDisplay from './components/SplitFlapDisplay';
import MagneticButton from './components/MagneticButton';
import GeometricDivider from './components/GeometricDivider';
import {
  SITE_CONFIG,
  SPLIT_FLAP_MESSAGES,
  CORE_CAPABILITIES,
  CASE_STUDIES,
  EXPERIENCE_ITEMS,
  BACKGROUND_ITEMS,
  DOCS_TOPICS,
} from '@/lib/portfolio-data';
import { designSystem } from '@/lib/design-system';

export default function HomePage() {
  return (
    <PublicShell>
      {/* HERO */}
      <section className="relative py-16 sm:py-24 border-b border-[var(--border)] bg-dot-grid">
        <div className="max-w-4xl mx-auto px-6 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--accent-soft)] border border-[var(--accent)]/25 font-mono text-[11px] font-medium text-[var(--accent-deep)]">
            <span className="h-2 w-2 rounded-full bg-[var(--accent-bright)] animate-pulse" aria-hidden="true" />
            Available for Remote Engagements | Dhaka, Bangladesh
          </div>

          <div className="flex items-center gap-4">
            <div className="relative h-16 w-16 rounded-full overflow-hidden ring-2 ring-[var(--accent)]/25 ring-offset-2 ring-offset-[var(--bg)] shrink-0">
              <Image
                src="/image.jpeg"
                alt="Mohammad Rony"
                fill
                priority
                sizes="64px"
                className="object-cover"
              />
            </div>
            <div>
              <h1 className="font-calligraphic text-4xl sm:text-5xl font-semibold tracking-[-0.015em] leading-none text-[var(--ink)]">
                {SITE_CONFIG.name}
              </h1>
              <p className="mt-1 text-sm text-[var(--ink-muted)]">
                Remote DevOps, Cloud &amp; Forward Deployed Engineer (FDE)
              </p>
            </div>
          </div>

          <p className="text-lg sm:text-xl leading-relaxed text-[var(--ink)] max-w-2xl">
            I design and ship{' '}
            <span className="font-calligraphic italic text-2xl sm:text-[1.65rem] font-semibold text-[var(--accent)]">
              production cloud platforms
            </span>
            , Kubernetes infrastructure, and AI systems across AWS, Azure, and GCP.
          </p>

          <div>
            <SplitFlapDisplay messages={SPLIT_FLAP_MESSAGES} label="FOCUS" />
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <MagneticButton
              href="https://cal.com/mohammadrony"
              external
              variant="primary"
              icon={<FaCalendarAlt className="text-xs" />}
            >
              Book a Call
            </MagneticButton>
            <MagneticButton href="/work" variant="secondary">
              View Work
            </MagneticButton>
          </div>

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
            <Link
              href="/docs"
              className="inline-flex items-center gap-1.5 hover:text-[var(--accent)] transition-colors"
            >
              <FaBookOpen aria-hidden="true" /> Docs
            </Link>
          </div>
        </div>
      </section>

      {/* CAPABILITIES */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-6">
          <div className="flex items-baseline justify-between gap-4 mb-6">
            <div>
              <p className={designSystem.typography.eyebrow}>Capabilities</p>
              <h2 className="mt-1 font-calligraphic text-3xl sm:text-4xl font-semibold text-[var(--ink)]">
                Core Engineering <span className="italic text-[var(--accent)]">Focus</span>
              </h2>
            </div>
            <Link
              href="/services"
              className="font-mono text-xs font-medium text-[var(--accent)] hover:underline whitespace-nowrap"
            >
              How I Work -&gt;
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {CORE_CAPABILITIES.map((line) => {
              const colonIdx = line.indexOf(':');
              const heading = colonIdx > -1 ? line.slice(0, colonIdx) : line;
              const body = colonIdx > -1 ? line.slice(colonIdx + 1).trim() : '';
              return (
                <div
                  key={line}
                  className="bg-[var(--surface)] border border-[var(--border)] rounded-xl p-5 transition-all duration-200 hover:border-[var(--accent)]/45 hover:shadow-[var(--shadow-tinted)] hover:-translate-y-0.5"
                >
                  <div className="flex items-center gap-2.5 mb-2">
                    <span
                      className="inline-block h-2 w-2 rotate-45 bg-[var(--accent)] shrink-0"
                      aria-hidden="true"
                    />
                    <h3 className="text-sm font-semibold text-[var(--ink)]">{heading}</h3>
                  </div>
                  <p className="text-sm leading-relaxed text-[var(--ink-muted)]">{body}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <GeometricDivider />

      {/* SELECTED WORK */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-6">
          <div className="flex items-baseline justify-between gap-4 mb-6">
            <div>
              <p className={designSystem.typography.eyebrow}>Selected Work</p>
              <h2 className="mt-1 font-calligraphic text-3xl sm:text-4xl font-semibold text-[var(--ink)]">
                Production <span className="italic text-[var(--accent)]">Systems</span>
              </h2>
            </div>
            <Link
              href="/work"
              className="font-mono text-xs font-medium text-[var(--accent)] hover:underline whitespace-nowrap"
            >
              All projects -&gt;
            </Link>
          </div>

          <div className="grid gap-4">
            {CASE_STUDIES.map((study) => (
              <div
                key={study.id}
                className="bg-[var(--surface)] border border-[var(--border)] rounded-xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-start justify-between gap-4 transition-all duration-200 hover:border-[var(--accent)]/45 hover:shadow-[var(--shadow-tinted)] hover:-translate-y-0.5"
              >
                <div className="space-y-1.5 max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <Link
                      href={`/work#${study.slug}`}
                      className="text-base font-semibold text-[var(--ink)] hover:text-[var(--accent)] transition-colors"
                    >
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
            ))}
          </div>
        </div>
      </section>

      <GeometricDivider />

      {/* EXPERIENCE */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-6">
          <div className="mb-6">
            <p className={designSystem.typography.eyebrow}>Experience</p>
            <h2 className="mt-1 font-calligraphic text-3xl sm:text-4xl font-semibold text-[var(--ink)]">
              Engineering <span className="italic text-[var(--accent)]">Track Record</span>
            </h2>
          </div>

          <div className="space-y-5 border-l-2 border-[var(--accent)]/25 pl-5">
            {EXPERIENCE_ITEMS.map((exp) => (
              <div key={exp.company} className="relative space-y-1">
                <span
                  className="absolute -left-[25px] top-2 h-2 w-2 rotate-45 bg-[var(--accent)] ring-4 ring-[var(--bg)]"
                  aria-hidden="true"
                />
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
            ))}
          </div>
        </div>
      </section>

      <GeometricDivider />

      {/* TRAINING, EDUCATION & CERTIFICATION */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-6">
          <div className="mb-6">
            <p className={designSystem.typography.eyebrow}>Credentials</p>
            <h2 className="mt-1 font-calligraphic text-3xl sm:text-4xl font-semibold text-[var(--ink)]">
              Training, Education &amp; <span className="italic text-[var(--accent)]">Certification</span>
            </h2>
          </div>
          <div className="grid sm:grid-cols-3 gap-4">
            {BACKGROUND_ITEMS.map((item) => (
              <div
                key={item.title}
                className="bg-[var(--surface)] border border-[var(--border)] rounded-xl p-5 flex flex-col justify-between gap-3 transition-all duration-200 hover:border-[var(--accent)]/40 hover:shadow-[var(--shadow-tinted)]"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2 py-0.5 rounded bg-[var(--gold-soft)] text-[var(--gold)] font-mono text-[10px] font-semibold uppercase tracking-wider">
                      {item.category}
                    </span>
                    <span className="font-mono text-[11px] text-[var(--ink-subtle)]">
                      {item.period}
                    </span>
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
                  <p className="text-xs leading-relaxed text-[var(--ink-muted)] pt-0.5">
                    {item.details}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <GeometricDivider />

      {/* DOCS */}
      <section className="py-14">
        <div className="max-w-4xl mx-auto px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className={designSystem.typography.eyebrow}>Documentation</p>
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
          <Link
            href="/docs"
            className="font-mono text-xs font-semibold text-[var(--accent)] hover:underline whitespace-nowrap shrink-0"
          >
            Browse docs -&gt;
          </Link>
        </div>
      </section>
    </PublicShell>
  );
}
