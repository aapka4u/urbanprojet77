import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { MobileStickyCTA } from '@/components/MobileStickyCTA';
import { GoogleAnalytics } from '@/components/GoogleAnalytics';
import { ConsentBanner } from '@/components/ConsentBanner';
import { generateLocalBusinessSchema } from '@/lib/seo';
import { SEO_DEFAULTS } from '@/lib/constants';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  preload: true,
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: SEO_DEFAULTS.defaultTitle,
  description: SEO_DEFAULTS.defaultDescription,
  keywords: [
    'bureau d\'étude VRD',
    'aménagement paysager',
    'Seine-et-Marne',
    '77',
    'Chamigny',
    'conception maisons individuelles',
    'maître d\'œuvre VRD',
    'paysagiste 77',
  ],
  authors: [{ name: SEO_DEFAULTS.siteName }],
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
  openGraph: {
    title: SEO_DEFAULTS.defaultTitle,
    description: SEO_DEFAULTS.defaultDescription,
    url: 'https://urbanprojet77.com',
    siteName: SEO_DEFAULTS.siteName,
    locale: SEO_DEFAULTS.locale,
    type: 'website',
    images: [
      {
        url: 'https://urbanprojet77.com/og-image.png',
        width: 1200,
        height: 630,
        alt: 'URBAN PROJET 77 - Bureau d\'étude VRD & Paysagiste',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SEO_DEFAULTS.defaultTitle,
    description: SEO_DEFAULTS.defaultDescription,
    images: ['https://urbanprojet77.com/og-image.png'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const localBusinessSchema = generateLocalBusinessSchema();

  return (
    <html lang="fr">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
      </head>
      <body className={`${inter.className} ${inter.variable}`}>
        <GoogleAnalytics />
        <ConsentBanner />
        <Header />
        <main className="pb-[calc(6rem+env(safe-area-inset-bottom))] md:pb-0">{children}</main>
        <Footer />
        <MobileStickyCTA />
      </body>
    </html>
  );
}

