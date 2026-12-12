import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight, Check, Layers, Plug } from 'lucide-react';
import { LYNC_DATA } from '@/data/pages';
import { LYNC_FAQS } from '@/data/faqs';
import { SITE } from '@/data/site';
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildPageMetadata,
  buildServiceJsonLd,
} from '@/lib/seo';
import { LyncDashboardPreview } from '@/components/visuals/LyncDashboardPreview';
import { CurvedGallery3D } from '@/components/ui/CurvedGallery3D';
import { WarpCarousel } from '@/components/ui/WarpCarousel';
import { FAQAccordion } from '@/components/ui/FAQAccordion';
import { FinalCtaBand } from '@/components/sections/FinalCtaBand';

export const metadata: Metadata = buildPageMetadata({
  title: 'AXS Lync — Restaurant Technology, Direct Ordering & WhatsApp AI',
  description:
    'Custom restaurant websites, direct ordering systems, digital menus, WhatsApp AI assistants, optional POS & KOT, and existing POS integrations in Kolkata and India.',
  path: '/lync',
});

const DASHBOARD_SLIDES = LYNC_DATA.dashboardModules.map((mod, idx) => ({
  id: mod.name,
  eyebrow: `Module 0${idx + 1}`,
  title: mod.name,
  badge: mod.metric,
  description: mod.note,
  lines: [
    'Configured based on selected outlet architecture',
    'Consistent access controls for owners & managers',
  ],
}));

const LYNC_WARP_ITEMS = LYNC_DATA.services.slice(0, 6).map((svc) => ({
  tag: `AXS Lync · Module ${svc.code}`,
  title: svc.title,
  detail: svc.summary,
}));

