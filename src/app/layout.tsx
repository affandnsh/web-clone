import type { Metadata, Viewport } from 'next';
import { Inter, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { SITE } from '@/data/site';
import { buildOrganizationJsonLd, buildWebsiteJsonLd } from '@/lib/seo';
import { SmoothScrollProvider } from '@/components/motion/SmoothScrollProvider';
import { Header } from '@/components/navigation/Header';
import { MobileBottomBar } from '@/components/navigation/MobileBottomBar';
import { GooeyContactFab } from '@/components/navigation/GooeyContactFab';
import { Footer } from '@/components/navigation/Footer';
import { CookieConsentBanner } from '@/components/ui/CookieConsentBanner';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.domain),
  title: {
    default: 'AXS Labs — The Digital Infrastructure Partner for Restaurants',
    template: '%s | AXS Labs',
  },
  description: SITE.supportingStatement,
  keywords: [
    'restaurant automation company',
    'restaurant website development',
    'restaurant digital ordering system',
    'restaurant WhatsApp automation',
    'restaurant CRM',
    'restaurant customer retention',
    'restaurant marketing services',
    'restaurant SEO services',
    'restaurant POS integration',
    'restaurant website development in Kolkata',
    'restaurant automation services in Kolkata',
    'restaurant digital marketing in Kolkata',
    'restaurant SEO services in Kolkata',
  ],
  openGraph: {
    title: SITE.positioning,
    description: SITE.supportingStatement,
    url: SITE.domain,
    siteName: SITE.name,
    type: 'website',
    locale: 'en_IN',
    images: [
      {
        url: '/og-banner.png',
        width: 1200,
        height: 630,
        alt: 'AXS Labs — Restaurant Digital Infrastructure',
      },
    ],
  },
};

export const viewport: Viewport = {
  themeColor: '#F7F3EF',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${plusJakarta.variable} ${inter.variable}`}>
      <body className="min-h-screen bg-canvas text-ink antialiased selection:bg-mauve/35 selection:text-ink">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(buildOrganizationJsonLd()),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(buildWebsiteJsonLd()),
          }}
        />
        <SmoothScrollProvider>
          <Header />
          <main className="relative overflow-x-clip pt-20">{children}</main>
          <Footer />
          <MobileBottomBar />
          <GooeyContactFab />
          <CookieConsentBanner />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
