'use client';

import { useState } from 'react';
import Link from 'next/link';
import { NavItem } from '@/lib/docs';
import { TOPICS, TOPIC_ORDER } from '@/lib/docs-config';
import TopicIcon from './TopicIcon';

interface Props {
  currentSlug: string[];
  nav: NavItem[];
  topic: string;
  allTopics: string[];
  isOpen: boolean;
  onClose: () => void;
  desktopOpen: boolean;
}

function computeExpanded(slug: string[]): Set<string> {
  const toExpand = new Set<string>();
  for (let i = 1; i < slug.length; i++) {
    toExpand.add(slug.slice(0, i).join('/'));
  }
  return toExpand;
}

export default function Sidebar({ currentSlug, nav, topic, allTopics, isOpen, onClose, desktopOpen }: Props) {
  const [expandedDirs, setExpandedDirs] = useState<Set<string>>(() => computeExpanded(currentSlug));
  const [prevSlugKey, setPrevSlugKey] = useState(() => currentSlug.join('/'));
  const currentSlugKey = currentSlug.join('/');

  if (prevSlugKey !== currentSlugKey) {
    setPrevSlugKey(currentSlugKey);
    setExpandedDirs(computeExpanded(currentSlug));
  }

  const toggleDir = (key: string) => {
    setExpandedDirs((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  const contentProps = {
    currentSlug,
    nav,
    topic,
    allTopics,
    expandedDirs,
    onToggle: toggleDir,
  };

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && <div className="fixed inset-0 z-20 bg-black/30 lg:hidden" onClick={onClose} aria-hidden="true" />}

      {/* Mobile drawer */}
      <aside
        className={`
          fixed top-0 left-0 z-30 h-full w-72 bg-[var(--surface)] border-r border-[var(--border)]
          transform transition-transform duration-200 lg:hidden
          ${isOpen ? 'translate-x-0' : '-translate-x-full'}
          overflow-y-auto
        `}
      >
        <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--border)]">
          <span className="font-semibold text-[var(--ink)]">Documentation</span>
          <button
            onClick={onClose}
            className="p-1 rounded text-[var(--ink-muted)] hover:text-[var(--accent)] hover:bg-[var(--surface-muted)]"
            aria-label="Close sidebar"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <SidebarContent {...contentProps} onNavigate={onClose} />
      </aside>

      {/* Desktop collapsible column */}
      <div
        className={`
          hidden lg:block flex-shrink-0 overflow-hidden transition-[width] duration-200
          ${desktopOpen ? 'w-72' : 'w-0'}
        `}
      >
        <aside className="sticky top-16 h-[calc(100vh-4rem)] w-72 bg-[var(--surface)] border-r border-[var(--border)] overflow-y-auto">
          <SidebarContent {...contentProps} onNavigate={() => {}} />
        </aside>
      </div>
    </>
  );
}

interface ContentProps {
  currentSlug: string[];
  nav: NavItem[];
  topic: string;
  allTopics: string[];
  expandedDirs: Set<string>;
  onToggle: (key: string) => void;
  onNavigate: () => void;
}

