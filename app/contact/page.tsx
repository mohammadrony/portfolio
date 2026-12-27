'use client';

import { useState } from 'react';
import { FaArrowRight } from 'react-icons/fa';
import PublicShell from '../components/PublicShell';
import MagneticButton from '../components/MagneticButton';
import { designSystem } from '@/lib/design-system';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [details, setDetails] = useState('');

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setStatus('submitting');
    setFeedback('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, company, service: 'general', details }),
      });

      const data = await response.json();
      if (!response.ok) {
        setStatus('error');
        setFeedback(data.error || 'Could not send message. Please try again.');
        return;
      }

      setStatus('success');
      setFeedback('Message received. Thank you for reaching out.');
      setName('');
      setEmail('');
      setCompany('');
      setDetails('');
    } catch {
      setStatus('error');
      setFeedback('Network error. Please try again.');
    }
  };

  return (
    <PublicShell>
      <section className="py-14 sm:py-20">
        <div className="max-w-2xl mx-auto px-6 space-y-6">
          <div className="space-y-2">
            <p className={designSystem.typography.eyebrow}>Contact</p>
            <h1 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-[var(--ink)]">
              Get in Touch
            </h1>
            <p className="text-sm text-[var(--ink-muted)]">
              Share your goal, stack, or engineering challenge below.
            </p>
          </div>

          <form onSubmit={handleSubmit} className={`${designSystem.components.card} space-y-4`}>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="c-name"
                  className="block font-mono text-xs font-medium text-[var(--ink)] mb-1"
                >
                  Name *
                </label>
                <input
                  id="c-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className={designSystem.components.input}
                />
              </div>
              <div>
                <label
                  htmlFor="c-email"
                  className="block font-mono text-xs font-medium text-[var(--ink)] mb-1"
                >
                  Email *
                </label>
                <input
                  id="c-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className={designSystem.components.input}
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="c-company"
                className="block font-mono text-xs font-medium text-[var(--ink)] mb-1"
              >
                Company
              </label>
              <input
                id="c-company"
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Optional"
                className={designSystem.components.input}
              />
            </div>

            <div>
              <label
                htmlFor="c-details"
                className="block font-mono text-xs font-medium text-[var(--ink)] mb-1"
              >
                Message *
              </label>
              <textarea
                id="c-details"
                required
                rows={4}
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder="Outline your goal or technical requirements..."
                className={designSystem.components.input}
              />
            </div>

            {status === 'success' && (
              <p role="status" className="text-sm font-medium text-[var(--accent)]">
                {feedback}
              </p>
            )}
            {status === 'error' && (
              <p role="alert" className="text-sm font-medium text-[var(--signal)]">
                {feedback}
              </p>
            )}

            <div className="pt-1">
              <MagneticButton
                type="submit"
                variant="primary"
                disabled={status === 'submitting'}
                icon={<FaArrowRight className="text-xs" />}
              >
                {status === 'submitting' ? 'Sending...' : 'Send Message'}
              </MagneticButton>
            </div>
          </form>
        </div>
      </section>
    </PublicShell>
  );
}
