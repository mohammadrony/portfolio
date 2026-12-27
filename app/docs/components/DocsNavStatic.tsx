'use client';

import Link from 'next/link';
import { useState } from 'react';
import { FaSearch, FaGithub } from 'react-icons/fa';
import SearchModal from './SearchModal';
import { SITE_CONFIG } from '@/lib/portfolio-data';

const NAV_LINKS = [
  { label: 'Work', href: '/work' },
  { label: 'How I Work', href: '/services' },
  { label: 'Docs', href: '/docs', active: true },
  { label: 'Contact', href: '/contact' },
];

export default function DocsNavStatic() {
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 h-16 bg-[var(--bg)]/95 backdrop-blur-md border-b border-[var(--border)]">
        <div className="max-w-4xl mx-auto px-6 h-full flex items-center justify-between gap-4">
          <Link
            href="/"
            aria-label={SITE_CONFIG.name}
            className="inline-flex items-center gap-2 text-[var(--ink)] whitespace-nowrap shrink-0 group"
          >
            <img
              src="/logo-3d.png"
              alt=""
              width={32}
              height={32}
              className="h-8 w-8 object-contain mix-blend-multiply transition-transform duration-200 group-hover:scale-105"
              aria-hidden="true"
            />
            <span className="font-calligraphic text-xl font-semibold tracking-wide group-hover:text-[var(--accent)] transition-colors">
              M. Rony
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={item.active ? 'page' : undefined}
                className={
                  item.active
                    ? 'relative px-3 py-2 rounded-lg text-sm font-medium text-[var(--ink)] bg-[var(--surface-muted)] whitespace-nowrap'
                    : 'px-3 py-2 rounded-lg text-sm font-medium text-[var(--ink-muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-muted)]/60 whitespace-nowrap transition-colors'
                }
              >
                {item.label}
                {item.active && (
                  <span
                    className="absolute inset-x-3 -bottom-[13px] h-[2px] bg-[var(--accent)]"
                    aria-hidden="true"
                  />
                )}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="inline-flex items-center gap-2 text-xs font-mono text-[var(--ink-muted)] bg-[var(--surface)] border border-[var(--border-strong)] hover:border-[var(--ink)] px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap"
              aria-label="Search documentation"
            >
              <FaSearch className="text-[11px]" aria-hidden="true" />
              <span className="hidden sm:inline">Search</span>
              <kbd className="hidden sm:inline text-[10px] bg-[var(--surface-muted)] border border-[var(--border)] rounded px-1 py-0.5 text-[var(--ink-subtle)]">
                Ctrl+K
              </kbd>
            </button>

            <a
              href={SITE_CONFIG.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg text-[var(--ink-muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-muted)] transition-colors"
              aria-label="GitHub"
            >
              <FaGithub className="text-base" />
            </a>
          </div>
        </div>
      </header>

      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
