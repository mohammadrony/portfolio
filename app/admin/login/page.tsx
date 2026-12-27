'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { designSystem } from '@/lib/design-system';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Invalid credentials.');
        setLoading(false);
        return;
      }

      router.push('/admin');
      router.refresh();
    } catch {
      setError('Network error. Please try again.');
      setLoading(false);
    }
  };

  return (
    <main className="min-h-[100svh] flex items-center justify-center px-6 py-12 bg-dot-grid">
      <div className="w-full max-w-sm space-y-6">
        <div className="space-y-1">
          <p className={designSystem.typography.eyebrow}>Private Console</p>
          <h1 className="text-2xl font-semibold tracking-[-0.02em] text-[var(--ink)]">
            Sign in
          </h1>
        </div>

        <form onSubmit={handleSubmit} className={`${designSystem.components.card} space-y-4`}>
          <div>
            <label
              htmlFor="admin-email"
              className="block font-mono text-xs font-medium text-[var(--ink)] mb-1"
            >
              Email
            </label>
            <input
              id="admin-email"
              type="email"
              required
              autoComplete="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={designSystem.components.input}
            />
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="block font-mono text-xs font-medium text-[var(--ink)] mb-1"
            >
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={designSystem.components.input}
            />
          </div>

          {error && (
            <p role="alert" className="text-xs font-medium text-[var(--signal)]">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className={`${designSystem.components.buttonPrimary} w-full`}
          >
            {loading ? 'Signing in...' : 'Sign in'}
          </button>
        </form>

        <div>
          <Link
            href="/"
            className="font-mono text-xs text-[var(--ink-muted)] hover:text-[var(--ink)]"
          >
            &lt;- Back to mohammadrony.com
          </Link>
        </div>
      </div>
    </main>
  );
}
