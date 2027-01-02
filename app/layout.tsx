import type { Metadata, Viewport } from 'next';
import { Plus_Jakarta_Sans, Outfit } from 'next/font/google';
import './globals.css';
import ServiceWorkerRegister from '@/components/ServiceWorkerRegister';
import LayoutWrapper from '@/components/LayoutWrapper';
import { SITE_CONFIG } from '@/lib/site-config';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#09142B',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: `${SITE_CONFIG.shortName} | EAPCET, NEET, POLYCET & TSRJC Coaching`,
    template: `%s | ${SITE_CONFIG.shortName}`,
  },
  description:
    'Rachakonda Solutions Private Limited (EST. 2012). 45-day coaching for EAPCET, NEET, POLYCET & TSRJC (Offline Gajwel Campus & Live Online Zoom, English & Telugu Medium) with guided college exposure visits and free admission counselling.',
  manifest: '/manifest.json',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-48x48.png', sizes: '48x48', type: 'image/png' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  keywords: [
    'Rachakonda Solutions Private Limited',
    'EAPCET coaching Gajwel',
    'NEET coaching Telangana',
    'POLYCET coaching Gajwel',
    'TSRJC coaching Telangana',
    'education consultancy Telangana AP',
    'admission counselling Telangana AP',
    'guided college exposure visits',
    'career guidance Telangana',
  ],
  openGraph: {
    title: `${SITE_CONFIG.legalName} — Entrance Coaching & Admission Counselling`,
    description:
      '45-day coaching for EAPCET, NEET, POLYCET & TSRJC (Offline Gajwel Campus & Live Online Zoom, English & Telugu Medium) plus free college exposure visits and admission counselling.',
    url: SITE_CONFIG.siteUrl,
    siteName: SITE_CONFIG.legalName,
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: '/og-preview.png?v=1',
        width: 1200,
        height: 630,
        alt: 'Rachakonda Solutions Private Limited — EAPCET, NEET, POLYCET & TSRJC Coaching',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE_CONFIG.legalName} — Entrance Coaching & Counselling`,
    description: '45-day EAPCET, NEET, POLYCET & TSRJC coaching (Offline Gajwel & Live Online Zoom).',
    images: ['/og-preview.png?v=1'],
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'EducationalOrganization',
  name: SITE_CONFIG.legalName,
  alternateName: SITE_CONFIG.shortName,
  foundingDate: SITE_CONFIG.established,
  url: SITE_CONFIG.siteUrl,
  logo: `${SITE_CONFIG.siteUrl}/images/logo.webp`,
  description:
    'Entrance exam coaching (EAPCET, NEET, POLYCET, TSRJC), guided college exposure visits, and free admission counselling for students across Telangana and Andhra Pradesh.',
  address: {
    '@type': 'PostalAddress',
    streetAddress: `${SITE_CONFIG.campus.line1}, ${SITE_CONFIG.campus.line2}`,
    addressLocality: 'Gajwel',
    addressRegion: 'Telangana',
    postalCode: '502278',
    addressCountry: 'IN',
  },
  hasMap: SITE_CONFIG.mapsUrl,
  sameAs: [SITE_CONFIG.whatsappChannelUrl, SITE_CONFIG.instagramUrl],
  contactPoint: SITE_CONFIG.phones.map((p) => ({
    '@type': 'ContactPoint',
    telephone: p.display,
    contactType: 'admissions',
    areaServed: ['Telangana', 'Andhra Pradesh'],
    availableLanguage: ['English', 'Telugu'],
  })),
  areaServed: ['Telangana', 'Andhra Pradesh'],
  priceRange: '₹2,500 one-time registration fee',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${plusJakarta.variable} ${outfit.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans bg-[#f8fafd] text-ink antialiased min-h-screen flex flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-ink focus:text-white focus:px-4 focus:py-2 focus:rounded-lg focus:text-sm focus:font-semibold"
        >
          Skip to main content
        </a>
        <ServiceWorkerRegister />
        <LayoutWrapper>{children}</LayoutWrapper>
      </body>
    </html>
  );
}
