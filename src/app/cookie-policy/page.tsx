import React from 'react';
import type { Metadata } from 'next';
import { SITE } from '@/data/site';
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';
import { CookiePreferencesControl } from '@/components/sections/CookiePreferencesControl';

export const metadata: Metadata = buildPageMetadata({
  title: 'Cookie Policy — AXS Labs',
  description:
    'Understand how AXS Labs uses essential cookies and manage optional analytics and marketing cookie consent preferences.',
  path: '/cookie-policy',
});

export default function CookiePolicyPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildBreadcrumbJsonLd([
              { name: 'Home', path: '/' },
              { name: 'Cookie Policy', path: '/cookie-policy' },
            ])
          ),
        }}
      />

      <section className="relative pb-20 pt-10 sm:pt-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <p className="eyebrow">TRANSPARENT PREFERENCES</p>
          <h1 className="editorial-h1 mt-4">Cookie Policy.</h1>
          <p className="mt-3 text-xs font-semibold uppercase tracking-[0.14em] text-plum">
            Effective Date: {SITE.legalEffectiveDate}
          </p>

          <div className="mt-10">
            <CookiePreferencesControl />
          </div>

          <div className="mt-8 space-y-4">
            <div className="liquid-glass rounded-glass p-6">
              <h2 className="font-display text-lg font-semibold text-ink">1. Essential Storage</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Essential storage keeps core page navigation, security protections, and your own
                cookie consent choices working reliably across visits.
              </p>
            </div>
            <div className="liquid-glass rounded-glass p-6">
              <h2 className="font-display text-lg font-semibold text-ink">
                2. Optional Analytics Cookies
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                If enabled in future updates, analytics cookies help measure aggregate page speed
                and reading trends. They remain disabled until you opt in.
              </p>
            </div>
            <div className="liquid-glass rounded-glass p-6">
              <h2 className="font-display text-lg font-semibold text-ink">
                3. Optional Marketing Cookies
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Marketing cookies are never loaded prior to explicit user consent. You may update
                or withdraw your preference above at any time.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
