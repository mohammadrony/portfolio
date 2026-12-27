import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact | Mohammad Rony',
  description:
    'Get in touch with Mohammad Rony for DevOps, Cloud, Kubernetes, AI Infrastructure, or Forward Deployed Engineering engagements.',
  alternates: { canonical: '/contact' },
  openGraph: {
    title: 'Contact | Mohammad Rony',
    description:
      'Get in touch with Mohammad Rony for DevOps, Cloud, Kubernetes, AI Infrastructure, or Forward Deployed Engineering.',
    url: 'https://mohammadrony.com/contact',
    images: [{ url: '/og-image.png', width: 1731, height: 909 }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
