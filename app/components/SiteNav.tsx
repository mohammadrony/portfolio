'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FaBars, FaTimes } from 'react-icons/fa';
import { SITE_CONFIG } from '@/lib/portfolio-data';
import { classNames } from '@/lib/design-system';

const NAV_ITEMS = [
  { label: 'Work', href: '/work' },
  { label: 'How I Work', href: '/services' },
  { label: 'Docs', href: '/docs' },
  { label: 'Contact', href: '/contact' },
];

export default function SiteNav() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[var(--bg)]/95 backdrop-blur-md border-b border-[var(--border)]">
      <div className="max-w-4xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 font-mono text-sm font-semibold tracking-tight text-[var(--ink)] whitespace-nowrap shrink-0 group"
        >
          <span className="inline-flex items-center justify-center h-8 w-8 rounded-lg bg-white border border-[var(--accent)]/25 p-0.5 shadow-xs transition-all group-hover:border-[var(--accent)] group-hover:shadow-sm overflow-hidden">
            <img
              src="/logo-3d.png"
              alt=""
              width={28}
              height={28}
              className="h-full w-full object-contain mix-blend-multiply"
              aria-hidden="true"
            />
          </span>
          <span className="group-hover:text-[var(--accent)] transition-colors">
            {SITE_CONFIG.domain}
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => {
            const isActive =
              pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={classNames(
                  'relative px-3.5 py-2 rounded-lg text-sm font-medium whitespace-nowrap shrink-0 transition-colors',
                  isActive
                    ? 'text-[var(--ink)] bg-[var(--surface-muted)]'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-muted)]/60'
                )}
              >
                {item.label}
                {isActive && (
                  <span
                    className="absolute inset-x-3 -bottom-[13px] h-[2px] bg-[var(--accent)]"
                    aria-hidden="true"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="md:hidden inline-flex items-center justify-center p-2 rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--ink)]"
        >
          {mobileOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-[var(--border)] bg-[var(--surface)] px-6 py-3 space-y-1">
          {NAV_ITEMS.map((item) => {
            const isActive =
              pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={classNames(
                  'block px-3 py-2 rounded-lg text-sm font-medium',
                  isActive
                    ? 'bg-[var(--surface-muted)] text-[var(--ink)]'
                    : 'text-[var(--ink-muted)] hover:bg-[var(--surface-muted)]'
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      )}
    </header>
  );
}
