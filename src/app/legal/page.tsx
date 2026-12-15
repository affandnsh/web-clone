import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowUpRight, FileCheck2, Scale, ShieldCheck } from 'lucide-react';
import { TERMS_LEGAL_FOLDERS } from '@/data/legal';
import { SITE } from '@/data/site';
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';
import { LiquidGlassFolder } from '@/components/ui/LiquidGlassFolder';
import { TermsFullReader } from '@/components/sections/TermsFullReader';

export const metadata: Metadata = buildPageMetadata({
  title: 'Legal & Policies — Compliance, Refunds, Terms & Privacy Hub',
  description:
    'AXS Labs Legal & Policies Hub covering Merchant & Billing Compliance, 50/50 Payment & Refund Policy, Terms & Conditions, Privacy Policy, Cookie Policy, and Disclaimer.',
  path: '/legal',
});

const COMPLIANCE_HIGHLIGHTS = [
  {
    icon: ShieldCheck,
    title: 'Merchant & Payment Routing Compliance',
    detail:
      'Customer orders settle directly into the Client’s designated payment gateway or bank account. AXS Labs operates strictly as a B2B technology and infrastructure provider.',
  },
  {
    icon: FileCheck2,
    title: 'Commercial Milestones & Billing Cycle',
    detail:
      '50% advance upon Service Agreement signing, remaining 50% implementation balance prior to final deployment/go-live, and monthly maintenance retainers due within the first 10 days of each cycle.',
  },
  {
    icon: Scale,
    title: 'GST, Invoicing & Governing Law',
    detail:
      'Clients retain full responsibility for GST rates, HSN/SAC classification, and statutory filings. Governed by Indian law under Kolkata, West Bengal jurisdiction.',
  },
];

export default function LegalHubPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildBreadcrumbJsonLd([
              { name: 'Home', path: '/' },
              { name: 'Legal & Policies', path: '/legal' },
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
            <p className="eyebrow">LEGAL, COMPLIANCE &amp; MERCHANT HUB</p>
            <h1 className="editorial-h1 mt-4">Legal &amp; Policies.</h1>
            <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
              Transparent commercial governance, payment routing boundaries, refund terms, and data
              protection standards for AXS Labs clients and partners.
            </p>
            <p className="mt-3 text-xs font-semibold uppercase tracking-[0.14em] text-deep-mauve">
              Effective Date: {SITE.legalEffectiveDate} · Registered Office: {SITE.contact.address}
            </p>
          </div>

          {/* Merchant & Commercial Verification Highlights */}
          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {COMPLIANCE_HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className="liquid-glass rounded-glass-lg p-6">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blush/45 text-deep-mauve">
                    <Icon className="h-4 w-4" strokeWidth={1.8} />
                  </span>
                  <h2 className="mt-4 font-display text-lg font-semibold text-charcoal">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-xs leading-relaxed text-muted sm:text-sm">
                    {item.detail}
                  </p>
                </article>
              );
            })}
          </div>

          {/* Policy Document Shortcuts */}
          <div className="mt-8 flex flex-wrap gap-2.5">
            {[
              { label: 'Terms & Conditions', href: '/terms-and-conditions' },
              { label: 'Privacy Policy', href: '/privacy-policy' },
              { label: 'Cookie Policy', href: '/cookie-policy' },
              { label: 'Disclaimer', href: '/disclaimer' },
            ].map((doc) => (
              <Link
                key={doc.href}
                href={doc.href}
                className="liquid-glass inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium text-charcoal transition-colors hover:text-deep-mauve"
              >
                <span>{doc.label}</span>
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} />
              </Link>
            ))}
          </div>

          {/* 4 Interactive 3D Liquid Glass Folder Cards */}
          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
            {TERMS_LEGAL_FOLDERS.map((folder, idx) => (
              <LiquidGlassFolder key={folder.id} folder={folder} index={idx} />
            ))}
          </div>

          {/* Accessible Full-Text Reader */}
          <TermsFullReader />

          {/* Official Footer Stamp */}
          <div className="liquid-glass-dark mt-10 rounded-glass p-6 text-center text-xs leading-relaxed text-ivory/90">
            AXS LABS • Founded by {SITE.contact.founderName} • {SITE.contact.address} • Official
            Contact: {SITE.contact.emailPrimary} • Effective Date: {SITE.legalEffectiveDate}
          </div>
        </div>
      </section>
    </>
  );
}
