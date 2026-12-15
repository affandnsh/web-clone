import type { Metadata, Viewport } from 'next';
import { Inter, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { SITE } from '@/data/site';
import { buildOrganizationJsonLd, buildWebsiteJsonLd } from '@/lib/seo';
import { SmoothScrollProvider } from '@/components/motion/SmoothScrollProvider';
import { ConsultationProvider } from '@/components/ui/ConsultationModal';
import { AmbientMeshBackground } from '@/components/ui/AmbientMeshBackground';
import { DynamicIsland } from '@/components/navigation/DynamicIsland';
import { SideNavigation } from '@/components/navigation/SideNavigation';
import { BottomNavigation } from '@/components/navigation/BottomNavigation';
import { GooeyActionButton } from '@/components/navigation/GooeyActionButton';
import { Footer } from '@/components/navigation/Footer';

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
    default: 'AXS Labs — The Digital Infrastructure & Growth Partner for Restaurants',
    template: '%s | AXS Labs',
  },
  description:
    'AXS Labs partners with restaurants to architect, implement and manage websites, direct ordering, CRM, WhatsApp automation, integrations and digital growth.',
  alternates: {
    canonical: SITE.domain,
  },
  keywords: [
    'AXS Labs',
    'restaurant digital infrastructure',
    'restaurant growth partner',
    'restaurant website architecture',
    'direct ordering infrastructure',
    'restaurant CRM and customer retention',
    'WhatsApp automation for restaurants',
    'restaurant POS integration',
    'AXS Lync',
    'AXS Studio',
    'AXSessories',
  ],
  openGraph: {
    title: 'AXS Labs — Beyond Digital. Built for Growth.',
    description:
      'The Digital Infrastructure & Growth Partner for Restaurants. We build, implement and manage the systems that help businesses operate smarter, connect better and grow.',
    url: SITE.domain,
    siteName: SITE.name,
    type: 'website',
    locale: 'en_IN',
    images: [
      {
        url: '/og-banner.png',
        width: 1200,
        height: 630,
        alt: 'AXS Labs — Digital Infrastructure & Growth Partner for Restaurants',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AXS Labs — Beyond Digital. Built for Growth.',
    description:
      'The Digital Infrastructure & Growth Partner for Restaurants.',
    images: ['/og-banner.png'],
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
      <body className="min-h-screen bg-ivory text-charcoal antialiased selection:bg-mauve/35 selection:text-charcoal">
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
          <ConsultationProvider>
            <AmbientMeshBackground />
            <SideNavigation />
            <DynamicIsland />
            <main className="relative overflow-x-clip">{children}</main>
            <Footer />
            <BottomNavigation />
            <GooeyActionButton />
          </ConsultationProvider>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