export default function LyncPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildServiceJsonLd({
              name: 'AXS Lync — Restaurant Technology & Automation',
              description:
                'Websites, direct ordering infrastructure, digital menus, WhatsApp AI assistants, optional POS/KOT, and local SEO.',
              path: '/lync',
            })
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(buildFaqJsonLd(LYNC_FAQS)),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildBreadcrumbJsonLd([
              { name: 'Home', path: '/' },
              { name: 'AXS Lync', path: '/lync' },
            ])
          ),
        }}
      />

      {/* 1. HERO */}
      <section id="overview" className="relative overflow-hidden pb-16 pt-10 sm:pb-24 sm:pt-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 top-6 h-96 w-96 rounded-full ambient-orb-mauve"
        />
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <p className="eyebrow">TECHNOLOGY &amp; AUTOMATION</p>
            <h1 className="editorial-h1 mt-4">
              Your Restaurant. Connected by Intelligent Technology.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              AXS Lync is the engineering layer behind modern restaurants—bringing together custom
              websites, direct ordering, interactive menus, WhatsApp AI assistants, and supported POS
              integrations.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="/contact" className="btn-plum">
                <span>Discuss Your Requirements</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
              </Link>
              <Link href="#services" className="btn-glass">
                Explore Our Capabilities
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <LyncDashboardPreview />
          </div>
        </div>
      </section>

      {/* 2. WHAT IS AXS LYNC */}
      <section className="relative bg-recessed/50 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="eyebrow">WHAT IS AXS LYNC</p>
            <h2 className="editorial-h2 mt-3">
              Connecting Digital Guest Journeys With Floor Operations.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted">
              Instead of forcing restaurants to abandon working floor tools, AXS Lync connects
              six essential technology layers—working alongside existing POS or billing systems
              wherever supported.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {LYNC_DATA.pillars.map((item) => (
              <div key={item.title} className="liquid-glass rounded-glass p-6">
                <Layers className="h-5 w-5 text-plum" strokeWidth={1.75} />
                <h3 className="mt-4 font-display text-lg font-semibold text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. OUR TECHNOLOGY SERVICES (8 MODULES WITH SECTION ANCHORS) */}
      <section id="services" className="relative py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 max-w-2xl">
            <p className="eyebrow">TECHNOLOGY MODULES</p>
            <h2 className="editorial-h2 mt-3">Eight Live Capabilities. Modular by Design.</h2>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {LYNC_DATA.services.map((service) => (
              <article
                key={service.id}
                id={service.id}
                className="liquid-glass-mauve scroll-mt-24 rounded-glass-lg p-6 sm:p-8"
              >
                <div className="flex items-center justify-between border-b border-white/60 pb-4">
                  <span className="rounded-full bg-plum px-3 py-1 text-xs font-semibold tracking-[0.12em] text-surface">
                    MODULE {service.code}
                  </span>
                  <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-plum">
                    Live Capability
                  </span>
                </div>
                <h3 className="mt-5 font-display text-2xl font-semibold text-ink">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{service.summary}</p>
                <ul className="mt-5 space-y-2.5 border-t border-white/50 pt-4">
                  {service.capabilities.map((cap) => (
                    <li key={cap} className="flex items-start gap-2.5 text-sm text-ink/85">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-plum" strokeWidth={1.8} />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CENTRAL DASHBOARD (CURVED LIQUID GLASS GALLERY) */}
      <section id="central-dashboard" className="relative bg-recessed/50 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow justify-center">CENTRALISED OPERATIONS</p>
            <h2 className="editorial-h2 mt-3">One Connected View of Your Restaurant.</h2>
            <p className="mt-3 text-base leading-relaxed text-muted">
              Available dashboard modules depend on your selected configuration—keeping ownership
              clean and clutter-free across orders, menus, bookings, and system logs.
            </p>
          </div>

          <div className="mt-10">
            <CurvedGallery3D slides={DASHBOARD_SLIDES} />
          </div>
        </div>
      </section>

      {/* LYNC WARP SHOWCASE */}
      <WarpCarousel items={LYNC_WARP_ITEMS} monumentalText="AXS LYNC" />

      {/* 5. HOW AXS LYNC WORKS (6-STEP TIMELINE) */}
      <section className="relative bg-recessed/45 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 max-w-2xl">
            <p className="eyebrow">DELIVERY WORKFLOW</p>
            <h2 className="editorial-h2 mt-3">How AXS Lync Works.</h2>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {LYNC_DATA.processSteps.map((step) => (
              <div key={step.step} className="liquid-glass rounded-glass p-6">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-plum text-xs font-semibold text-surface">
                  {step.step}
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold text-ink">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{step.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. BUILT TO WORK WITH YOUR EXISTING SYSTEMS */}
      <section id="integrations" className="relative py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="eyebrow">SYSTEM INTEGRATIONS</p>
            <h2 className="editorial-h2 mt-3">
              Enhance Your Existing Infrastructure. Don&apos;t Replace What Already Works.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted">
              Wherever your existing software exposes supported APIs and permissions, we design
              integration scope transparently during requirement discovery.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {LYNC_DATA.integrations.map((intItem) => (
              <div key={intItem.name} className="liquid-glass rounded-glass p-6">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-plum">
                    {intItem.category}
                  </span>
                  <Plug className="h-4 w-4 text-muted" strokeWidth={1.75} />
                </div>
                <h3 className="mt-3 font-display text-xl font-semibold text-ink">{intItem.name}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted">{intItem.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. WHO IS IT FOR? */}
      <section className="relative bg-recessed/50 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="eyebrow">BUILT FOR HOSPITALITY</p>
          <h2 className="editorial-h2 mt-3">Who Is AXS Lync For?</h2>
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SITE.targetAudience.slice(0, 6).map((segment) => (
              <div
                key={segment}
                className="liquid-glass flex items-center gap-3 rounded-2xl px-5 py-4"
              >
                <span className="h-2 w-2 shrink-0 rounded-full bg-plum" />
                <span className="font-display text-sm font-semibold text-ink">{segment}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. AXS LYNC FAQ */}
      <FAQAccordion
        id="faq"
        items={LYNC_FAQS}
        heading="AXS Lync Technology Questions."
        description="Clarity on direct ordering, optional POS capabilities, integrations, and data ownership."
      />

      {/* 9. FINAL CTA */}
      <FinalCtaBand
        headline="Let's Build the Right Technology for Your Restaurant."
        body="Share your outlet setup and existing systems—our team will map a clean, practical implementation plan."
        primaryLabel="Book a Technology Consultation"
        primaryHref="/contact"
        secondaryLabel="Contact AXS Lync"
        secondaryHref="/contact"
      />
    </>
  );
}
