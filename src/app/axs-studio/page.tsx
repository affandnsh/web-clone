import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight, BarChart3, Check, HeartHandshake, Megaphone, Sparkles } from 'lucide-react';
import { STUDIO_DATA } from '@/data/pages';
import { STUDIO_FAQS } from '@/data/faqs';
import { SITE } from '@/data/site';
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildPageMetadata,
  buildServiceJsonLd,
} from '@/lib/seo';
import { StudioCrmPreview } from '@/components/visuals/StudioCrmPreview';
import { StudioMarketingTabs } from '@/components/sections/StudioMarketingTabs';
import { FannedDeck } from '@/components/ui/FannedDeck';
import { FAQAccordion } from '@/components/ui/FAQAccordion';
import { FinalCtaBand } from '@/components/sections/FinalCtaBand';

export const metadata: Metadata = buildPageMetadata({
  title: 'AXS Studio — Restaurant Branding, Reels, Local SEO & CRM Retention',
  description:
    'Culinary storytelling, short-form Reels & video production, AI-assisted UGC, local SEO, Google Business Profile, social growth, and CRM retention.',
  path: '/axs-studio',
});

const BRANDING_DECK_CARDS = [
  {
    tag: 'Identity',
    title: 'Brand Identity & Tone',
    subtitle: 'Cohesive typography, palettes, and dining-room storytelling.',
    metric: 'Branding Foundation',
  },
  {
    tag: 'Print & Table',
    title: 'Menu & Collateral Design',
    subtitle: 'Editorial dine-in menus, tent cards, and takeaway inserts.',
    metric: 'Physical Touch',
  },
  {
    tag: 'Reels & UGC',
    title: 'Short-Form Video & AI UGC',
    subtitle: 'High-retention Reels, chef spotlights, and atmospheric culinary narratives.',
    metric: 'Visual Craft',
  },
  {
    tag: 'Local SEO',
    title: 'Google Business & Search',
    subtitle: 'Maps prominence, crawlable menus, and neighbourhood discovery.',
    metric: 'Local Intent',
  },
  {
    tag: 'Digital',
    title: 'Social Creative Systems',
    subtitle: 'Consistent Instagram and Facebook presence tied to direct ordering.',
    metric: 'Always-On Brand',
  },
];

