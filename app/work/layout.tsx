import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Work & Case Studies | Mohammad Rony',
  description:
    'Selected production systems by Mohammad Rony: multi-tenant AI gateways, GPU OCR pipelines, AWS and Azure Kubernetes platforms, and automated DevSecOps.',
  alternates: { canonical: '/work' },
  openGraph: {
    title: 'Work & Case Studies | Mohammad Rony',
    description:
      'Selected production systems: multi-tenant AI gateways, GPU OCR pipelines, AWS and Azure Kubernetes platforms, and DevSecOps.',
    url: 'https://mohammadrony.com/work',
    images: [{ url: '/og-image.png', width: 1731, height: 909 }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
  },
};

export default function WorkLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
