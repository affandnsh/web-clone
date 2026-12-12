import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight, ArrowUpRight, Check, Layers, Nfc, Sparkles, Cpu } from 'lucide-react';
import { HOME_DATA } from '@/data/pages';
import { HOME_FAQS } from '@/data/faqs';
import { HOME_LEGAL_FOLDERS } from '@/data/legal';
import { INSIGHT_ARTICLES } from '@/data/insights';
import { buildFaqJsonLd, buildPageMetadata } from '@/lib/seo';
import { JellyScrollContainer } from '@/components/motion/JellyScrollContainer';
import { HeroEcosystemPreview } from '@/components/visuals/HeroEcosystemPreview';
import { LyncDashboardPreview } from '@/components/visuals/LyncDashboardPreview';
import { PeakChartIndex } from '@/components/ui/PeakChartIndex';
import { FannedDeck } from '@/components/ui/FannedDeck';
import { WarpCarousel } from '@/components/ui/WarpCarousel';
import { StackedDeckCards } from '@/components/ui/StackedDeckCards';
import { FAQAccordion } from '@/components/ui/FAQAccordion';
import { LiquidGlassFolder } from '@/components/ui/LiquidGlassFolder';
import { FinalCtaBand } from '@/components/sections/FinalCtaBand';

export const metadata: Metadata = buildPageMetadata({
  title: 'AXS Labs — The Digital Infrastructure Partner for Restaurants',
  description:
    'AXS Labs connects restaurant websites, direct ordering, WhatsApp AI automation, CRM retention, and hospitality marketing for restaurants in Kolkata and across India.',
  path: '/',
});

const STUDIO_FANNED_CARDS = [
  {
    tag: 'Identity & Voice',
    title: 'Hospitality Brand Systems',
    subtitle: 'Visual identity, menu architecture, and cohesive culinary storytelling.',
    metric: 'AXS Studio · Creative',
    href: '/studio#branding',
  },
  {
    tag: 'Local Discovery',
    title: 'Meta & Google Performance',
    subtitle: 'Radius-targeted campaigns turning local dining intent into direct bookings.',
    metric: 'AXS Studio · Ads',
    href: '/studio#performance-marketing',
  },
  {
    tag: 'Customer Memory',
    title: 'Segmented Restaurant CRM',
    subtitle: 'Organise New, Frequent, High-Value, and Inactive guests into clear cohorts.',
    metric: 'AXS Studio · Core',
    href: '/studio#restaurant-crm',
  },
  {
    tag: 'Win-Back Flows',
    title: '30 / 60 / 90-Day Journeys',
    subtitle: 'Configurable inactivity prompts, birthdays, and non-monetary rewards wallets.',
    metric: 'AXS Studio · Retention',
    href: '/studio#customer-retention',
  },
  {
    tag: 'Measurement',
    title: 'Attribution & Repeat Trends',
    subtitle: 'Honest analytics tracking repeat frequency, AOV, and campaign engagement.',
    metric: 'AXS Studio · Analytics',
    href: '/studio#marketing-analytics',
  },
];

