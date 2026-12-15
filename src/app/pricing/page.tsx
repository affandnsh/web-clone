import React from 'react';
import type { Metadata } from 'next';
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';
import { PricingTabsSection } from '@/components/sections/PricingTabsSection';
import { FinalCtaBand } from '@/components/sections/FinalCtaBand';

export const metadata: Metadata = buildPageMetadata({
  title: 'Pricing — Modular Scopes for AXS Lync, AXS Studio & AXSessories',
  description:
    'Explore consultation-driven engagement scopes across AXS Lync, AXS Studio, Full Ecosystem, and AXSessories—with 50% advance, remaining setup before go-live, and monthly maintenance terms.',
  path: '/pricing',
});

export default function PricingPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildBreadcrumbJsonLd([
              { name: 'Home', path: '/' },
              { name: 'Pricing', path: '/pricing' },
            ])
          ),
        }}
      />

      <section className="relative pb-16 pt-10 sm:pb-24 sm:pt-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/3 top-0 h-80 w-80 rounded-full ambient-orb-mauve"
        />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="eyebrow justify-center">MODULAR COMMERCIAL ARCHITECTURE</p>
            <h1 className="editorial-h1 mt-4">Structured Around Your Scope.</h1>
            <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
              Every hospitality operation has distinct outlets, POS setups, and growth priorities.
              Commercial proposals follow our transparent 50% advance upon agreement, remaining
              setup balance prior to go-live, and monthly maintenance due within the first 10 days
              of each billing cycle.
            </p>
          </div>

          <div className="mt-12">
            <PricingTabsSection />
          </div>
        </div>
      </section>

      <FinalCtaBand
        headline="Need a Custom Scope for Single or Multi-Outlet Rollouts?"
        body="Tell us what you are building and our team will prepare an exact scope, timeline, and commercial proposal."
        primaryLabel="Request a Custom Proposal"
        primaryHref="/contact"
        secondaryLabel="Review Legal & Payment Terms"
        secondaryHref="/legal"
      />
    </>
  );
}
