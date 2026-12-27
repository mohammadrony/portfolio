'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { FaSignOutAlt, FaTrash, FaSave, FaEnvelope } from 'react-icons/fa';
import type { InquiryRecord, InquiryStatus } from '@/lib/db';
import { designSystem, classNames } from '@/lib/design-system';

interface Props {
  adminEmail: string;
  initialInquiries: InquiryRecord[];
  dbWarning?: string;
}

const STATUS_TABS: Array<'all' | InquiryStatus> = ['all', 'new', 'replied', 'archived'];

export default function AdminInquiriesClient({
  adminEmail,
  initialInquiries,
  dbWarning,
}: Props) {
  const router = useRouter();
  const [inquiries, setInquiries] = useState<InquiryRecord[]>(initialInquiries);
  const [filter, setFilter] = useState<'all' | InquiryStatus>('all');
  const [search, setSearch] = useState('');
  const [notesDraft, setNotesDraft] = useState<Record<number, string>>({});
  const [savingId, setSavingId] = useState<number | null>(null);

  const visible = inquiries.filter((item) => {
    if (filter !== 'all' && item.status !== filter) return false;
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return (
      item.name.toLowerCase().includes(q) ||
      item.email.toLowerCase().includes(q) ||
      item.company.toLowerCase().includes(q) ||
      item.message.toLowerCase().includes(q)
    );
  });

  const handleStatusChange = async (id: number, status: InquiryStatus) => {
    setSavingId(id);
    try {
      const res = await fetch(`/api/admin/inquiries/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
      if (res.ok) {
        const data = (await res.json()) as { inquiry: InquiryRecord };
        setInquiries((prev) => prev.map((row) => (row.id === id ? data.inquiry : row)));
      }
    } finally {
      setSavingId(null);
    }
  };

  const handleSaveNotes = async (id: number) => {
    const notes = notesDraft[id];
    if (notes === undefined) return;
    setSavingId(id);
    try {
      const res = await fetch(`/api/admin/inquiries/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ notes }),
      });
      if (res.ok) {
        const data = (await res.json()) as { inquiry: InquiryRecord };
        setInquiries((prev) => prev.map((row) => (row.id === id ? data.inquiry : row)));
      }
    } finally {
      setSavingId(null);
    }
  };

  const handleDelete = async (id: number) => {
    setSavingId(id);
    try {
      const res = await fetch(`/api/admin/inquiries/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setInquiries((prev) => prev.filter((row) => row.id !== id));
      }
    } finally {
      setSavingId(null);
    }
  };

  const handleLogout = async () => {
    await fetch('/api/admin/logout', { method: 'POST' });
    router.push('/admin/login');
    router.refresh();
  };

  const counts = {
    all: inquiries.length,
    new: inquiries.filter((i) => i.status === 'new').length,
    replied: inquiries.filter((i) => i.status === 'replied').length,
    archived: inquiries.filter((i) => i.status === 'archived').length,
  };

  return (
    <div className="min-h-[100svh] flex flex-col">
      <header className="sticky top-0 z-30 h-16 bg-[var(--bg)]/95 backdrop-blur-md border-b border-[var(--border)]">
        <div className="max-w-5xl mx-auto px-6 h-full flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="font-mono text-sm font-semibold text-[var(--ink)] hover:text-[var(--accent)]"
            >
              mohammadrony.com
            </Link>
            <span className="font-mono text-xs px-2 py-0.5 rounded bg-[var(--accent-soft)] text-[var(--accent)]">
              Admin CMS
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline font-mono text-xs text-[var(--ink-muted)]">
              {adminEmail}
            </span>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] font-mono text-xs text-[var(--ink)] hover:border-[var(--ink)]"
            >
              <FaSignOutAlt className="text-[11px]" aria-hidden="true" /> Sign out
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-5xl w-full mx-auto px-6 py-10 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className={designSystem.typography.eyebrow}>Requests</p>
            <h1 className="mt-1 text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[var(--ink)]">
              Contact Inquiries
            </h1>
          </div>

          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search name, email, company..."
            className="sm:w-72 rounded-lg bg-[var(--surface)] border border-[var(--border-strong)] px-3.5 py-2 text-sm text-[var(--ink)] placeholder:text-[var(--ink-subtle)]"
          />
        </div>

        {dbWarning && (
          <div
            role="alert"
            className="rounded-xl bg-[var(--signal-soft)] border border-[var(--signal)]/30 p-4 text-sm text-[var(--signal)] font-medium"
          >
            {dbWarning}
          </div>
        )}

        {/* Status filter tabs */}
        <div className="flex flex-wrap gap-2">
          {STATUS_TABS.map((tab) => {
            const active = filter === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={classNames(
                  'whitespace-nowrap px-3.5 py-1.5 rounded-lg font-mono text-xs font-medium border capitalize transition-colors',
                  active
                    ? 'bg-[var(--ink)] text-[var(--bg)] border-[var(--ink)]'
                    : 'bg-[var(--surface)] text-[var(--ink-muted)] border-[var(--border-strong)] hover:border-[var(--ink)]'
                )}
              >
                {tab} ({counts[tab]})
              </button>
            );
          })}
        </div>

        {visible.length === 0 ? (
          <div className={`${designSystem.components.card} text-sm text-[var(--ink-muted)]`}>
            No inquiries found.
          </div>
        ) : (
          <div className="space-y-4">
            {visible.map((item) => {
              const currentNotes = notesDraft[item.id] ?? item.notes;
              const notesChanged =
                notesDraft[item.id] !== undefined && notesDraft[item.id] !== item.notes;

              return (
                <article key={item.id} className={`${designSystem.components.card} space-y-4`}>
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="text-base font-semibold text-[var(--ink)]">{item.name}</h2>
                        {item.company && (
                          <span className="font-mono text-xs text-[var(--ink-muted)]">
                            ({item.company})
                          </span>
                        )}
                        <span
                          className={classNames(
                            'font-mono text-[11px] font-medium px-2 py-0.5 rounded uppercase',
                            item.status === 'new' &&
                              'bg-[var(--accent-soft)] text-[var(--accent)]',
                            item.status === 'replied' &&
                              'bg-[var(--surface-muted)] text-[var(--ink)]',
                            item.status === 'archived' &&
                              'bg-[var(--surface-muted)] text-[var(--ink-subtle)]'
                          )}
                        >
                          {item.status}
                        </span>
                      </div>
                      <div className="mt-1 flex flex-wrap items-center gap-3 text-xs font-mono text-[var(--ink-muted)]">
                        <a
                          href={`mailto:${item.email}`}
                          className="inline-flex items-center gap-1.5 text-[var(--accent)] hover:underline"
                        >
                          <FaEnvelope className="text-[10px]" aria-hidden="true" />
                          {item.email}
                        </a>
                        <span>{new Date(item.created_at).toLocaleString()}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <select
                        aria-label={`Status for ${item.name}`}
                        value={item.status}
                        disabled={savingId === item.id}
                        onChange={(e) =>
                          handleStatusChange(item.id, e.target.value as InquiryStatus)
                        }
                        className="rounded-lg bg-[var(--surface)] border border-[var(--border-strong)] px-2.5 py-1.5 font-mono text-xs text-[var(--ink)]"
                      >
                        <option value="new">New</option>
                        <option value="replied">Replied</option>
                        <option value="archived">Archived</option>
                      </select>

                      <button
                        type="button"
                        disabled={savingId === item.id}
                        onClick={() => handleDelete(item.id)}
                        aria-label={`Delete inquiry from ${item.name}`}
                        className="p-2 rounded-lg border border-[var(--border-strong)] text-[var(--ink-muted)] hover:text-[var(--signal)] hover:border-[var(--signal)] transition-colors"
                      >
                        <FaTrash className="text-xs" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  <p className="text-sm text-[var(--ink)] whitespace-pre-line leading-relaxed bg-[var(--surface-muted)]/60 rounded-lg p-3.5 border border-[var(--border)]">
                    {item.message}
                  </p>

                  <div className="flex flex-col sm:flex-row gap-2">
                    <input
                      type="text"
                      value={currentNotes}
                      onChange={(e) =>
                        setNotesDraft((prev) => ({ ...prev, [item.id]: e.target.value }))
                      }
                      placeholder="Add private follow-up notes..."
                      className="flex-1 rounded-lg bg-[var(--surface)] border border-[var(--border-strong)] px-3 py-1.5 text-xs text-[var(--ink)] placeholder:text-[var(--ink-subtle)]"
                    />
                    {notesChanged && (
                      <button
                        type="button"
                        disabled={savingId === item.id}
                        onClick={() => handleSaveNotes(item.id)}
                        className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--ink)] text-[var(--bg)] font-mono text-xs hover:bg-[var(--accent)]"
                      >
                        <FaSave className="text-[10px]" aria-hidden="true" /> Save note
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
