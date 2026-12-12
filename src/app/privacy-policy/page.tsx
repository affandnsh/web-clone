import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { TERMS_LEGAL_FOLDERS } from '@/data/legal';
import { SITE } from '@/data/site';
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Privacy Policy — AXS Labs',
  description:
    'Privacy & Data Protection Policy, enquiry form handling, and data ownership boundaries at AXS Labs (Kolkata, India).',
  path: '/privacy-policy',
});

export default function PrivacyPolicyPage() {
  const privacyCard = TERMS_LEGAL_FOLDERS[1].cards[1];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildBreadcrumbJsonLd([
              { name: 'Home', path: '/' },
              { name: 'Privacy Policy', path: '/privacy-policy' },
            ])
          ),
        }}
      />

      <section className="relative pb-20 pt-10 sm:pt-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <p className="eyebrow">DATA STEWARDSHIP</p>
          <h1 className="editorial-h1 mt-4">Privacy &amp; Data Protection Policy.</h1>
          <p className="mt-3 text-xs font-semibold uppercase tracking-[0.14em] text-plum">
            Effective Date: {SITE.legalEffectiveDate} · Privacy Contact: {SITE.contact.emailPrimary}
          </p>

          <div className="liquid-glass-mauve mt-10 rounded-glass-lg p-6 sm:p-8">
            <h2 className="font-display text-xl font-semibold text-ink">
              Website &amp; Enquiry Form Data Handling
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              When you submit an enquiry through{' '}
              <Link href="/contact" className="underline decoration-mauve">
                /contact
              </Link>
              , the name, business details, email, phone number, location, and message you provide
              are used strictly to evaluate and respond to your request. Submitted enquiry details
              are never published publicly or sold to third parties.
            </p>
          </div>

          <div className="mt-8 space-y-4">
            {privacyCard.clauses.map((clause) => (
              <div key={clause.heading} className="liquid-glass rounded-glass p-6">
                <h2 className="font-display text-lg font-semibold text-ink">{clause.heading}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">{clause.body}</p>
              </div>
            ))}
          </div>

          <div className="liquid-glass mt-8 rounded-glass p-6 text-sm text-muted">
            <p className="font-semibold text-ink">Indian Privacy Compliance &amp; Grievances</p>
            <p className="mt-1">
              For privacy enquiries, data export requests, or corrections, contact{' '}
              <a
                href={`mailto:${SITE.contact.emailPrimary}`}
                className="font-medium text-plum underline decoration-mauve"
              >
                {SITE.contact.emailPrimary}
              </a>{' '}
              or write to {SITE.contact.address}.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
