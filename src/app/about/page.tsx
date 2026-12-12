import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight, Compass, ShieldCheck } from 'lucide-react';
import { SITE } from '@/data/site';
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';
import { StackedDeckCards } from '@/components/ui/StackedDeckCards';
import { SpiralGallery3D } from '@/components/ui/SpiralGallery3D';
import { FinalCtaBand } from '@/components/sections/FinalCtaBand';

export const metadata: Metadata = buildPageMetadata({
  title: 'About AXS Labs — Restaurant Digital Infrastructure Partner',
  description:
    'Learn about AXS Labs in Kolkata—our mission, vision, core philosophy, and connected ecosystem of AXS Lync, AXS Studio, and AXSessories.',
  path: '/about',
});

const APPROACH_DECK = [
  {
    number: '01',
    tag: 'Discovery First',
    title: 'Understand Before Implementing',
    body: 'We begin by mapping how your dining room, kitchen, and customer flow actually operate before recommending tools.',
  },
  {
    number: '02',
    tag: 'Tailored Scope',
    title: 'Build Around Business Requirements',
    body: 'Every restaurant has distinct cuisines, service styles, and margins—systems are configured to fit rather than forced.',
  },
  {
    number: '03',
    tag: 'Continuity',
    title: 'Integrate Wherever Practical',
    body: 'Existing POS, payment gateways, and working operational habits are integrated wherever supported instead of unnecessarily replaced.',
  },
  {
    number: '04',
    tag: 'Calm UX',
    title: 'Prioritise Usability',
    body: 'Digital infrastructure only works if floor staff can rely on it during dinner rush and guests can complete orders effortlessly.',
  },
  {
    number: '05',
    tag: 'Stewardship',
    title: 'Protect Customer Information',
    body: 'Consent-based data collection, clear client ownership boundaries, and structured safeguards sit at the core of our architecture.',
  },
  {
    number: '06',
    tag: 'Longevity',
    title: 'Focus on Long-Term Value',
    body: 'Every website, automation flow, and retention campaign is designed to serve a clear, measurable business purpose over time.',
  },
];

