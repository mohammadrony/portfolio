import Link from 'next/link';
import { NavNeighbors } from '@/lib/docs';

interface Props {
  neighbors: NavNeighbors;
}

export default function PrevNext({ neighbors }: Props) {
  const { prev, next } = neighbors;
  if (!prev && !next) return null;

  return (
    <nav className="flex items-center justify-between gap-4 mt-10 pt-8 border-t border-[var(--border)]" aria-label="Previous and next pages">
      <div className="flex-1">
        {prev && (
          <Link
            href={`/docs/${prev.slug.join('/')}`}
            className="motion-card-hairline group flex flex-col gap-0.5 p-4 rounded-xl bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--accent)]/45 hover:shadow-[var(--shadow-tinted)] hover:-translate-y-0.5 transition-all duration-200"
          >
            <span className="flex items-center gap-1 font-mono text-xs text-[var(--ink-subtle)] group-hover:text-[var(--accent)] transition-colors">
              <svg
                className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-x-0.5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path d="M15 18l-6-6 6-6" />
              </svg>
              Previous
            </span>
            <span className="text-sm font-medium text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors truncate">{prev.title}</span>
          </Link>
        )}
      </div>
      <div className="flex-1 flex justify-end">
        {next && (
          <Link
            href={`/docs/${next.slug.join('/')}`}
            className="motion-card-hairline group flex flex-col gap-0.5 p-4 rounded-xl bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--accent)]/45 hover:shadow-[var(--shadow-tinted)] hover:-translate-y-0.5 transition-all duration-200 text-right w-full"
          >
            <span className="flex items-center justify-end gap-1 font-mono text-xs text-[var(--ink-subtle)] group-hover:text-[var(--accent)] transition-colors">
              Next
              <svg
                className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path d="M9 18l6-6-6-6" />
              </svg>
            </span>
            <span className="text-sm font-medium text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors truncate">{next.title}</span>
          </Link>
        )}
      </div>
    </nav>
  );
}
