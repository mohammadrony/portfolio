'use client';

import { useEffect, useRef, useState } from 'react';
import Script from 'next/script';
import { FaArrowRight } from 'react-icons/fa';
import PublicShell from '../components/PublicShell';
import { MotionReveal } from '../components/MotionPrimitives';
import { designSystem } from '@/lib/design-system';

declare global {
  interface Window {
    turnstile?: {
      render: (
        container: HTMLElement,
        options: {
          sitekey: string;
          theme?: 'light' | 'dark' | 'auto';
          callback?: (token: string) => void;
          'expired-callback'?: () => void;
          'error-callback'?: () => void;
        },
      ) => string;
      reset: (widgetId?: string) => void;
      remove: (widgetId?: string) => void;
    };
  }
}

const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || '';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [details, setDetails] = useState('');
  const [website, setWebsite] = useState(''); // Hidden honeypot

  const [turnstileToken, setTurnstileToken] = useState('');
  const [scriptLoaded, setScriptLoaded] = useState(false);
  const turnstileRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<string | null>(null);

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    if (!TURNSTILE_SITE_KEY || !scriptLoaded || !turnstileRef.current || !window.turnstile) {
      return;
    }
    if (widgetIdRef.current) return;

    widgetIdRef.current = window.turnstile.render(turnstileRef.current, {
      sitekey: TURNSTILE_SITE_KEY,
      theme: 'light',
      callback: (token: string) => setTurnstileToken(token),
      'expired-callback': () => setTurnstileToken(''),
      'error-callback': () => setTurnstileToken(''),
    });

    return () => {
      if (widgetIdRef.current && window.turnstile) {
        window.turnstile.remove(widgetIdRef.current);
        widgetIdRef.current = null;
      }
    };
  }, [scriptLoaded]);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (TURNSTILE_SITE_KEY && !turnstileToken) {
      setStatus('error');
      setFeedback('Please complete the bot verification check.');
      return;
    }

    setStatus('submitting');
    setFeedback('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          company,
          details,
          website,
          turnstileToken,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        setStatus('error');
        setFeedback(data.error || 'Could not send message. Please try again.');
        if (widgetIdRef.current && window.turnstile) {
          window.turnstile.reset(widgetIdRef.current);
          setTurnstileToken('');
        }
        return;
      }

      setStatus('success');
      setFeedback(data.message || 'Message received. Thank you for reaching out.');
      setName('');
      setEmail('');
      setCompany('');
      setDetails('');
      setWebsite('');
      if (widgetIdRef.current && window.turnstile) {
        window.turnstile.reset(widgetIdRef.current);
        setTurnstileToken('');
      }
    } catch {
      setStatus('error');
      setFeedback('Network error. Please try again.');
    }
  };

  return (
    <PublicShell>
      {TURNSTILE_SITE_KEY && (
        <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit" strategy="afterInteractive" onLoad={() => setScriptLoaded(true)} />
      )}

      <section className="py-14 sm:py-20">
        <div className="max-w-2xl mx-auto px-6 space-y-6">
          <div className="space-y-2">
            <MotionReveal immediate delay={0} y={12}>
              <p className={designSystem.typography.eyebrow}>Contact</p>
            </MotionReveal>
            <MotionReveal immediate delay={0.07} y={14}>
              <h1 className="font-calligraphic text-4xl sm:text-5xl font-semibold tracking-[-0.015em] text-[var(--ink)]">
                Get in <span className="italic text-[var(--accent)]">Touch</span>
              </h1>
            </MotionReveal>
            <MotionReveal immediate delay={0.13} y={12}>
              <p className="text-sm text-[var(--ink-muted)]">
                Tell me what you are building, or{' '}
                <a
                  href="https://cal.com/mohammadrony"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--accent)] font-medium underline underline-offset-4 hover:text-[var(--ink)] transition-colors"
                >
                  book a call
                </a>{' '}
                directly.
              </p>
            </MotionReveal>
          </div>

          <MotionReveal immediate delay={0.18} y={16}>
            <form onSubmit={handleSubmit} className={`${designSystem.components.card} motion-card-hairline space-y-4`}>
              {/* Hidden honeypot field to trap automated bots */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="c-website">Website</label>
                <input id="c-website" type="text" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="c-name" className="block font-mono text-xs font-medium text-[var(--ink)] mb-1">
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
                  <label htmlFor="c-email" className="block font-mono text-xs font-medium text-[var(--ink)] mb-1">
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
                <label htmlFor="c-company" className="block font-mono text-xs font-medium text-[var(--ink)] mb-1">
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
                <label htmlFor="c-details" className="block font-mono text-xs font-medium text-[var(--ink)] mb-1">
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

              {TURNSTILE_SITE_KEY && <div ref={turnstileRef} className="pt-1" />}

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
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className={`${designSystem.components.buttonPrimary} disabled:opacity-60 disabled:cursor-not-allowed`}
                >
                  <span>{status === 'submitting' ? 'Sending...' : 'Send Message'}</span>
                  <FaArrowRight className="text-xs" aria-hidden="true" />
                </button>
              </div>
            </form>
          </MotionReveal>
        </div>
      </section>
    </PublicShell>
  );
}
