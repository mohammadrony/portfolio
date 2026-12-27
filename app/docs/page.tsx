import type { Metadata } from 'next';
import Link from 'next/link';
import { countDocs, getAllTopics } from '@/lib/docs';
import { TOPICS, TOPIC_ORDER } from '@/lib/docs-config';
import TopicIcon from './components/TopicIcon';
import DocsNavStatic from './components/DocsNavStatic';
import SearchModalTrigger from './components/SearchModalTrigger';
import RevealFooter from '../components/RevealFooter';

export const metadata: Metadata = {
  title: 'Documentation | Mohammad Rony',
  description:
    'Technical notes and guides on Kubernetes, Docker, Linux, AWS, Azure, GCP, and DevOps infrastructure.',
  alternates: { canonical: '/docs' },
  openGraph: {
    title: 'Documentation | Mohammad Rony',
    description:
      'Technical notes and guides on Kubernetes, Docker, Linux, AWS, Azure, GCP, and DevOps infrastructure.',
    url: 'https://mohammadrony.com/docs',
    images: [{ url: '/og-image.png', width: 1731, height: 909 }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
  },
};

export default function DocsLandingPage() {
  const allTopics = getAllTopics();
  const orderedTopics = TOPIC_ORDER.filter((t) => allTopics.includes(t));
  const totalDocs = orderedTopics.reduce((sum, t) => sum + countDocs(t), 0);

  return (
    <div className="min-h-[100svh] flex flex-col bg-[var(--surface-dark)]">
      <div className="relative z-10 flex-1 bg-[var(--bg)] text-[var(--ink)] shadow-tinted">
        <DocsNavStatic />

        <main id="main-content" className="max-w-4xl mx-auto px-6 py-14 sm:py-16">
          <div className="mb-12">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
              Documentation
            </p>
            <h1 className="mt-2 font-calligraphic text-4xl sm:text-5xl font-semibold tracking-[-0.015em] text-[var(--ink)]">
              Technical <span className="italic text-[var(--accent)]">Knowledge Base</span>
            </h1>
            <p className="mt-3 text-sm sm:text-base text-[var(--ink-muted)] max-w-xl mb-7">
              Engineering notes and guides across Linux, Kubernetes, Docker, Cloud, and Databases.{' '}
              <span className="font-mono text-xs text-[var(--accent)]">{totalDocs} docs</span>
            </p>

            <SearchModalTrigger />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {orderedTopics.map((topic) => {
              const config = TOPICS[topic];
              const count = countDocs(topic);
              if (!config) return null;
              return (
                <Link
                  key={topic}
                  href={`/docs/${topic}`}
                  className="group relative flex flex-col p-5 rounded-xl border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)] transition-colors duration-200"
                >
                  <div className="flex items-start justify-between mb-3">
                    <span className="p-2.5 rounded-lg bg-[var(--surface-muted)] border border-[var(--border)] text-[var(--accent)]">
                      <TopicIcon topic={topic} className="w-5 h-5" />
                    </span>
                    <span className="font-mono text-xs font-medium px-2 py-0.5 rounded bg-[var(--surface-muted)] text-[var(--ink-muted)]">
                      {count} docs
                    </span>
                  </div>

                  <h2 className="font-semibold text-[var(--ink)] text-base mb-1 group-hover:text-[var(--accent)] transition-colors">
                    {config.label}
                  </h2>
                  <p className="text-sm text-[var(--ink-muted)] flex-1 leading-relaxed">
                    {config.description}
                  </p>

                  <div className="mt-4 font-mono text-xs font-medium text-[var(--accent)]">
                    Browse -&gt;
                  </div>
                </Link>
              );
            })}
          </div>
        </main>
      </div>
      <RevealFooter />
    </div>
  );
}
