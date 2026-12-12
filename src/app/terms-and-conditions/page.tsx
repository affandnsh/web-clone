import React from 'react';
import type { Metadata } from 'next';
import { TERMS_LEGAL_FOLDERS } from '@/data/legal';
import { SITE } from '@/data/site';
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';
import { LiquidGlassFolder } from '@/components/ui/LiquidGlassFolder';
import { TermsFullReader } from '@/components/sections/TermsFullReader';

export const metadata: Metadata = buildPageMetadata({
  title: 'Terms & Conditions — AXS Labs Legal Hub',
  description:
    'Official Terms & Conditions, Refund & Cancellation Policy, Privacy & Data Protection, Documentation & Acceptable Use, and Legal Disclaimer for AXS Labs.',
  path: '/terms-and-conditions',
});

export default function TermsAndConditionsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildBreadcrumbJsonLd([
              { name: 'Home', path: '/' },
              { name: 'Terms & Conditions', path: '/terms-and-conditions' },
            ])
          ),
        }}
      />

      <section className="relative pb-20 pt-10 sm:pt-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-10 top-8 h-80 w-80 rounded-full ambient-orb-mauve"
        />

        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="eyebrow">LEGAL &amp; COMPLIANCE HUB</p>
            <h1 className="editorial-h1 mt-4">Terms &amp; Policies.</h1>
            <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
              Select any interactive Liquid Glass folder below to inspect individual policy decks,
              or scroll down to read the complete verbatim legal documentation.
            </p>
            <p className="mt-3 text-xs font-semibold uppercase tracking-[0.14em] text-plum">
              Effective Date: {SITE.legalEffectiveDate} · Governing Law: India (Kolkata Jurisdiction)
            </p>
          </div>

          {/* 4 Interactive Liquid Glass Folder Cards */}
          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
            {TERMS_LEGAL_FOLDERS.map((folder, idx) => (
              <LiquidGlassFolder key={folder.id} folder={folder} index={idx} />
            ))}
          </div>

          {/* Accessible Full-Text Reader */}
          <TermsFullReader />

          {/* Official Footer Stamp */}
          <div className="liquid-glass-plum mt-10 rounded-glass p-6 text-center text-xs leading-relaxed text-surface/85">
            AXS LABS • Digital Infrastructure • Restaurant Technology • Software Architecture • AI
            &amp; Automation | Official Contact: {SITE.contact.emailPrimary} | Effective Date:{' '}
            {SITE.legalEffectiveDate}
          </div>
        </div>
      </section>
    </>
  );
}