export default function HomePage() {
  const featuredInsights = INSIGHT_ARTICLES.slice(0, 4);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(buildFaqJsonLd(HOME_FAQS)),
        }}
      />

      {/* 1. HERO SECTION */}
      <section id="hero" className="relative overflow-hidden pb-16 pt-10 sm:pb-24 sm:pt-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-8 h-96 w-96 rounded-full ambient-orb-mauve"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-24 h-[420px] w-[420px] rounded-full ambient-orb-beige"
        />

        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <p className="eyebrow">{HOME_DATA.hero.eyebrow}</p>
            <h1 className="editorial-h1 mt-4">{HOME_DATA.hero.headline}</h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              {HOME_DATA.hero.supportingText}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href={HOME_DATA.hero.primaryCta.href} className="btn-plum">
                <span>{HOME_DATA.hero.primaryCta.label}</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
              </Link>
              <Link href={HOME_DATA.hero.secondaryCta.href} className="btn-glass">
                {HOME_DATA.hero.secondaryCta.label}
              </Link>
            </div>
            <p className="mt-6 text-xs text-muted">
              Serving independent restaurants, cafés, fine dining &amp; multi-outlet brands in
              Kolkata and across India.
            </p>
          </div>

          <div className="lg:col-span-6">
            <HeroEcosystemPreview />
          </div>
        </div>
      </section>

      {/* 2. LIVE IMPACT INDEX (PEAK CHART SECTION) */}
      <PeakChartIndex />

      {/* 3. THE FOUR PILLARS OF DIGITAL AUTONOMY */}
      <section id="four-pillars" className="relative bg-recessed/55 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 max-w-2xl">
            <p className="eyebrow">STRATEGIC ARCHITECTURE</p>
            <h2 className="editorial-h2 mt-3">The Four Pillars of Digital Autonomy.</h2>
            <p className="mt-3 text-base leading-relaxed text-muted">
              Every capability inside AXS Labs works together so restaurants can capture demand
              directly, automate communication, and retain guests systematically.
            </p>
          </div>

          <JellyScrollContainer>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {HOME_DATA.pillars.map((pillar) => (
                <article
                  key={pillar.number}
                  className="liquid-glass rounded-glass-lg p-6 transition-transform duration-300 hover:-translate-y-1 sm:p-8"
                >
                  <div className="flex items-center justify-between border-b border-hairline pb-4">
                    <span className="rounded-full bg-plum px-3 py-1 text-xs font-semibold tracking-[0.14em] text-surface">
                      PILLAR {pillar.number}
                    </span>
                    <Layers className="h-4 w-4 text-plum/70" strokeWidth={1.75} />
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-semibold text-ink">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{pillar.description}</p>
                  <ul className="mt-5 space-y-2 border-t border-hairline/75 pt-4">
                    {pillar.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-ink/85">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-plum" strokeWidth={1.8} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </JellyScrollContainer>
        </div>
      </section>

      {/* 4. OUR ECOSYSTEM (MINIMAL INTERACTIVE DIAGRAM) */}
      <section id="ecosystem" className="relative py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow justify-center">UNIFIED BRAND ARCHITECTURE</p>
            <h2 className="editorial-h2 mt-3">One Connected Ecosystem. Three Focused Offerings.</h2>
            <p className="mt-3 text-base leading-relaxed text-muted">
              AXS Labs unites operational technology and customer growth into distinct, cleanly
              scoped divisions—plus a supporting physical touchpoint product line.
            </p>
          </div>

          <div className="relative mt-12 flex flex-col items-center">
            {/* Parent Hub */}
            <div className="liquid-glass-plum relative z-10 w-full max-w-md rounded-glass-lg p-6 text-center text-surface">
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-mauve">
                Parent Infrastructure Hub
              </span>
              <h3 className="mt-1.5 font-display text-2xl font-semibold">AXS Labs</h3>
              <p className="mt-2 text-xs leading-relaxed text-surface/80">
                Central digital infrastructure, technology integration, business automation, and
                customer growth ecosystem.
              </p>
            </div>

            {/* Subtle SVG Connector Lines */}
            <svg
              aria-hidden="true"
              viewBox="0 0 640 72"
              className="hidden h-16 w-full max-w-2xl md:block"
            >
              <path
                d="M320 0 V28 M320 28 C 200 28, 150 36, 150 72 M320 28 C 440 28, 490 36, 490 72"
                fill="none"
                stroke="#B9A5B5"
                strokeWidth="1.75"
                strokeDasharray="4 4"
              />
              <circle cx="320" cy="28" r="4" fill="#382A32" />
            </svg>
            <div aria-hidden="true" className="my-3 h-8 w-px border-l border-dashed border-mauve md:hidden" />

            {/* Flagship Duo */}
            <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-2">
              <Link
                href="/lync"
                className="liquid-glass-mauve group flex flex-col justify-between rounded-glass-lg p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-glass-hover"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-plum px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-surface">
                      <Cpu className="h-3.5 w-3.5" strokeWidth={1.75} />
                      Flagship #1 · Tech &amp; Ops
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-plum transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-semibold text-ink">AXS Lync</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    Operations, technology, custom websites, direct ordering, digital menus,
                    WhatsApp AI, optional POS/KOT, SEO, and third-party workflow integrations.
                  </p>
                </div>
                <span className="mt-6 inline-flex items-center gap-1 text-xs font-semibold text-plum">
                  Explore AXS Lync <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>

              <Link
                href="/studio"
                className="liquid-glass-mauve group flex flex-col justify-between rounded-glass-lg p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-glass-hover"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-plum px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-surface">
                      <Sparkles className="h-3.5 w-3.5" strokeWidth={1.75} />
                      Flagship #2 · Brand &amp; Growth
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-plum transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-semibold text-ink">AXS Studio</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    Brand identity, multimedia, Meta &amp; Google ads, restaurant CRM, customer
                    segmentation, churn-risk identification, win-back journeys, and loyalty.
                  </p>
                </div>
                <span className="mt-6 inline-flex items-center gap-1 text-xs font-semibold text-plum">
                  Explore AXS Studio <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            </div>

            {/* Clearly Separated Supporting Product Capsule */}
            <div className="mt-8 w-full max-w-2xl">
              <Link
                href="/axsessories"
                className="liquid-glass group flex flex-col items-start justify-between gap-4 rounded-glass px-6 py-5 transition-all hover:-translate-y-0.5 sm:flex-row sm:items-center"
              >
                <div className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-recessed text-plum">
                    <Nfc className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  <div>
                    <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                      Supporting Product Line · Physical Touchpoints
                    </span>
                    <h3 className="font-display text-base font-semibold text-ink">
                      AXSessories — Artisan, Xeno &amp; Sculpt Standees
                    </h3>
                    <p className="mt-0.5 text-xs text-muted">
                      QR/NFC counter and tabletop products for salons, gyms, boutiques, retail, and
                      restaurants where appropriate.
                    </p>
                  </div>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-hairline bg-surface px-3.5 py-1.5 text-xs font-semibold text-plum group-hover:bg-plum group-hover:text-surface">
                  Explore Products <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. FEATURED OFFERING — AXS LYNC */}
      <section className="relative bg-recessed/45 py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <p className="eyebrow">{HOME_DATA.lyncFeature.eyebrow}</p>
            <h2 className="editorial-h2 mt-3">{HOME_DATA.lyncFeature.headline}</h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              {HOME_DATA.lyncFeature.description}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {HOME_DATA.lyncFeature.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/75 bg-surface/80 px-3 py-1 text-xs font-medium text-ink/85"
                >
                  {tag}
                </span>
              ))}
            </div>
            <div className="mt-8">
              <Link href={HOME_DATA.lyncFeature.cta.href} className="btn-plum">
                <span>{HOME_DATA.lyncFeature.cta.label}</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <LyncDashboardPreview />
          </div>
        </div>
      </section>

      {/* 6. FEATURED OFFERING — AXS STUDIO */}
      <section className="relative py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="eyebrow justify-center">{HOME_DATA.studioFeature.eyebrow}</p>
            <h2 className="editorial-h2 mt-3">{HOME_DATA.studioFeature.headline}</h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              {HOME_DATA.studioFeature.description}
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-2">
              {HOME_DATA.studioFeature.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-hairline bg-surface/80 px-3 py-1 text-xs font-medium text-ink/85"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-10">
            <FannedDeck cards={STUDIO_FANNED_CARDS} />
          </div>

          <div className="mt-8 text-center">
            <Link href={HOME_DATA.studioFeature.cta.href} className="btn-plum">
              <span>{HOME_DATA.studioFeature.cta.label}</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
            </Link>
          </div>
        </div>
      </section>

      {/* 7. LOWTIDE-STYLE VISUAL STRIP / SHOWCASE */}
      <WarpCarousel items={HOME_DATA.warpCards} monumentalText="AXS LABS" />

      {/* 8. HOW WE WORK (4-STEP TIMELINE) */}
      <section id="how-we-work" className="relative bg-recessed/50 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 max-w-2xl">
            <p className="eyebrow">IMPLEMENTATION CADENCE</p>
            <h2 className="editorial-h2 mt-3">From Understanding to Implementation.</h2>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {HOME_DATA.processSteps.map((step) => (
              <div key={step.step} className="liquid-glass rounded-glass p-6">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-plum font-display text-xs font-semibold text-surface">
                  {step.step}
                </span>
                <h3 className="mt-5 font-display text-xl font-semibold text-ink">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. WHY AXS LABS (STACKED OVERLAPPING DECK CARDS) */}
      <section id="why-axs-labs" className="relative py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 max-w-2xl">
            <p className="eyebrow">OUR DIFFERENTIATORS</p>
            <h2 className="editorial-h2 mt-3">
              More Than a Service Provider. A Long-Term Technology Partner.
            </h2>
          </div>
          <StackedDeckCards items={HOME_DATA.whyAxsLabs} columns={3} />
        </div>
      </section>

      {/* 10. INSIGHTS PREVIEW */}
      <section className="relative bg-recessed/45 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow">EDITORIAL INSIGHTS</p>
              <h2 className="editorial-h2 mt-3">
                Ideas for the Next Generation of Restaurants.
              </h2>
            </div>
            <Link href="/insights" className="btn-glass shrink-0">
              <span>Explore All Insights</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {featuredInsights.map((article) => (
              <Link
                key={article.slug}
                href={`/insights/${article.slug}`}
                className="liquid-glass group flex flex-col justify-between rounded-glass p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-glass-hover"
              >
                <div>
                  <span className="inline-block rounded-full bg-plum/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-plum">
                    {article.category}
                  </span>
                  <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink group-hover:text-plum">
                    {article.title}
                  </h3>
                  <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-muted">
                    {article.excerpt}
                  </p>
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-hairline pt-3 text-[11px] font-medium text-muted">
                  <span>{article.readTime}</span>
                  <span className="inline-flex items-center gap-1 text-plum">
                    Read <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 11. HOMEPAGE FAQ SECTION */}
      <FAQAccordion
        id="faq"
        items={HOME_FAQS}
        heading="Questions Restaurant Owners Ask Us."
        description="Honest answers about how AXS Labs implements websites, direct ordering, CRM retention, and POS integrations."
      />

      {/* 12. LEGAL & TRUST LIQUID GLASS FOLDERS (2 FOLDERS) + FINAL CTA */}
      <section className="relative py-12 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow">TRANSPARENCY &amp; GOVERNANCE</p>
              <h2 className="editorial-h2 mt-2 text-2xl sm:text-3xl">
                Clear Commercial &amp; Data Terms Upfront.
              </h2>
            </div>
            <Link
              href="/terms-and-conditions"
              className="text-xs font-semibold text-plum underline decoration-mauve underline-offset-4 hover:opacity-80"
            >
              View All 4 Legal Folders →
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {HOME_LEGAL_FOLDERS.map((folder, idx) => (
              <LiquidGlassFolder key={folder.id} folder={folder} index={idx} />
            ))}
          </div>
        </div>
      </section>

      <FinalCtaBand
        headline={HOME_DATA.finalCta.headline}
        body={HOME_DATA.finalCta.body}
        primaryLabel="Book a Consultation"
        primaryHref="/contact"
        secondaryLabel="Contact AXS Labs"
        secondaryHref="/contact"
      />
    </>
  );
}
