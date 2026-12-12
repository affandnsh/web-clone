import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { TERMS_LEGAL_FOLDERS } from '@/data/legal';
import { SITE } from '@/data/site';
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Legal Disclaimer, Liability & Intellectual Property — AXS Labs',
  description:
    'Independent provider scope, financial and regulatory responsibilities, limitation of liability, and intellectual property disclaimer for AXS Labs.',
  path: '/disclaimer',
});

export default function DisclaimerPage() {
  const folder4 = TERMS_LEGAL_FOLDERS[3];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildBreadcrumbJsonLd([
              { name: 'Home', path: '/' },
              { name: 'Disclaimer', path: '/disclaimer' },
            ])
          ),
        }}
      />

      <section className="relative pb-20 pt-10 sm:pt-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <p className="eyebrow">LEGAL DISCLAIMER &amp; IP</p>
          <h1 className="editorial-h1 mt-4">Legal Disclaimer, Liability &amp; IP.</h1>
          <p className="mt-3 text-xs font-semibold uppercase tracking-[0.14em] text-plum">
            Effective Date: {SITE.legalEffectiveDate} · Official Contact: {SITE.contact.emailPrimary}
          </p>

          <div className="mt-10 space-y-6">
            {folder4.cards.map((card) => (
              <div key={card.cardTitle} className="liquid-glass-mauve rounded-glass-lg p-6 sm:p-8">
                <h2 className="font-display text-xl font-semibold text-ink">{card.cardTitle}</h2>
                {card.subtitle ? (
                  <p className="mt-1 text-xs font-medium text-muted">{card.subtitle}</p>
                ) : null}

                <div className="mt-5 space-y-4">
                  {card.clauses.map((clause, idx) => (
                    <div
                      key={idx}
                      className="rounded-2xl border border-white/75 bg-surface/80 p-4"
                    >
                      {clause.heading ? (
                        <h3 className="font-display text-sm font-semibold text-ink">
                          {clause.heading}
                        </h3>
                      ) : null}
                      <p className="mt-1 text-sm leading-relaxed text-muted">{clause.body}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link href="/terms-and-conditions" className="btn-plum">
              View Full Terms &amp; Interactive Legal Folders
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
