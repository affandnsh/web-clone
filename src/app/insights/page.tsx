import React from 'react';
import type { Metadata } from 'next';
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';
import { InsightsFilterGrid } from '@/components/sections/InsightsFilterGrid';
import { FinalCtaBand } from '@/components/sections/FinalCtaBand';

export const metadata: Metadata = buildPageMetadata({
  title: 'Insights — Restaurant Technology, CRM, Direct Ordering & Local SEO',
  description:
    'Practical guides from AXS Labs on direct ordering channels, WhatsApp automation, restaurant CRM, customer retention, and local SEO in Kolkata and India.',
  path: '/insights',
});

export default function InsightsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildBreadcrumbJsonLd([
              { name: 'Home', path: '/' },
              { name: 'Insights', path: '/insights' },
            ])
          ),
        }}
      />

      <section className="relative pb-12 pt-10 sm:pt-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-10 top-6 h-80 w-80 rounded-full ambient-orb-mauve"
        />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="eyebrow">AXS LABS EDITORIAL</p>
            <h1 className="editorial-h1 mt-4">
              Ideas for the Next Generation of Restaurants.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
              Practical perspectives on direct ordering, hospitality CRM, WhatsApp workflows, and
              local search visibility for restaurant founders and operators.
            </p>
          </div>

          <div className="mt-10">
            <InsightsFilterGrid />
          </div>
        </div>
      </section>

      <FinalCtaBand
        headline="Ready to Apply These Systems in Your Restaurant?"
        body="Speak directly with our Kolkata team about structuring direct ordering, WhatsApp workflows, and guest retention."
        primaryLabel="Book a Consultation"
        primaryHref="/contact"
        secondaryLabel="Explore AXS Lync"
        secondaryHref="/axs-lync"
      />
    </>
  );
}
