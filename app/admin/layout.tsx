import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Admin | mohammadrony.com',
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-[100svh] bg-[var(--bg)] text-[var(--ink)]">{children}</div>
  );
}
