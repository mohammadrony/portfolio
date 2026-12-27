import Link from 'next/link';
import Image from 'next/image';
import {
  FaArrowRight,
  FaCalendarAlt,
  FaGithub,
  FaLinkedin,
  FaYoutube,
  FaBookOpen,
} from 'react-icons/fa';
import PublicShell from './components/PublicShell';
import SplitFlapDisplay from './components/SplitFlapDisplay';
import MagneticButton from './components/MagneticButton';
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
      <section className="py-16 sm:py-24 border-b border-[var(--border)] bg-dot-grid">
        <div className="max-w-4xl mx-auto px-6 space-y-6">
          <div className="flex items-center gap-4">
            <div className="relative h-14 w-14 rounded-full overflow-hidden border border-[var(--border-strong)] shrink-0">
              <Image
                src="/image.jpeg"
                alt="Mohammad Rony"
                fill
                priority
                sizes="56px"
                className="object-cover"
              />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[var(--ink)]">
                {SITE_CONFIG.name}
              </h1>
              <p className="text-sm text-[var(--ink-muted)]">
                DevOps, Cloud & AI Infrastructure Engineer
              </p>
            </div>
          </div>

          <p className="text-lg sm:text-xl leading-relaxed text-[var(--ink)] max-w-2xl">
            I design and ship production cloud platforms, Kubernetes infrastructure, and AI systems
            across AWS, Azure, and GCP.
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
            <MagneticButton
              href="/contact"
              variant="secondary"
              icon={<FaArrowRight className="text-xs" />}
            >
              Contact
            </MagneticButton>
            <MagneticButton href="/work" variant="secondary">
              View Work
            </MagneticButton>
          </div>

          <div className="flex flex-wrap items-center gap-5 pt-1 text-xs font-mono font-medium text-[var(--ink-muted)]">
            <a
              href={SITE_CONFIG.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[var(--ink)]"
            >
              <FaGithub aria-hidden="true" /> GitHub
            </a>
            <a
              href={SITE_CONFIG.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[var(--ink)]"
            >
              <FaLinkedin aria-hidden="true" /> LinkedIn
            </a>
            <a
              href={SITE_CONFIG.links.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[var(--ink)]"
            >
              <FaYoutube aria-hidden="true" /> YouTube
            </a>
            <Link href="/docs" className="inline-flex items-center gap-1.5 hover:text-[var(--ink)]">
              <FaBookOpen aria-hidden="true" /> Docs
            </Link>
          </div>
        </div>
      </section>

      {/* WHAT I DO */}
      <section className="py-14 border-b border-[var(--border)]">
        <div className="max-w-4xl mx-auto px-6">
          <div className="flex items-baseline justify-between gap-4 mb-5">
            <h2 className={designSystem.typography.eyebrow}>Capabilities</h2>
            <Link
              href="/services"
              className="font-mono text-xs font-medium text-[var(--accent)] hover:underline whitespace-nowrap"
            >
              How I Work -&gt;
            </Link>
          </div>
          <ul className="space-y-2.5 text-sm sm:text-base text-[var(--ink-muted)]">
            {CORE_CAPABILITIES.map((line) => (
              <li key={line} className="flex items-start gap-2.5">
                <span className="text-[var(--accent)] font-mono mt-0.5" aria-hidden="true">
                  -
                </span>
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* SELECTED WORK */}
      <section className="py-14 border-b border-[var(--border)]">
        <div className="max-w-4xl mx-auto px-6">
          <div className="flex items-baseline justify-between gap-4 mb-6">
            <h2 className={designSystem.typography.eyebrow}>Selected Work</h2>
            <Link
              href="/work"
              className="font-mono text-xs font-medium text-[var(--accent)] hover:underline whitespace-nowrap"
            >
              All projects -&gt;
            </Link>
          </div>

          <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
            {CASE_STUDIES.map((study) => (
              <div
                key={study.id}
                className="py-5 flex flex-col sm:flex-row sm:items-start justify-between gap-3"
              >
                <div className="space-y-1.5 max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2">
                    <Link
                      href={`/work#${study.slug}`}
                      className="text-base font-semibold text-[var(--ink)] hover:text-[var(--accent)] transition-colors"
                    >
                      {study.title}
                    </Link>
                    <span className="font-mono text-[11px] text-[var(--ink-subtle)]">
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

      {/* EXPERIENCE */}
      <section className="py-14 border-b border-[var(--border)]">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className={`${designSystem.typography.eyebrow} mb-6`}>Experience</h2>
          <div className="space-y-6">
            {EXPERIENCE_ITEMS.map((exp) => (
              <div key={exp.company} className="space-y-1">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <a
                    href={exp.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-base font-semibold text-[var(--ink)] hover:text-[var(--accent)]"
                  >
                    {exp.company}
                  </a>
                  <span className="font-mono text-xs text-[var(--ink-subtle)]">{exp.period}</span>
                </div>
                <p className="font-mono text-xs text-[var(--accent)]">{exp.role}</p>
                <p className="text-sm text-[var(--ink-muted)] pt-0.5">{exp.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TRAINING, EDUCATION & CERTIFICATION */}
      <section className="py-14 border-b border-[var(--border)]">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className={`${designSystem.typography.eyebrow} mb-6`}>
            Training, Education & Certification
          </h2>
          <div className="space-y-5">
            {BACKGROUND_ITEMS.map((item) => (
              <div key={item.title} className="space-y-1">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="flex flex-wrap items-baseline gap-2">
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-base font-semibold text-[var(--ink)] hover:text-[var(--accent)]"
                    >
                      {item.organization}
                    </a>
                    <span className="font-mono text-[11px] text-[var(--ink-subtle)]">
                      {item.category}
                    </span>
                  </div>
                  <span className="font-mono text-xs text-[var(--ink-subtle)]">{item.period}</span>
                </div>
                <p className="font-mono text-xs text-[var(--accent)]">{item.title}</p>
                <p className="text-sm text-[var(--ink-muted)] pt-0.5">{item.details}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DOCS */}
      <section className="py-12">
        <div className="max-w-4xl mx-auto px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className={designSystem.typography.eyebrow}>Documentation</h2>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {DOCS_TOPICS.map((topic) => (
                <Link
                  key={topic.slug}
                  href={`/docs/${topic.slug}`}
                  className="px-2.5 py-1 rounded-md bg-[var(--surface)] border border-[var(--border)] font-mono text-xs font-medium text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
                >
                  {topic.name}
                </Link>
              ))}
            </div>
          </div>
          <Link
            href="/docs"
            className="font-mono text-xs font-medium text-[var(--accent)] hover:underline whitespace-nowrap shrink-0"
          >
            Browse docs -&gt;
          </Link>
        </div>
      </section>
    </PublicShell>
  );
}
