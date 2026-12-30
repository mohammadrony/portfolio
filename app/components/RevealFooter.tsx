import { FaGithub, FaLinkedin, FaYoutube } from 'react-icons/fa';
import { SITE_CONFIG } from '@/lib/portfolio-data';

export default function RevealFooter() {
  return (
    <footer className="md:sticky md:bottom-0 z-0 bg-[var(--surface-dark)] text-[var(--ink-on-dark)] border-t border-[var(--border-dark)]">
      <div className="max-w-4xl mx-auto px-6 py-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[var(--ink-on-dark-muted)]">
        <span className="font-mono text-[var(--ink-on-dark-muted)]">
          &copy; {new Date().getFullYear()} {SITE_CONFIG.name} · Bangladesh
        </span>

        <div className="flex items-center gap-4">
          <a
            href={SITE_CONFIG.links.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="hover:text-[var(--ink-on-dark)] transition-colors"
          >
            <FaGithub className="text-sm" />
          </a>
          <a
            href={SITE_CONFIG.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="hover:text-[var(--ink-on-dark)] transition-colors"
          >
            <FaLinkedin className="text-sm" />
          </a>
          <a
            href={SITE_CONFIG.links.youtube}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="YouTube"
            className="hover:text-[var(--ink-on-dark)] transition-colors"
          >
            <FaYoutube className="text-sm" />
          </a>
        </div>
      </div>
    </footer>
  );
}