export default function AxsStudioPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildServiceJsonLd({
              name: 'AXS Studio — Restaurant Marketing & Customer Intelligence',
              description:
                'Culinary storytelling, short-form Reels, AI-assisted UGC, local SEO, Google Business Profile, social growth, and CRM retention.',
              path: '/axs-studio',
            })
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(buildFaqJsonLd(STUDIO_FAQS)),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildBreadcrumbJsonLd([
              { name: 'Home', path: '/' },
              { name: 'AXS Studio', path: '/axs-studio' },
            ])
          ),
        }}
      />

      {/* 1. HERO */}
      <section id="overview" className="relative overflow-hidden pb-16 pt-10 sm:pb-24 sm:pt-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-16 top-10 h-96 w-96 rounded-full ambient-orb-mauve"
        />
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/80 bg-surface/75 px-3.5 py-1.5 backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-deep-mauve" strokeWidth={1.85} />
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-deep-mauve">
                AXS STUDIO · CREATIVE &amp; GROWTH
              </span>
            </div>
            <h1 className="editorial-h1 mt-5">
              Build Your Brand. Understand Your Guests. Grow Beyond the First Visit.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              AXS Studio unites culinary storytelling, short-form Reels &amp; video production,
              AI-assisted UGC, local SEO, Google Business Profile management, and CRM retention—all
              connected to your direct restaurant infrastructure.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href={SITE.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary w-full sm:w-auto"
              >
                <span>Discuss Growth Strategy</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
              </a>
              <Link href="#branding" className="btn-secondary w-full sm:w-auto">
                Explore Studio Services
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <StudioCrmPreview />
          </div>
        </div>
      </section>

      {/* 2. THREE PILLARS */}
      <section className="relative bg-beige/40 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="eyebrow">THREE CONNECTED PILLARS</p>
            <h2 className="editorial-h2 mt-3">Creative Craft Meets Measurable Retention.</h2>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {STUDIO_DATA.pillars.map((pillar) => (
              <div key={pillar.title} className="liquid-glass rounded-glass p-6 sm:p-7">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blush/45 text-deep-mauve">
                  <Sparkles className="h-4 w-4" strokeWidth={1.8} />
                </span>
                <h3 className="mt-4 font-display text-xl font-semibold text-charcoal">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{pillar.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. BRANDING & CREATIVE */}
      <section id="branding" className="relative scroll-mt-24 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow justify-center">CULINARY STORYTELLING &amp; REELS</p>
            <h2 className="editorial-h2 mt-3">Hospitality Storytelling With Visual Poise.</h2>
            <p className="mt-3 text-base leading-relaxed text-muted">
              From identity systems and printed menus to short-form Reels and AI-assisted UGC
              workflows, every creative asset aligns with your dining atmosphere.
            </p>
          </div>

          <div className="mt-10">
            <FannedDeck cards={BRANDING_DECK_CARDS} />
          </div>

          <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {STUDIO_DATA.brandingDeliverables.map((item) => (
              <div
                key={item}
                className="liquid-glass flex items-start gap-2.5 rounded-2xl px-4 py-3.5 text-sm text-charcoal/90"
              >
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-deep-mauve" strokeWidth={1.85} />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. DIGITAL MARKETING & PERFORMANCE */}
      <section
        id="performance-marketing"
        className="relative scroll-mt-24 bg-beige/40 py-16 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="eyebrow">LOCAL SEO, GOOGLE BUSINESS &amp; SOCIAL GROWTH</p>
            <h2 className="editorial-h2 mt-3">
              Reach High-Intent Local Diners Across Online &amp; Offline Channels.
            </h2>
          </div>

          <StudioMarketingTabs />
        </div>
      </section>

      {/* 5. CUSTOMER INTELLIGENCE & CRM */}
      <section id="restaurant-crm" className="relative scroll-mt-24 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="eyebrow">CUSTOMER INTELLIGENCE &amp; CRM</p>
              <h2 className="editorial-h2 mt-3">Every Customer Has a Story. Understand It.</h2>
              <p className="mt-4 text-base leading-relaxed text-muted">
                Instead of letting guest data scatter across spreadsheets, AXS Studio organises
                consent-based diner profiles, spend patterns, and churn-risk indicators into one
                calm intelligence view.
              </p>

              <div className="mt-6 space-y-3">
                {[
                  {
                    title: 'Customer Database',
                    desc: 'Unified consent-based records linked across direct orders, bookings, and campaigns.',
                  },
                  {
                    title: 'Customer Segmentation',
                    desc: 'Actionable cohorts spanning New, Returning, Frequent, High-Value, Inactive, Declining, and Campaign groups.',
                  },
                  {
                    title: 'Customer Analytics',
                    desc: 'Average Order Value (AOV), visit frequency, recency, repeat cadence, and CLV estimates where data permits.',
                  },
                  {
                    title: 'Churn-Risk Identification',
                    desc: 'Flags guests drifting past usual dining intervals based on recorded behaviour—guiding proactive care without claiming guaranteed prediction accuracy.',
                  },
                ].map((mod) => (
                  <div key={mod.title} className="liquid-glass rounded-2xl p-4">
                    <h3 className="font-display text-base font-semibold text-charcoal">
                      {mod.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-muted">{mod.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <StudioCrmPreview />
              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {STUDIO_DATA.crmSegments.slice(0, 4).map((seg) => (
                  <div key={seg.name} className="liquid-glass-mauve rounded-2xl p-4">
                    <p className="font-display text-sm font-semibold text-charcoal">{seg.name}</p>
                    <p className="mt-1 text-xs text-muted">{seg.criteria}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. RETENTION */}
      <section
        id="customer-retention"
        className="relative scroll-mt-24 bg-beige/40 py-16 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="eyebrow">RETENTION &amp; WIN-BACK AUTOMATION</p>
            <h2 className="editorial-h2 mt-3">
              Don&apos;t Let Your Customers Become Forgotten Customers.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted">
              Automated lifecycle workflows keep your brand present at thoughtful moments without
              manual daily follow-up.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {STUDIO_DATA.retentionModules.map((mod) => (
              <article key={mod.title} className="liquid-glass rounded-glass p-6">
                <HeartHandshake className="h-5 w-5 text-deep-mauve" strokeWidth={1.8} />
                <h3 className="mt-4 font-display text-lg font-semibold text-charcoal">
                  {mod.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{mod.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. PROMOTIONAL & ANALYTICS */}
      <section id="promotional-campaigns" className="relative scroll-mt-24 py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="liquid-glass-mauve rounded-glass-lg p-7 sm:p-9">
            <Megaphone className="h-5 w-5 text-deep-mauve" strokeWidth={1.8} />
            <p className="eyebrow mt-4">PROMOTIONAL CAMPAIGNS</p>
            <h2 className="mt-2 font-display text-2xl font-semibold text-charcoal sm:text-3xl">
              The Right Offer. The Right Customer. The Right Time.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Structured bulk broadcasts, WhatsApp campaigns, festive menus, seasonal dining
              promotions, and targeted coupon releases calibrated to opted-in cohorts.
            </p>
            <p className="mt-4 rounded-2xl border border-white/75 bg-surface/80 p-3.5 text-xs leading-relaxed text-muted">
              Note: Messaging volumes, platform templates, consent standards, and third-party
              provider fees depend on your selected configuration and WhatsApp / Meta policies.
            </p>
          </div>

          <div
            id="marketing-analytics"
            className="liquid-glass-dark scroll-mt-24 rounded-glass-lg p-7 text-ivory sm:p-9"
          >
            <BarChart3 className="h-5 w-5 text-blush" strokeWidth={1.8} />
            <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-blush">
              MARKETING ANALYTICS
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold sm:text-3xl">
              Clear Reporting Without Vanity Noise.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ivory/85">
              Track campaign engagement, repeat-visit trends, measurable conversions, cohort shifts,
              paid ad efficiency, and direct website traffic inside structured reviews.
            </p>
            <p className="mt-4 rounded-2xl border border-white/20 bg-ivory/10 p-3.5 text-xs leading-relaxed text-ivory/80">
              Attribution note: Because diners move across walk-ins, word-of-mouth, and online
              channels, not every hospitality outcome is directly attributable to a single campaign.
            </p>
          </div>
        </div>
      </section>

      {/* 8. AXS STUDIO FAQ */}
      <FAQAccordion
        id="faq"
        items={STUDIO_FAQS}
        heading="AXS Studio Marketing & CRM Questions."
        description="Straightforward clarity on creatives, third-party ad budgets, CRM segmentation, and retention workflows."
      />

      {/* 9. FINAL CTA */}
      <FinalCtaBand
        headline="Let's Build a Stronger Brand and Better Customer Relationships."
        body="Speak with our team about connecting hospitality branding, local SEO, Reels production, and structured guest retention."
        primaryLabel="Discuss Your Marketing Strategy"
        primaryHref="/contact"
        secondaryLabel="Explore Services"
        secondaryHref="/services"
      />
    </>
  );
}
