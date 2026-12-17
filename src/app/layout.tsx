import type { Metadata, Viewport } from 'next';
import { Inter, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { SITE } from '@/data/site';
import { buildOrganizationJsonLd, buildWebsiteJsonLd } from '@/lib/seo';
import { SmoothScrollProvider } from '@/components/motion/SmoothScrollProvider';
import { ConsultationProvider } from '@/components/ui/ConsultationModal';
import { AmbientMeshBackground } from '@/components/ui/AmbientMeshBackground';
import { TopNavigation } from '@/components/navigation/TopNavigation';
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
    description: 'The Digital Infrastructure & Growth Partner for Restaurants.',
    images: ['/og-banner.png'],
  },
};

export const viewport: Viewport = {
  themeColor: '#FAF0E6',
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
      <body className="min-h-screen bg-ivory text-charcoal antialiased selection:bg-soft-mauve/25 selection:text-charcoal">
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
            {/* z-0: Fixed Ambient Mesh Backdrop */}
            <AmbientMeshBackground />

            {/* z-40+: Global Fixed Top Bar & Side Drawer */}
            <TopNavigation />

            {/* z-10 Foreground Curtain + z-5 Curtain Reveal Footer */}
            <div className="relative flex min-h-screen flex-col">
              <main
                className="relative z-10 flex-1 overflow-x-clip rounded-b-[28px] pt-14 shadow-[0_24px_64px_-16px_rgba(46,46,46,0.16)] sm:rounded-b-[40px] sm:pt-16"
                style={{
                  background:
                    'linear-gradient(160deg, #FAF0E6 0%, #F5EBE3 52%, #EEDFD8 100%)',
                }}
              >
                {/* Bounded opaque warm-ivory-to-blush ambient wash clipped strictly inside main */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-b-[28px] sm:rounded-b-[40px]"
                >
                  <div
                    className="ambient-field-1 absolute -left-[18%] -top-[420px] h-[900px] w-[90vw] rounded-full"
                    style={{
                      background:
                        'radial-gradient(circle at 42% 42%, rgba(255, 251, 248, 0.9) 0%, rgba(238, 223, 216, 0.45) 45%, rgba(250, 240, 230, 0) 75%)',
                    }}
                  />
                  <div
                    className="ambient-field-2 absolute -right-[16%] top-[12%] h-[820px] w-[82vw] rounded-full"
                    style={{
                      background:
                        'radial-gradient(circle at 55% 45%, rgba(229, 201, 205, 0.52) 0%, rgba(216, 149, 155, 0.16) 46%, rgba(250, 240, 230, 0) 76%)',
                    }}
                  />
                  <div
                    className="ambient-field-3 absolute -bottom-[260px] left-[8%] h-[780px] w-[84vw] rounded-full"
                    style={{
                      background:
                        'radial-gradient(circle at 50% 55%, rgba(229, 201, 205, 0.42) 0%, rgba(238, 223, 216, 0.34) 45%, rgba(250, 240, 230, 0) 75%)',
                    }}
                  />
                </div>
                {children}
              </main>
              <Footer />
            </div>

            {/* z-40: Bottom Ecosystem Capsule & Gooey Contact Orb */}
            <BottomNavigation />
            <GooeyActionButton />
          </ConsultationProvider>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
