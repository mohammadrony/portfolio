import type { Metadata, Viewport } from 'next';
import { Cormorant_Garamond, Geist, Geist_Mono } from 'next/font/google';
import Script from 'next/script';
import './globals.css';

const cormorant = Cormorant_Garamond({
  variable: '--font-calligraphic',
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  style: ['normal', 'italic'],
});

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
  themeColor: '#fafaf8',
};

export const metadata: Metadata = {
  title: 'Mohammad Rony | DevOps Engineer',
  description:
    'Remote DevOps Engineer based in Dhaka, Bangladesh. Building production Kubernetes (AWS EKS, Azure AKS), Terraform, GitOps, AI infrastructure, and SOC 2 DevSecOps for global teams.',
  metadataBase: new URL('https://mohammadrony.com'),
  alternates: {
    canonical: '/',
  },
  authors: [{ name: 'Mohammad Rony', url: 'https://mohammadrony.com' }],
  openGraph: {
    type: 'website',
    url: 'https://mohammadrony.com',
    title: 'Mohammad Rony | DevOps Engineer',
    description:
      'Remote DevOps Engineer from Bangladesh building production Kubernetes clusters, cloud platforms, AI infrastructure, and DevSecOps automation for global teams.',
    siteName: 'mohammadrony.com',
    images: [
      {
        url: '/og-image.png',
        width: 1731,
        height: 909,
        alt: 'Mohammad Rony - DevOps Engineer',
        type: 'image/png',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mohammad Rony | DevOps Engineer',
    description:
      'Remote DevOps Engineer from Bangladesh working with US and global teams on Kubernetes, cloud platforms, and DevSecOps.',
    images: ['/og-image.png'],
  },
  icons: {
    icon: [
      { url: '/logo-3d.png', type: 'image/png' },
    ],
    apple: '/logo-3d.png',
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
  jobTitle: 'DevOps Engineer',
  description:
    'Remote DevOps Engineer based in Dhaka, Bangladesh, specializing in Kubernetes (AWS EKS, Azure AKS), Terraform, GitOps, observability, AI infrastructure, and SOC 2 DevSecOps for global teams.',
  knowsAbout: [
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
    'AI Infrastructure',
    'LiteLLM',
    'MCP',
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
    'Portfolio and technical documentation of Mohammad Rony, Remote DevOps Engineer from Bangladesh.',
};

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'Mohammad Rony - Remote DevOps Consulting',
  url: 'https://mohammadrony.com',
  email: 'contact@mohammadrony.com',
  description:
    'Remote DevOps, Kubernetes, Cloud, and DevSecOps engineering services from Dhaka, Bangladesh for US, European, and global engineering teams.',
  areaServed: ['United States', 'Europe', 'Worldwide'],
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Dhaka',
    addressCountry: 'BD',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning data-scroll-behavior="smooth">
      <body className={`${cormorant.variable} ${geistSans.variable} ${geistMono.variable} antialiased`}>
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
        {/* nosemgrep: react-dangerouslysetinnerhtml */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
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
