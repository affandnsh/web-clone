import React from 'react';
import type { Metadata } from 'next';
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';
import { PricingTabsSection } from '@/components/sections/PricingTabsSection';
import { FinalCtaBand } from '@/components/sections/FinalCtaBand';

export const metadata: Metadata = buildPageMetadata({
  title: 'Pricing — Modular Plans for AXS Lync, AXS Studio & AXSessories',
  description:
    'Explore modular pricing architecture across AXS Lync, AXS Studio, Full Ecosystem implementations, and AXSessories QR/NFC standees.',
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
              Standard tier figures and feature checklists are intentionally left blank for Phase 2
              publication. Request a tailored proposal scoped around your outlets and goals.
            </p>
          </div>

          <div className="mt-12">
            <PricingTabsSection />
          </div>
        </div>
      </section>

      <FinalCtaBand
        headline="Need a Custom Scope for Single or Multi-Outlet Rollouts?"
        body="Implementations follow our transparent 50% advance and 50% upon delivery structure, with optional ongoing retainers."
        primaryLabel="Request a Custom Proposal"
        primaryHref="/contact"
        secondaryLabel="Review Commercial Terms"
        secondaryHref="/terms-and-conditions"
      />
    </>
  );
}
