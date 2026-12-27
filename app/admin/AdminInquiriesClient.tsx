'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  FaSignOutAlt,
  FaTrash,
  FaSave,
  FaEnvelope,
  FaPaperPlane,
  FaPlus,
  FaTimes,
  FaReply,
} from 'react-icons/fa';
import type {
  InquiryRecord,
  InquiryStatus,
  SentEmailRecord,
  OutreachRecord,
  ContractRecord,
  TrackerRecord,
} from '@/lib/db';
import { designSystem, classNames } from '@/lib/design-system';

interface Props {
  adminEmail: string;
  senderAddress: string;
  initialInquiries: InquiryRecord[];
  initialSentEmails: SentEmailRecord[];
  initialOutreach: OutreachRecord[];
  initialContracts: ContractRecord[];
  initialTracker: TrackerRecord[];
  dbWarning?: string;
}

type AdminTab = 'inbox' | 'outreach' | 'contracts' | 'tracker';
const STATUS_TABS: Array<'all' | InquiryStatus> = ['all', 'new', 'replied', 'archived'];

export default function AdminInquiriesClient({
  adminEmail,
  senderAddress,
  initialInquiries,
  initialSentEmails,
  initialOutreach,
  initialContracts,
  initialTracker,
  dbWarning,
}: Props) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<AdminTab>('inbox');

  /* Inbox & Email state */
  const [inquiries, setInquiries] = useState<InquiryRecord[]>(initialInquiries);
  const [sentEmails, setSentEmails] = useState<SentEmailRecord[]>(initialSentEmails);
  const [filter, setFilter] = useState<'all' | InquiryStatus>('all');
  const [search, setSearch] = useState('');
  const [notesDraft, setNotesDraft] = useState<Record<number, string>>({});
  const [busyId, setBusyId] = useState<string | null>(null);

  /* Compose / Reply modal state */
  const [composeOpen, setComposeOpen] = useState(false);
  const [composeInquiryId, setComposeInquiryId] = useState<number | null>(null);
  const [composeTo, setComposeTo] = useState('');
  const [composeSubject, setComposeSubject] = useState('');
  const [composeBody, setComposeBody] = useState('');
  const [composeStatus, setComposeStatus] = useState<'idle' | 'sending' | 'error'>('idle');
  const [composeError, setComposeError] = useState('');

  /* Outreach state */
  const [outreach, setOutreach] = useState<OutreachRecord[]>(initialOutreach);
  const [outName, setOutName] = useState('');
  const [outCompany, setOutCompany] = useState('');
  const [outChannel, setOutChannel] = useState('LinkedIn');
  const [outContact, setOutContact] = useState('');
  const [outFollowup, setOutFollowup] = useState('');
  const [outNotes, setOutNotes] = useState('');

  /* Contracts state */
  const [contracts, setContracts] = useState<ContractRecord[]>(initialContracts);
  const [conClient, setConClient] = useState('');
  const [conTitle, setConTitle] = useState('');
  const [conStatus, setConStatus] = useState('Active');
  const [conCadence, setConCadence] = useState('');
  const [conDeliverables, setConDeliverables] = useState('');

  /* Projects & Books state */
  const [tracker, setTracker] = useState<TrackerRecord[]>(initialTracker);
  const [trkKind, setTrkKind] = useState<'project' | 'book'>('project');
  const [trkTitle, setTrkTitle] = useState('');
  const [trkStatus, setTrkStatus] = useState('In Progress');
  const [trkLink, setTrkLink] = useState('');
  const [trkNotes, setTrkNotes] = useState('');

  const handleLogout = async () => {
    await fetch('/api/admin/logout', { method: 'POST' });
    router.push('/admin/login');
    router.refresh();
  };

  /* ==================== EMAIL COMPOSE / REPLY ==================== */

  const openCompose = (opts?: { to?: string; subject?: string; inquiryId?: number | null }) => {
    setComposeTo(opts?.to ?? '');
    setComposeSubject(opts?.subject ?? '');
    setComposeBody('');
    setComposeInquiryId(opts?.inquiryId ?? null);
    setComposeStatus('idle');
    setComposeError('');
    setComposeOpen(true);
  };

  const handleSendEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    setComposeStatus('sending');
    setComposeError('');

    try {
      const res = await fetch('/api/admin/email/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          toEmail: composeTo,
          subject: composeSubject,
          message: composeBody,
          inquiryId: composeInquiryId,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setComposeStatus('error');
        setComposeError(data.error || 'Could not send email.');
        return;
      }

      if (data.sent) {
        setSentEmails((prev) => [data.sent, ...prev]);
      }
      if (composeInquiryId) {
        setInquiries((prev) =>
          prev.map((row) => (row.id === composeInquiryId ? { ...row, status: 'replied' } : row))
        );
      }
      setComposeOpen(false);
    } catch {
      setComposeStatus('error');
      setComposeError('Network error while sending email.');
    }
  };

  /* ==================== INQUIRIES ACTIONS ==================== */

  const visibleInquiries = inquiries.filter((item) => {
    if (filter !== 'all' && item.status !== filter) return false;
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return (
      item.name.toLowerCase().includes(q) ||
      item.email.toLowerCase().includes(q) ||
      item.company.toLowerCase().includes(q) ||
      item.subject.toLowerCase().includes(q) ||
      item.message.toLowerCase().includes(q)
    );
  });

  const handleInquiryStatus = async (id: number, status: InquiryStatus) => {
    setBusyId(`inq-${id}`);
    try {
      const res = await fetch(`/api/admin/inquiries/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
      if (res.ok) {
        const data = (await res.json()) as { inquiry: InquiryRecord };
        setInquiries((prev) => prev.map((r) => (r.id === id ? data.inquiry : r)));
      }
    } finally {
      setBusyId(null);
    }
  };

  const handleInquiryNotes = async (id: number) => {
    const notes = notesDraft[id];
    if (notes === undefined) return;
    setBusyId(`inq-${id}`);
    try {
      const res = await fetch(`/api/admin/inquiries/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ notes }),
      });
      if (res.ok) {
        const data = (await res.json()) as { inquiry: InquiryRecord };
        setInquiries((prev) => prev.map((r) => (r.id === id ? data.inquiry : r)));
      }
    } finally {
      setBusyId(null);
    }
  };

  const handleDeleteInquiry = async (id: number) => {
    setBusyId(`inq-${id}`);
    try {
      const res = await fetch(`/api/admin/inquiries/${id}`, { method: 'DELETE' });
      if (res.ok) setInquiries((prev) => prev.filter((r) => r.id !== id));
    } finally {
      setBusyId(null);
    }
  };

  /* ==================== OUTREACH ACTIONS ==================== */

  const handleAddOutreach = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!outName.trim()) return;
    const res = await fetch('/api/admin/outreach', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: outName,
        company: outCompany,
        channel: outChannel,
        contactInfo: outContact,
        stage: 'Sent',
        nextFollowup: outFollowup,
        notes: outNotes,
      }),
    });
    if (res.ok) {
      const data = (await res.json()) as { lead: OutreachRecord };
      setOutreach((prev) => [data.lead, ...prev]);
      setOutName('');
      setOutCompany('');
      setOutContact('');
      setOutFollowup('');
      setOutNotes('');
    }
  };

  const handleOutreachStage = async (id: number, stage: string) => {
    const res = await fetch(`/api/admin/outreach/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ stage }),
    });
    if (res.ok) {
      const data = (await res.json()) as { lead: OutreachRecord };
      setOutreach((prev) => prev.map((r) => (r.id === id ? data.lead : r)));
    }
  };

  const handleDeleteOutreach = async (id: number) => {
    const res = await fetch(`/api/admin/outreach/${id}`, { method: 'DELETE' });
    if (res.ok) setOutreach((prev) => prev.filter((r) => r.id !== id));
  };

  /* ==================== CONTRACT ACTIONS ==================== */

  const handleAddContract = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!conClient.trim() || !conTitle.trim()) return;
    const res = await fetch('/api/admin/contracts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        client: conClient,
        title: conTitle,
        status: conStatus,
        cadence: conCadence,
        deliverables: conDeliverables,
        notes: '',
      }),
    });
    if (res.ok) {
      const data = (await res.json()) as { contract: ContractRecord };
      setContracts((prev) => [data.contract, ...prev]);
      setConClient('');
      setConTitle('');
      setConCadence('');
      setConDeliverables('');
    }
  };

  const handleContractStatus = async (id: number, status: string) => {
    const res = await fetch(`/api/admin/contracts/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      const data = (await res.json()) as { contract: ContractRecord };
      setContracts((prev) => prev.map((r) => (r.id === id ? data.contract : r)));
    }
  };

  const handleDeleteContract = async (id: number) => {
    const res = await fetch(`/api/admin/contracts/${id}`, { method: 'DELETE' });
    if (res.ok) setContracts((prev) => prev.filter((r) => r.id !== id));
  };

  /* ==================== TRACKER ACTIONS ==================== */

  const handleAddTracker = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!trkTitle.trim()) return;
    const res = await fetch('/api/admin/tracker', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        kind: trkKind,
        title: trkTitle,
        status: trkStatus,
        link: trkLink,
        notes: trkNotes,
      }),
    });
    if (res.ok) {
      const data = (await res.json()) as { item: TrackerRecord };
      setTracker((prev) => [data.item, ...prev]);
      setTrkTitle('');
      setTrkLink('');
      setTrkNotes('');
    }
  };

  const handleTrackerStatus = async (id: number, status: string) => {
    const res = await fetch(`/api/admin/tracker/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      const data = (await res.json()) as { item: TrackerRecord };
      setTracker((prev) => prev.map((r) => (r.id === id ? data.item : r)));
    }
  };

  const handleDeleteTracker = async (id: number) => {
    const res = await fetch(`/api/admin/tracker/${id}`, { method: 'DELETE' });
    if (res.ok) setTracker((prev) => prev.filter((r) => r.id !== id));
  };

  const counts = {
    all: inquiries.length,
    new: inquiries.filter((i) => i.status === 'new').length,
    replied: inquiries.filter((i) => i.status === 'replied').length,
    archived: inquiries.filter((i) => i.status === 'archived').length,
  };

  return (
    <div className="min-h-[100svh] flex flex-col">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 bg-[var(--bg)]/95 backdrop-blur-md border-b border-[var(--border)]">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="font-mono text-sm font-semibold text-[var(--ink)] hover:text-[var(--accent)]"
            >
              mohammadrony.com
            </Link>
            <span className="font-mono text-xs px-2 py-0.5 rounded bg-[var(--accent-soft)] text-[var(--accent)]">
              Admin
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => openCompose()}
              className="inline-flex items-center gap-1.5 whitespace-nowrap px-3.5 py-1.5 rounded-lg bg-[var(--ink)] text-[var(--bg)] font-mono text-xs font-medium hover:bg-[var(--accent)] transition-colors"
            >
              <FaPaperPlane className="text-[10px]" aria-hidden="true" /> Compose Email
            </button>
            <span className="hidden md:inline font-mono text-xs text-[var(--ink-muted)]">
              {adminEmail}
            </span>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 whitespace-nowrap px-3 py-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] font-mono text-xs text-[var(--ink)] hover:border-[var(--ink)]"
            >
              <FaSignOutAlt className="text-[11px]" aria-hidden="true" /> Sign out
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="max-w-5xl mx-auto px-6 flex items-center gap-1 overflow-x-auto border-t border-[var(--border)] py-2">
          {(
            [
              { id: 'inbox', label: `Inbox (${counts.new} new)` },
              { id: 'outreach', label: `Outreach (${outreach.length})` },
              { id: 'contracts', label: `Contracts (${contracts.length})` },
              { id: 'tracker', label: `Projects & Books (${tracker.length})` },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={classNames(
                'whitespace-nowrap px-3.5 py-1.5 rounded-lg font-mono text-xs font-medium transition-colors',
                activeTab === tab.id
                  ? 'bg-[var(--ink)] text-[var(--bg)]'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-muted)]'
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </header>

      <main className="max-w-5xl w-full mx-auto px-6 py-8 space-y-6">
        {dbWarning && (
          <div
            role="alert"
            className="rounded-xl bg-[var(--signal-soft)] border border-[var(--signal)]/30 p-4 text-sm text-[var(--signal)] font-medium"
          >
            {dbWarning}
          </div>
        )}

        {/* ==================== TAB 1: INBOX & INQUIRIES ==================== */}
        {activeTab === 'inbox' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className={designSystem.typography.eyebrow}>Inbox &amp; Contact Form</p>
                <h1 className="mt-1 text-2xl font-semibold tracking-[-0.02em] text-[var(--ink)]">
                  Messages ({senderAddress})
                </h1>
              </div>

              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search sender, subject, message..."
                className="sm:w-72 rounded-lg bg-[var(--surface)] border border-[var(--border-strong)] px-3.5 py-2 text-sm text-[var(--ink)] placeholder:text-[var(--ink-subtle)]"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {STATUS_TABS.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilter(tab)}
                  className={classNames(
                    'whitespace-nowrap px-3 py-1.5 rounded-lg font-mono text-xs font-medium border capitalize transition-colors',
                    filter === tab
                      ? 'bg-[var(--ink)] text-[var(--bg)] border-[var(--ink)]'
                      : 'bg-[var(--surface)] text-[var(--ink-muted)] border-[var(--border-strong)] hover:border-[var(--ink)]'
                  )}
                >
                  {tab} ({counts[tab]})
                </button>
              ))}
            </div>

            {visibleInquiries.length === 0 ? (
              <div className={`${designSystem.components.card} text-sm text-[var(--ink-muted)]`}>
                No messages in this view.
              </div>
            ) : (
              <div className="space-y-4">
                {visibleInquiries.map((item) => {
                  const currentNotes = notesDraft[item.id] ?? item.notes;
                  const notesChanged =
                    notesDraft[item.id] !== undefined && notesDraft[item.id] !== item.notes;

                  return (
                    <article key={item.id} className={`${designSystem.components.card} space-y-3`}>
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <h2 className="text-base font-semibold text-[var(--ink)]">
                              {item.name}
                            </h2>
                            {item.company && (
                              <span className="font-mono text-xs text-[var(--ink-muted)]">
                                ({item.company})
                              </span>
                            )}
                            <span className="font-mono text-[10px] uppercase px-2 py-0.5 rounded bg-[var(--surface-muted)] border border-[var(--border)] text-[var(--ink-muted)]">
                              {item.source === 'email' ? 'Direct Email' : 'Web Form'}
                            </span>
                            <span
                              className={classNames(
                                'font-mono text-[10px] font-medium px-2 py-0.5 rounded uppercase',
                                item.status === 'new' &&
                                  'bg-[var(--accent-soft)] text-[var(--accent)]',
                                item.status !== 'new' &&
                                  'bg-[var(--surface-muted)] text-[var(--ink-muted)]'
                              )}
                            >
                              {item.status}
                            </span>
                          </div>

                          {item.subject && (
                            <p className="mt-1 text-sm font-medium text-[var(--ink)]">
                              Subject: {item.subject}
                            </p>
                          )}

                          <div className="mt-1 flex flex-wrap items-center gap-3 text-xs font-mono text-[var(--ink-muted)]">
                            <span className="inline-flex items-center gap-1.5 text-[var(--accent)]">
                              <FaEnvelope className="text-[10px]" aria-hidden="true" />
                              {item.email}
                            </span>
                            <span>{new Date(item.created_at).toLocaleString()}</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              openCompose({
                                to: item.email,
                                subject: item.subject
                                  ? `Re: ${item.subject}`
                                  : `Re: Your message on mohammadrony.com`,
                                inquiryId: item.id,
                              })
                            }
                            className="inline-flex items-center gap-1.5 whitespace-nowrap px-3 py-1.5 rounded-lg bg-[var(--accent-soft)] text-[var(--accent)] font-mono text-xs font-medium hover:bg-[var(--accent)] hover:text-[var(--ink-on-dark)] transition-colors"
                          >
                            <FaReply className="text-[10px]" aria-hidden="true" /> Reply
                          </button>

                          <select
                            aria-label={`Status for ${item.name}`}
                            value={item.status}
                            disabled={busyId === `inq-${item.id}`}
                            onChange={(e) =>
                              handleInquiryStatus(item.id, e.target.value as InquiryStatus)
                            }
                            className="rounded-lg bg-[var(--surface)] border border-[var(--border-strong)] px-2.5 py-1.5 font-mono text-xs text-[var(--ink)]"
                          >
                            <option value="new">New</option>
                            <option value="replied">Replied</option>
                            <option value="archived">Archived</option>
                          </select>

                          <button
                            type="button"
                            disabled={busyId === `inq-${item.id}`}
                            onClick={() => handleDeleteInquiry(item.id)}
                            aria-label={`Delete inquiry from ${item.name}`}
                            className="p-2 rounded-lg border border-[var(--border-strong)] text-[var(--ink-muted)] hover:text-[var(--signal)] hover:border-[var(--signal)]"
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
                          placeholder="Private notes..."
                          className="flex-1 rounded-lg bg-[var(--surface)] border border-[var(--border-strong)] px-3 py-1.5 text-xs text-[var(--ink)] placeholder:text-[var(--ink-subtle)]"
                        />
                        {notesChanged && (
                          <button
                            type="button"
                            disabled={busyId === `inq-${item.id}`}
                            onClick={() => handleInquiryNotes(item.id)}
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

            {/* Sent Emails Log */}
            {sentEmails.length > 0 && (
              <div className="pt-6 border-t border-[var(--border)] space-y-3">
                <h2 className={designSystem.typography.eyebrow}>
                  Recently Sent ({sentEmails.length})
                </h2>
                <div className="space-y-2">
                  {sentEmails.slice(0, 10).map((mail) => (
                    <div
                      key={mail.id}
                      className="rounded-lg bg-[var(--surface)] border border-[var(--border)] px-4 py-3 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                    >
                      <div>
                        <span className="font-mono font-medium text-[var(--ink)]">
                          To: {mail.to_email}
                        </span>
                        <span className="mx-2 text-[var(--ink-subtle)]">|</span>
                        <span className="text-[var(--ink-muted)]">{mail.subject}</span>
                      </div>
                      <span className="font-mono text-[11px] text-[var(--ink-subtle)] shrink-0">
                        {new Date(mail.created_at).toLocaleString()}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ==================== TAB 2: OUTREACH & LEADS ==================== */}
        {activeTab === 'outreach' && (
          <div className="space-y-6">
            <div>
              <p className={designSystem.typography.eyebrow}>Cold Outreach &amp; Pipeline</p>
              <h1 className="mt-1 text-2xl font-semibold tracking-[-0.02em] text-[var(--ink)]">
                Outreach Log
              </h1>
            </div>

            <form
              onSubmit={handleAddOutreach}
              className={`${designSystem.components.card} grid sm:grid-cols-3 gap-3`}
            >
              <input
                type="text"
                required
                value={outName}
                onChange={(e) => setOutName(e.target.value)}
                placeholder="Contact name *"
                className={designSystem.components.input}
              />
              <input
                type="text"
                value={outCompany}
                onChange={(e) => setOutCompany(e.target.value)}
                placeholder="Company"
                className={designSystem.components.input}
              />
              <select
                value={outChannel}
                onChange={(e) => setOutChannel(e.target.value)}
                className={designSystem.components.input}
              >
                <option value="LinkedIn">LinkedIn</option>
                <option value="Cold Email">Cold Email</option>
                <option value="Cold Call">Cold Call</option>
                <option value="Referral">Referral</option>
              </select>
              <input
                type="text"
                value={outContact}
                onChange={(e) => setOutContact(e.target.value)}
                placeholder="Email / LinkedIn URL / Phone"
                className={designSystem.components.input}
              />
              <input
                type="text"
                value={outFollowup}
                onChange={(e) => setOutFollowup(e.target.value)}
                placeholder="Next follow-up (e.g. Jan 5)"
                className={designSystem.components.input}
              />
              <div className="flex gap-2">
                <input
                  type="text"
                  value={outNotes}
                  onChange={(e) => setOutNotes(e.target.value)}
                  placeholder="Short note"
                  className={designSystem.components.input}
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 whitespace-nowrap px-4 py-2 rounded-lg bg-[var(--ink)] text-[var(--bg)] font-mono text-xs font-medium hover:bg-[var(--accent)]"
                >
                  <FaPlus className="text-[10px]" aria-hidden="true" /> Add
                </button>
              </div>
            </form>

            <div className="space-y-3">
              {outreach.length === 0 ? (
                <div className={`${designSystem.components.card} text-sm text-[var(--ink-muted)]`}>
                  No outreach logged yet.
                </div>
              ) : (
                outreach.map((lead) => (
                  <div
                    key={lead.id}
                    className={`${designSystem.components.card} flex flex-col sm:flex-row sm:items-center justify-between gap-3`}
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-semibold text-sm text-[var(--ink)]">
                          {lead.name}
                        </span>
                        {lead.company && (
                          <span className="font-mono text-xs text-[var(--ink-muted)]">
                            ({lead.company})
                          </span>
                        )}
                        <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-[var(--surface-muted)] border border-[var(--border)] text-[var(--ink-muted)]">
                          {lead.channel}
                        </span>
                      </div>
                      <div className="text-xs font-mono text-[var(--ink-muted)] flex flex-wrap gap-3">
                        {lead.contact_info && <span>{lead.contact_info}</span>}
                        {lead.next_followup && (
                          <span className="text-[var(--accent)]">
                            Follow-up: {lead.next_followup}
                          </span>
                        )}
                      </div>
                      {lead.notes && (
                        <p className="text-xs text-[var(--ink-muted)]">{lead.notes}</p>
                      )}
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {lead.contact_info.includes('@') && (
                        <button
                          type="button"
                          onClick={() =>
                            openCompose({
                              to: lead.contact_info,
                              subject: `Following up - ${lead.company || lead.name}`,
                            })
                          }
                          className="px-2.5 py-1.5 rounded-lg bg-[var(--accent-soft)] text-[var(--accent)] font-mono text-xs hover:bg-[var(--accent)] hover:text-[var(--ink-on-dark)]"
                        >
                          Email
                        </button>
                      )}
                      <select
                        value={lead.stage}
                        onChange={(e) => handleOutreachStage(lead.id, e.target.value)}
                        className="rounded-lg bg-[var(--surface)] border border-[var(--border-strong)] px-2.5 py-1.5 font-mono text-xs"
                      >
                        <option value="Sent">Sent</option>
                        <option value="Replied">Replied</option>
                        <option value="Call Booked">Call Booked</option>
                        <option value="Proposal">Proposal</option>
                        <option value="Won">Won</option>
                        <option value="Closed">Closed</option>
                      </select>
                      <button
                        type="button"
                        onClick={() => handleDeleteOutreach(lead.id)}
                        aria-label={`Delete ${lead.name}`}
                        className="p-2 rounded-lg border border-[var(--border-strong)] text-[var(--ink-muted)] hover:text-[var(--signal)]"
                      >
                        <FaTrash className="text-xs" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* ==================== TAB 3: CONTRACTS & CLIENTS ==================== */}
        {activeTab === 'contracts' && (
          <div className="space-y-6">
            <div>
              <p className={designSystem.typography.eyebrow}>Clients &amp; Agreements</p>
              <h1 className="mt-1 text-2xl font-semibold tracking-[-0.02em] text-[var(--ink)]">
                Contracts
              </h1>
            </div>

            <form
              onSubmit={handleAddContract}
              className={`${designSystem.components.card} grid sm:grid-cols-2 gap-3`}
            >
              <input
                type="text"
                required
                value={conClient}
                onChange={(e) => setConClient(e.target.value)}
                placeholder="Client name (e.g. Dviz Technologies) *"
                className={designSystem.components.input}
              />
              <input
                type="text"
                required
                value={conTitle}
                onChange={(e) => setConTitle(e.target.value)}
                placeholder="Contract scope (e.g. Part-Time DevOps & AI) *"
                className={designSystem.components.input}
              />
              <select
                value={conStatus}
                onChange={(e) => setConStatus(e.target.value)}
                className={designSystem.components.input}
              >
                <option value="Active">Active</option>
                <option value="Drafting">Drafting</option>
                <option value="Renewal">Renewal</option>
                <option value="Completed">Completed</option>
              </select>
              <input
                type="text"
                value={conCadence}
                onChange={(e) => setConCadence(e.target.value)}
                placeholder="Terms / capacity (e.g. Part-time retainer)"
                className={designSystem.components.input}
              />
              <div className="sm:col-span-2 flex gap-2">
                <input
                  type="text"
                  value={conDeliverables}
                  onChange={(e) => setConDeliverables(e.target.value)}
                  placeholder="Key goals / deliverables"
                  className={designSystem.components.input}
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 whitespace-nowrap px-4 py-2 rounded-lg bg-[var(--ink)] text-[var(--bg)] font-mono text-xs font-medium hover:bg-[var(--accent)]"
                >
                  <FaPlus className="text-[10px]" aria-hidden="true" /> Add
                </button>
              </div>
            </form>

            <div className="space-y-3">
              {contracts.length === 0 ? (
                <div className={`${designSystem.components.card} text-sm text-[var(--ink-muted)]`}>
                  No contracts tracked yet.
                </div>
              ) : (
                contracts.map((c) => (
                  <div
                    key={c.id}
                    className={`${designSystem.components.card} flex flex-col sm:flex-row sm:items-center justify-between gap-3`}
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-semibold text-base text-[var(--ink)]">
                          {c.client}
                        </span>
                        <span className="font-mono text-xs text-[var(--accent)]">{c.title}</span>
                      </div>
                      {c.cadence && (
                        <p className="font-mono text-xs text-[var(--ink-muted)]">{c.cadence}</p>
                      )}
                      {c.deliverables && (
                        <p className="text-sm text-[var(--ink-muted)]">{c.deliverables}</p>
                      )}
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <select
                        value={c.status}
                        onChange={(e) => handleContractStatus(c.id, e.target.value)}
                        className="rounded-lg bg-[var(--surface)] border border-[var(--border-strong)] px-2.5 py-1.5 font-mono text-xs"
                      >
                        <option value="Active">Active</option>
                        <option value="Drafting">Drafting</option>
                        <option value="Renewal">Renewal</option>
                        <option value="Completed">Completed</option>
                      </select>
                      <button
                        type="button"
                        onClick={() => handleDeleteContract(c.id)}
                        aria-label={`Delete ${c.client}`}
                        className="p-2 rounded-lg border border-[var(--border-strong)] text-[var(--ink-muted)] hover:text-[var(--signal)]"
                      >
                        <FaTrash className="text-xs" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* ==================== TAB 4: PROJECTS & BOOKS ==================== */}
        {activeTab === 'tracker' && (
          <div className="space-y-6">
            <div>
              <p className={designSystem.typography.eyebrow}>Personal Tracker</p>
              <h1 className="mt-1 text-2xl font-semibold tracking-[-0.02em] text-[var(--ink)]">
                Projects &amp; Books
              </h1>
            </div>

            <form
              onSubmit={handleAddTracker}
              className={`${designSystem.components.card} grid sm:grid-cols-3 gap-3`}
            >
              <select
                value={trkKind}
                onChange={(e) => setTrkKind(e.target.value as 'project' | 'book')}
                className={designSystem.components.input}
              >
                <option value="project">Project / App</option>
                <option value="book">Book / Tutorial</option>
              </select>
              <input
                type="text"
                required
                value={trkTitle}
                onChange={(e) => setTrkTitle(e.target.value)}
                placeholder="Title (e.g. DevOps AI Agent / AFD Tutorial) *"
                className={designSystem.components.input}
              />
              <select
                value={trkStatus}
                onChange={(e) => setTrkStatus(e.target.value)}
                className={designSystem.components.input}
              >
                <option value="Planned">Planned</option>
                <option value="In Progress">In Progress</option>
                <option value="Shipped / Done">Shipped / Done</option>
              </select>
              <input
                type="url"
                value={trkLink}
                onChange={(e) => setTrkLink(e.target.value)}
                placeholder="GitHub / doc link (optional)"
                className={designSystem.components.input}
              />
              <div className="sm:col-span-2 flex gap-2">
                <input
                  type="text"
                  value={trkNotes}
                  onChange={(e) => setTrkNotes(e.target.value)}
                  placeholder="Progress or notes"
                  className={designSystem.components.input}
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 whitespace-nowrap px-4 py-2 rounded-lg bg-[var(--ink)] text-[var(--bg)] font-mono text-xs font-medium hover:bg-[var(--accent)]"
                >
                  <FaPlus className="text-[10px]" aria-hidden="true" /> Add
                </button>
              </div>
            </form>

            <div className="space-y-3">
              {tracker.length === 0 ? (
                <div className={`${designSystem.components.card} text-sm text-[var(--ink-muted)]`}>
                  No projects or books tracked yet.
                </div>
              ) : (
                tracker.map((item) => (
                  <div
                    key={item.id}
                    className={`${designSystem.components.card} flex flex-col sm:flex-row sm:items-center justify-between gap-3`}
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-[10px] uppercase px-2 py-0.5 rounded bg-[var(--accent-soft)] text-[var(--accent)]">
                          {item.kind}
                        </span>
                        <span className="font-semibold text-sm text-[var(--ink)]">
                          {item.title}
                        </span>
                        {item.link && (
                          <a
                            href={item.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-mono text-xs text-[var(--accent)] hover:underline"
                          >
                            Link -&gt;
                          </a>
                        )}
                      </div>
                      {item.notes && (
                        <p className="text-xs text-[var(--ink-muted)]">{item.notes}</p>
                      )}
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <select
                        value={item.status}
                        onChange={(e) => handleTrackerStatus(item.id, e.target.value)}
                        className="rounded-lg bg-[var(--surface)] border border-[var(--border-strong)] px-2.5 py-1.5 font-mono text-xs"
                      >
                        <option value="Planned">Planned</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Shipped / Done">Shipped / Done</option>
                      </select>
                      <button
                        type="button"
                        onClick={() => handleDeleteTracker(item.id)}
                        aria-label={`Delete ${item.title}`}
                        className="p-2 rounded-lg border border-[var(--border-strong)] text-[var(--ink-muted)] hover:text-[var(--signal)]"
                      >
                        <FaTrash className="text-xs" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </main>

      {/* ==================== COMPOSE / REPLY EMAIL MODAL ==================== */}
      {composeOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-[2px] p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Compose email"
        >
          <form
            onSubmit={handleSendEmail}
            className="w-full max-w-lg rounded-xl bg-[var(--surface)] border border-[var(--border-strong)] p-6 space-y-4 shadow-tinted"
          >
            <div className="flex items-center justify-between gap-3 pb-3 border-b border-[var(--border)]">
              <div>
                <h2 className="text-base font-semibold text-[var(--ink)]">
                  {composeInquiryId ? 'Reply to Inquiry' : 'Compose Email'}
                </h2>
                <p className="font-mono text-xs text-[var(--ink-muted)]">
                  From: {senderAddress}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setComposeOpen(false)}
                aria-label="Close compose dialog"
                className="p-2 rounded-lg border border-[var(--border-strong)] text-[var(--ink)]"
              >
                <FaTimes className="text-xs" />
              </button>
            </div>

            <div>
              <label htmlFor="mail-to" className="block font-mono text-xs text-[var(--ink)] mb-1">
                To *
              </label>
              <input
                id="mail-to"
                type="email"
                required
                value={composeTo}
                onChange={(e) => setComposeTo(e.target.value)}
                placeholder="client@company.com"
                className={designSystem.components.input}
              />
            </div>

            <div>
              <label
                htmlFor="mail-subject"
                className="block font-mono text-xs text-[var(--ink)] mb-1"
              >
                Subject *
              </label>
              <input
                id="mail-subject"
                type="text"
                required
                value={composeSubject}
                onChange={(e) => setComposeSubject(e.target.value)}
                placeholder="Subject line"
                className={designSystem.components.input}
              />
            </div>

            <div>
              <label
                htmlFor="mail-body"
                className="block font-mono text-xs text-[var(--ink)] mb-1"
              >
                Message *
              </label>
              <textarea
                id="mail-body"
                required
                rows={6}
                value={composeBody}
                onChange={(e) => setComposeBody(e.target.value)}
                placeholder="Write your reply..."
                className={designSystem.components.input}
              />
            </div>

            {composeStatus === 'error' && (
              <p role="alert" className="text-xs font-medium text-[var(--signal)]">
                {composeError}
              </p>
            )}

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setComposeOpen(false)}
                className={designSystem.components.buttonSecondary}
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={composeStatus === 'sending'}
                className={designSystem.components.buttonPrimary}
              >
                <FaPaperPlane className="text-xs" aria-hidden="true" />
                {composeStatus === 'sending' ? 'Sending...' : 'Send Email'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
