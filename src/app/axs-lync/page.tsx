import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight, Bot, Check, Layers, Plug } from 'lucide-react';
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
    'Custom restaurant websites, 0% commission direct ordering, WhatsApp Cloud API AI assistants, table reservations, guest CRM, and POS/KOT integration.',
  path: '/axs-lync',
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

export default function AxsLyncPage() {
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
              path: '/axs-lync',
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
              { name: 'AXS Lync', path: '/axs-lync' },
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
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/80 bg-surface/75 px-3.5 py-1.5 backdrop-blur-md">
              <Bot className="h-3.5 w-3.5 text-deep-mauve" strokeWidth={1.85} />
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-deep-mauve">
                AXS LYNC · TECH &amp; AUTOMATION
              </span>
            </div>
            <h1 className="editorial-h1 mt-5">
              Your Restaurant. Connected by Intelligent Technology.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              AXS Lync is the engineering layer behind modern restaurants—bringing together custom
              websites, 0% commission direct ordering, WhatsApp Cloud API AI assistants, table
              reservations, guest CRM, and supported POS/KOT integrations.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href={SITE.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary w-full sm:w-auto"
              >
                <span>Book a Technology Demo</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
              </a>
              <Link href="#services" className="btn-secondary w-full sm:w-auto">
                Explore Capabilities
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <LyncDashboardPreview />
          </div>
        </div>
      </section>

      {/* 2. WHAT IS AXS LYNC */}
      <section className="relative bg-beige/40 py-16 sm:py-24">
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
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blush/45 text-deep-mauve">
                  <Layers className="h-4 w-4" strokeWidth={1.8} />
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold text-charcoal">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. TECHNOLOGY MODULES */}
      <section id="services" className="relative py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 max-w-2xl">
            <p className="eyebrow">TECHNOLOGY MODULES</p>
            <h2 className="editorial-h2 mt-3">Eight Integrated Capabilities. Modular by Design.</h2>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {LYNC_DATA.services.map((service) => (
              <article
                key={service.id}
                id={service.id}
                className="liquid-glass-mauve scroll-mt-24 rounded-glass-lg p-6 sm:p-8"
              >
                <div className="flex items-center justify-between border-b border-white/65 pb-4">
                  <span className="rounded-full bg-deep-mauve px-3 py-1 text-xs font-semibold tracking-[0.12em] text-ivory">
                    MODULE {service.code}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-deep-mauve">
                    <span className="h-1.5 w-1.5 rounded-full bg-sage" />
                    Managed Module
                  </span>
                </div>
                <h3 className="mt-5 font-display text-2xl font-semibold text-charcoal">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{service.summary}</p>
                <ul className="mt-5 space-y-2.5 border-t border-white/60 pt-4">
                  {service.capabilities.map((cap) => (
                    <li key={cap} className="flex items-start gap-2.5 text-sm text-charcoal/90">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-deep-mauve" strokeWidth={1.85} />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CENTRAL DASHBOARD */}
      <section id="central-dashboard" className="relative bg-beige/40 py-16 sm:py-24">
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

      {/* 5. HOW AXS LYNC WORKS */}
      <section className="relative bg-beige/35 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 max-w-2xl">
            <p className="eyebrow">DELIVERY WORKFLOW</p>
            <h2 className="editorial-h2 mt-3">How AXS Lync Works.</h2>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {LYNC_DATA.processSteps.map((step) => (
              <div key={step.step} className="liquid-glass rounded-glass p-6">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-deep-mauve text-xs font-semibold text-ivory">
                  {step.step}
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold text-charcoal">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{step.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. INTEGRATIONS */}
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
                  <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-deep-mauve">
                    {intItem.category}
                  </span>
                  <Plug className="h-4 w-4 text-muted" strokeWidth={1.75} />
                </div>
                <h3 className="mt-3 font-display text-xl font-semibold text-charcoal">
                  {intItem.name}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted">{intItem.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. AXS LYNC FAQ */}
      <FAQAccordion
        id="faq"
        items={LYNC_FAQS}
        heading="AXS Lync Technology Questions."
        description="Clarity on direct ordering, optional POS capabilities, integrations, and data ownership."
      />

      {/* 8. FINAL CTA */}
      <FinalCtaBand
        headline="Let's Build the Right Technology for Your Restaurant."
        body="Share your outlet setup and existing systems—our team will map a clean, practical implementation plan."
        primaryLabel="Book a Technology Consultation"
        primaryHref="/contact"
        secondaryLabel="View Services Stack"
        secondaryHref="/services"
      />
    </>
  );
}
