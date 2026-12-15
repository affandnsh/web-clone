import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight, ArrowUpRight, Bot, CheckCircle2, Layers, Nfc, Sparkles } from 'lucide-react';
import { HOMEPAGE_COPY } from '@/data/homepage';
import { SITE } from '@/data/site';
import { buildBreadcrumbJsonLd, buildPageMetadata, buildServiceJsonLd } from '@/lib/seo';
import { FinalCtaBand } from '@/components/sections/FinalCtaBand';

export const metadata: Metadata = buildPageMetadata({
  title: 'Services — Complete Restaurant Digital Infrastructure Stack',
  description:
    'Explore AXS Labs core infrastructure services across AXS Lync, AXS Studio, and AXSessories: websites, direct ordering, WhatsApp AI, CRM, local SEO, and NFC hardware.',
  path: '/services',
});

const SERVICE_PILLARS = [
  {
    id: 'lync',
    badge: 'AXS Lync',
    href: '/axs-lync',
    icon: Bot,
    title: 'Technology, Automation & Infrastructure',
    summary:
      'Custom restaurant websites, 0% commission direct ordering, WhatsApp Cloud API AI assistants, table reservations, guest CRM, and supported POS/KOT integrations.',
    deliverables: [
      'Custom Mobile-First Website & Digital Menu',
      'Direct Ordering & Payment Gateway Routing',
      'WhatsApp Cloud API AI Host & Automations',
      'Supported POS / KOT Integration (PetPooja, Posist, Zoho)',
    ],
  },
  {
    id: 'studio',
    badge: 'AXS Studio',
    href: '/axs-studio',
    icon: Sparkles,
    title: 'Creative, Content & Guest Growth',
    summary:
      'Culinary storytelling, short-form Reels & video production, AI-assisted UGC, local SEO, Google Business Profile stewardship, and retention automation.',
    deliverables: [
      'Brand Identity & Culinary Visual Direction',
      'Short-Form Reels, Video & AI-Assisted UGC',
      'Local SEO & Google Business Profile Management',
      'CRM Segmentation & 30/60/90-Day Win-Back Flows',
    ],
  },
  {
    id: 'axsessories',
    badge: 'AXSessories',
    href: '/axsessories',
    icon: Nfc,
    title: 'Physical Touchpoints & NFC/QR Hardware',
    summary:
      'Matte and wooden NFC + dynamic QR tabletop standees (Artisan, Xeno, Sculpt) bridging dining tables and counters to menus, reviews, and WhatsApp loyalty.',
    deliverables: [
      'Tap-to-Menu & Direct Table Ordering Routing',
      'Instant Google Review Capture Funnels',
      'WhatsApp Loyalty & Offer Onboarding',
      'Custom Branded Matte, Wood & Sculpt Finishes',
    ],
  },
];

export default function ServicesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildServiceJsonLd({
              name: 'AXS Labs — Restaurant Digital Infrastructure Services',
              description:
                'End-to-end restaurant technology, creative growth, CRM retention, and NFC/QR physical touchpoints.',
              path: '/services',
            })
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildBreadcrumbJsonLd([
              { name: 'Home', path: '/' },
              { name: 'Services', path: '/services' },
            ])
          ),
        }}
      />

      {/* Hero */}
      <section className="relative overflow-hidden pb-14 pt-10 sm:pb-20 sm:pt-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-8 h-80 w-80 rounded-full ambient-orb-mauve"
        />
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/80 bg-surface/75 px-3.5 py-1.5 backdrop-blur-md">
              <Layers className="h-3.5 w-3.5 text-deep-mauve" strokeWidth={1.85} />
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-deep-mauve">
                END-TO-END INFRASTRUCTURE STACK
              </span>
            </div>
            <h1 className="editorial-h1 mt-5">
              Built, Implemented &amp; Managed as One Connected Stack.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
              {HOMEPAGE_COPY.coreMessage}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href={SITE.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary w-full sm:w-auto"
              >
                <span>Book a Demo Consultation</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
              </a>
              <Link href="/pricing" className="btn-secondary w-full sm:w-auto">
                View Modular Pricing
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Three Division Pillars */}
      <section className="relative bg-beige/35 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {SERVICE_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <article
                  key={pillar.id}
                  className="liquid-glass-mauve flex flex-col justify-between rounded-glass-xl p-6 sm:p-8"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-2 rounded-xl bg-deep-mauve px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.15em] text-ivory">
                        <Icon className="h-3.5 w-3.5" strokeWidth={1.85} />
                        {pillar.badge}
                      </span>
                      <span className="h-2 w-2 rounded-full bg-sage" />
                    </div>

                    <h2 className="mt-5 font-display text-xl font-semibold text-charcoal sm:text-2xl">
                      {pillar.title}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted">{pillar.summary}</p>

                    <ul className="mt-5 space-y-2.5 border-t border-white/60 pt-4">
                      {pillar.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-xs font-medium text-charcoal/90 sm:text-sm"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-deep-mauve"
                            strokeWidth={1.8}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href={pillar.href}
                    className="btn-secondary mt-7 w-full justify-between"
                  >
                    <span>Explore {pillar.badge}</span>
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 10 Core Capabilities Matrix */}
      <section className="relative py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="eyebrow">10 INTEGRATED CAPABILITIES</p>
            <h2 className="editorial-h2 mt-3">
              Every Essential Capability. Engineered Together.
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {HOMEPAGE_COPY.capabilities.items.map((item) => (
              <div
                key={item.code}
                className="liquid-glass rounded-glass-lg p-6 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-glass-hover"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-xs font-semibold tracking-[0.14em] text-deep-mauve">
                    {item.code}
                  </span>
                  <span className="rounded-full border border-white/80 bg-ivory/85 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-charcoal">
                    {item.group}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-charcoal">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FinalCtaBand
        headline="Ready to Map Your Restaurant's Digital Foundation?"
        body="Tell us about your outlets, existing POS setup, and growth priorities. We architect a custom rollout scoped around your operations."
        primaryLabel="Book a Consultation"
        primaryHref="/contact"
        secondaryLabel="Review Pricing Model"
        secondaryHref="/pricing"
      />
    </>
  );
}