function SidebarContent({ currentSlug, nav, topic, allTopics, expandedDirs, onToggle, onNavigate }: ContentProps) {
  const orderedTopics = TOPIC_ORDER.filter((t) => allTopics.includes(t));

  return (
    <>
      {/* Topic switcher */}
      <div className="px-3 pt-4 pb-2">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--ink-subtle)] mb-2 px-1">Topics</p>
        <div className="grid grid-cols-2 gap-1">
          {orderedTopics.map((t) => {
            const config = TOPICS[t];
            const isActive = t === topic;
            return (
              <Link
                key={t}
                href={`/docs/${t}`}
                onClick={onNavigate}
                className={`
                  flex items-center gap-1.5 px-2 py-1.5 rounded-md text-xs font-medium transition-colors
                  ${
                    isActive
                      ? 'bg-[var(--accent-soft)] text-[var(--accent-deep)] border border-[var(--accent)]/20'
                      : 'text-[var(--ink-muted)] hover:bg-[var(--surface-muted)] hover:text-[var(--ink)]'
                  }
                `}
              >
                <span className={isActive ? 'text-[var(--accent)]' : 'text-[var(--ink-subtle)]'}>
                  <TopicIcon topic={t} className="w-3.5 h-3.5" />
                </span>
                {config?.label || t}
              </Link>
            );
          })}
        </div>
      </div>

      <div className="border-t border-[var(--border)] mx-3 my-2" />

      {/* Current topic nav */}
      <nav className="px-3 pb-8" aria-label="Documentation navigation">
        <div className="mb-1">
          <Link
            href={`/docs/${topic}`}
            onClick={onNavigate}
            className={`
              flex items-center gap-2 px-2 py-1.5 rounded-md text-sm font-semibold transition-colors
              ${currentSlug.length === 1 ? 'bg-[var(--accent-soft)] text-[var(--accent-deep)]' : 'text-[var(--ink)] hover:bg-[var(--surface-muted)]'}
            `}
          >
            <span className="text-[var(--accent)]">
              <TopicIcon topic={topic} className="w-4 h-4" />
            </span>
            {TOPICS[topic]?.label || topic}
          </Link>
        </div>

        <NavTree
          items={nav}
          currentSlug={currentSlug}
          expandedDirs={expandedDirs}
          onToggle={onToggle}
          onNavigate={onNavigate}
          depth={0}
          topicConfig={TOPICS[topic]}
        />
      </nav>
    </>
  );
}

interface TreeProps {
  items: NavItem[];
  currentSlug: string[];
  expandedDirs: Set<string>;
  onToggle: (key: string) => void;
  onNavigate: () => void;
  depth: number;
  topicConfig: (typeof TOPICS)[string];
}

function NavTree({ items, currentSlug, expandedDirs, onToggle, onNavigate, depth, topicConfig }: TreeProps) {
  return (
    <ul className={depth > 0 ? 'ml-3 border-l border-[var(--border)] pl-2' : ''}>
      {items.map((item) => {
        const key = item.slug.join('/');
        const isActive = key === currentSlug.join('/');
        const isExpanded = expandedDirs.has(key);

        if (item.isDir) {
          return (
            <li key={key}>
              <button
                onClick={() => onToggle(key)}
                className={`
                  w-full flex items-center justify-between gap-1 px-2 py-1.5 rounded-md text-sm transition-colors text-left
                  ${isActive ? 'bg-[var(--accent-soft)] text-[var(--accent-deep)] font-medium' : 'text-[var(--ink-muted)] hover:bg-[var(--surface-muted)] hover:text-[var(--ink)]'}
                `}
              >
                <span className="flex items-center gap-1.5 truncate">
                  <span className={isActive ? 'text-[var(--accent)]' : 'text-[var(--ink-subtle)]'}>
                    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                      <path d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V7z" />
                    </svg>
                  </span>
                  <span className="truncate">{item.title}</span>
                </span>
                <svg
                  className={`w-3.5 h-3.5 flex-shrink-0 text-[var(--ink-subtle)] transition-transform ${isExpanded ? 'rotate-90' : ''}`}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path d="M9 18l6-6-6-6" />
                </svg>
              </button>

              {isExpanded && item.children && (
                <NavTree
                  items={item.children}
                  currentSlug={currentSlug}
                  expandedDirs={expandedDirs}
                  onToggle={onToggle}
                  onNavigate={onNavigate}
                  depth={depth + 1}
                  topicConfig={topicConfig}
                />
              )}
            </li>
          );
        }

        return (
          <li key={key}>
            <Link
              href={`/docs/${item.slug.join('/')}`}
              onClick={onNavigate}
              className={`
                flex items-center gap-1.5 px-2 py-1.5 rounded-md text-sm transition-colors
                ${
                  isActive
                    ? 'bg-[var(--accent-soft)] text-[var(--accent-deep)] font-medium'
                    : 'text-[var(--ink-muted)] hover:bg-[var(--surface-muted)] hover:text-[var(--ink)]'
                }
              `}
            >
              <span className={`flex-shrink-0 ${isActive ? 'text-[var(--accent)]' : 'text-[var(--border-strong)]'}`}>
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                  <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                </svg>
              </span>
              <span className="truncate">{item.title}</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
