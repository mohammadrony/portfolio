import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import Script from 'next/script';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#f8f7f3',
};

export const metadata: Metadata = {
  title: 'Mohammad Rony | DevOps, Cloud & AI Infrastructure Engineer',
  description:
    'Independent DevOps, Cloud, and AI Infrastructure Engineer building production Kubernetes clusters, multi-tenant LiteLLM gateways, GPU OCR pipelines, and SOC 2 DevSecOps for engineering teams.',
  metadataBase: new URL('https://mohammadrony.com'),
  alternates: {
    canonical: '/',
  },
  authors: [{ name: 'Mohammad Rony', url: 'https://mohammadrony.com' }],
  openGraph: {
    type: 'website',
    url: 'https://mohammadrony.com',
    title: 'Mohammad Rony | DevOps, Cloud & AI Infrastructure Engineer',
    description:
      'Production AI platforms, AWS EKS & Azure AKS clusters, GPU document pipelines, and DevSecOps automation for engineering teams.',
    siteName: 'mohammadrony.com',
    images: [
      {
        url: '/og-image.png',
        width: 1731,
        height: 909,
        alt: 'Mohammad Rony - DevOps, Cloud & AI Infrastructure Engineer',
        type: 'image/png',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mohammad Rony | DevOps, Cloud & AI Infrastructure Engineer',
    description:
      'Production AI platforms, AWS EKS & Azure AKS clusters, GPU document pipelines, and DevSecOps automation.',
    images: ['/og-image.png'],
  },
  icons: {
    icon: [
      { url: '/favicon-black.png', media: '(prefers-color-scheme: light)' },
      { url: '/favicon-white.png', media: '(prefers-color-scheme: dark)' },
    ],
    apple: '/favicon-black.png',
  },
};

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Mohammad Rony',
  alternateName: 'Md. Asaduzzaman Rony',
  url: 'https://mohammadrony.com',
  email: 'mailto:contact@mohammadrony.com',
  image: 'https://mohammadrony.com/image.jpeg',
  jobTitle: 'Independent AI Infrastructure & DevOps Engineer',
  description:
    'Independent DevOps and AI Infrastructure Engineer specializing in Kubernetes (AWS EKS, Azure AKS), LiteLLM gateways, GPU OCR pipelines, Terraform, GitOps, and SOC 2 DevSecOps.',
  knowsAbout: [
    'AI Infrastructure',
    'LiteLLM',
    'MCP',
    'DevOps',
    'Cloud Infrastructure',
    'Kubernetes',
    'AWS EKS',
    'Azure AKS',
    'Terraform',
    'Azure Bicep',
    'ArgoCD',
    'Kargo',
    'OpenTelemetry',
    'OpenObserve',
    'Grafana',
    'HashiCorp Vault',
    'Trivy',
    'SOC 2',
    'PaddleOCR',
    'Python',
  ],
  hasCredential: {
    '@type': 'EducationalOccupationalCredential',
    name: 'Certified Kubernetes Administrator (CKA, 2024)',
    credentialCategory: 'Professional Certification',
    recognizedBy: { '@type': 'Organization', name: 'The Linux Foundation' },
  },
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: 'Khulna University',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Khulna',
      addressCountry: 'BD',
    },
  },
  address: {
    '@type': 'PostalAddress',
    addressCountry: 'BD',
    addressRegion: 'Dhaka',
  },
  nationality: 'Bangladeshi',
  sameAs: [
    'https://github.com/mohammadrony',
    'https://linkedin.com/in/mohammadrony',
    'https://www.youtube.com/@mohammadrony29',
  ],
};

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Mohammad Rony',
  url: 'https://mohammadrony.com',
  description:
    'Portfolio and technical documentation of Mohammad Rony, DevOps, Cloud, and AI Infrastructure Engineer.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning data-scroll-behavior="smooth">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        {/* nosemgrep: react-dangerouslysetinnerhtml */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        {/* nosemgrep: react-dangerouslysetinnerhtml */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-9XH5NHDQGZ"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-9XH5NHDQGZ');
          `}
        </Script>
        {children}
      </body>
    </html>
  );
}