const SPIRAL_ITEMS = [
  {
    eyebrow: 'Parent Infrastructure',
    title: 'AXS Labs',
    description: 'Connected technology, automation, and hospitality growth hub based in Kolkata.',
    href: '/',
  },
  {
    eyebrow: 'Flagship #1 · Tech & Ops',
    title: 'AXS Lync',
    description: 'Websites, direct ordering, digital menus, WhatsApp AI, optional POS & integrations.',
    href: '/lync',
  },
  {
    eyebrow: 'Flagship #2 · Brand & CRM',
    title: 'AXS Studio',
    description: 'Brand identity, Meta & Google ads, restaurant CRM, segmentation & retention.',
    href: '/studio',
  },
  {
    eyebrow: 'Supporting Product Line',
    title: 'AXSessories',
    description: 'Artisan, Xeno & Sculpt QR/NFC standees connecting physical spaces online.',
    href: '/axsessories',
  },
];

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildBreadcrumbJsonLd([
              { name: 'Home', path: '/' },
              { name: 'About Us', path: '/about' },
            ])
          ),
        }}
      />

      {/* 1. HERO */}
      <section className="relative overflow-hidden pb-16 pt-10 sm:pb-24 sm:pt-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-10 top-6 h-80 w-80 rounded-full ambient-orb-mauve"
        />
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <p className="eyebrow">ABOUT AXS LABS</p>
          <h1 className="editorial-h1 mt-4">
            Building the Digital Infrastructure Behind Better Businesses.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            {SITE.supportingStatement}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/contact" className="btn-plum">
              <span>Book a Consultation</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
            </Link>
            <Link href="/lync" className="btn-glass">
              Explore AXS Lync
            </Link>
          </div>
        </div>
      </section>

      {/* 2. OUR STORY */}
      <section id="story" className="relative scroll-mt-24 bg-recessed/50 py-16 sm:py-24">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <p className="eyebrow">OUR STORY</p>
            <h2 className="editorial-h2 mt-3">
              Solving Fragmented Restaurant Technology With One Cohesive Foundation.
            </h2>
          </div>
          <div className="space-y-4 text-base leading-relaxed text-muted lg:col-span-7">
            <p>
              Restaurants rarely suffer from a lack of software options—they suffer from
              disconnected tools. A static website sits apart from direct ordering, WhatsApp
              messages go unanswered during peak hours, marketing campaigns run without CRM memory,
              and billing software stays isolated from customer retention.
            </p>
            <p>
              AXS Labs was built in Kolkata to bridge that divide. By combining engineering and
              workflow automation under <strong className="text-ink">AXS Lync</strong> with brand
              storytelling, performance marketing, and customer intelligence under{' '}
              <strong className="text-ink">AXS Studio</strong>, we give hospitality owners one
              connected partner focused on direct relationships and operational clarity.
            </p>
          </div>
        </div>
      </section>

      {/* 3. MISSION & VISION */}
      <section id="mission-vision" className="relative scroll-mt-24 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <article className="liquid-glass-plum rounded-glass-lg p-7 text-surface sm:p-9">
              <Compass className="h-5 w-5 text-mauve" strokeWidth={1.75} />
              <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-mauve">
                OUR MISSION
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold leading-snug">
                Empowering Independent Hospitality.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-surface/85 sm:text-base">
                {SITE.mission}
              </p>
            </article>

            <article className="liquid-glass-mauve rounded-glass-lg p-7 sm:p-9">
              <ShieldCheck className="h-5 w-5 text-plum" strokeWidth={1.75} />
              <p className="eyebrow mt-4">OUR VISION</p>
              <h2 className="mt-2 font-display text-2xl font-semibold leading-snug text-ink">
                One Trusted Intelligent Ecosystem.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">{SITE.vision}</p>
            </article>
          </div>

          {/* Core Philosophy List */}
          <div className="liquid-glass mt-8 rounded-glass-lg p-6 sm:p-8">
            <p className="eyebrow">SEVEN GUIDING PRINCIPLES</p>
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {SITE.philosophy.map((item, idx) => (
                <div
                  key={item}
                  className="rounded-2xl border border-hairline bg-surface/75 p-4 text-xs leading-relaxed text-ink/90"
                >
                  <span className="mb-1.5 block font-display text-[11px] font-semibold text-plum">
                    0{idx + 1}
                  </span>
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. OUR APPROACH (STACKED OVERLAPPING DECK CARDS) */}
      <section id="approach" className="relative scroll-mt-24 bg-recessed/50 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 max-w-2xl">
            <p className="eyebrow">OUR APPROACH</p>
            <h2 className="editorial-h2 mt-3">How We Architect Every Engagement.</h2>
          </div>
          <StackedDeckCards items={APPROACH_DECK} columns={3} />
        </div>
      </section>

      {/* 5. OUR ECOSYSTEM + DRAG-TO-SPIN 3D SPIRAL GALLERY */}
      <section id="ecosystem-gallery" className="relative scroll-mt-24 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <p className="eyebrow">OUR ECOSYSTEM</p>
            <h2 className="editorial-h2 mt-3">Explore Every Division in Motion.</h2>
          </div>
          <SpiralGallery3D items={SPIRAL_ITEMS} centerHeading="AXS LABS" />
        </div>
      </section>

      {/* 6. CTA */}
      <FinalCtaBand
        headline="Let's Build Something That Moves Your Business Forward."
        body="Connect with our Kolkata team to discuss technology, customer retention, or bespoke hospitality infrastructure."
        primaryLabel="Book a Consultation"
        primaryHref="/contact"
        secondaryLabel="Contact AXS Labs"
        secondaryHref="/contact"
      />
    </>
  );
}
