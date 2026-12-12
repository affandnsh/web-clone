import React from 'react';
import type { Metadata } from 'next';
import { Mail, MapPin, MessageCircle, Phone, User } from 'lucide-react';
import { SITE } from '@/data/site';
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';
import { ContactForm } from '@/components/sections/ContactForm';

export const metadata: Metadata = buildPageMetadata({
  title: 'Contact AXS Labs — Discuss Your Restaurant Digital Infrastructure',
  description:
    'Contact AXS Labs in Kolkata. Reach our enterprise team on +91 70039 51988, founder Affan Danish on +91 91230 04152, or email contact.axslabs@gmail.com.',
  path: '/contact',
});

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildBreadcrumbJsonLd([
              { name: 'Home', path: '/' },
              { name: 'Contact', path: '/contact' },
            ])
          ),
        }}
      />

      <section className="relative pb-20 pt-10 sm:pt-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-10 h-96 w-96 rounded-full ambient-orb-mauve"
        />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="eyebrow">GET IN TOUCH</p>
            <h1 className="editorial-h1 mt-4">Let&apos;s Discuss What Your Business Needs.</h1>
            <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
              Tell us about your restaurant, your requirements and the challenges you want to solve.
              Our team will help identify the right solutions.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Enquiry Form */}
            <div className="lg:col-span-7">
              <ContactForm />
            </div>

            {/* Verified Direct Contact Cards */}
            <div className="space-y-4 lg:col-span-5">
              <div className="liquid-glass-plum rounded-glass p-6 text-surface">
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-mauve">
                  Enterprise &amp; Team Desk
                </span>
                <h2 className="mt-2 font-display text-xl font-semibold">
                  {SITE.contact.teamPhoneDisplay}
                </h2>
                <p className="mt-1 text-xs text-surface/75">
                  Direct phone &amp; WhatsApp support for new consultations and enterprise scopes.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <a
                    href={SITE.contact.telTeamUrl}
                    className="inline-flex items-center gap-1.5 rounded-full bg-surface px-4 py-2 text-xs font-semibold text-plum transition-opacity hover:opacity-90"
                  >
                    <Phone className="h-3.5 w-3.5" strokeWidth={1.75} />
                    <span>Call Team</span>
                  </a>
                  <a
                    href={SITE.contact.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-mauve/40 bg-surface/10 px-4 py-2 text-xs font-semibold text-surface transition-colors hover:bg-surface/20"
                  >
                    <MessageCircle className="h-3.5 w-3.5" strokeWidth={1.75} />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>

              <div className="liquid-glass rounded-glass p-5">
                <div className="flex items-start gap-3">
                  <User className="mt-0.5 h-4 w-4 text-plum" strokeWidth={1.75} />
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                      Founder Direct
                    </p>
                    <p className="mt-1 font-display text-base font-semibold text-ink">
                      {SITE.contact.founderName}
                    </p>
                    <a
                      href={SITE.contact.telFounderUrl}
                      className="mt-0.5 inline-block text-sm font-medium text-plum hover:underline"
                    >
                      {SITE.contact.founderPhoneDisplay}
                    </a>
                  </div>
                </div>
              </div>

              <div className="liquid-glass rounded-glass p-5">
                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 text-plum" strokeWidth={1.75} />
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                      Email Channels
                    </p>
                    <div className="mt-1.5 space-y-1 text-sm">
                      <p>
                        <a
                          href={`mailto:${SITE.contact.emailPrimary}`}
                          className="font-medium text-ink hover:text-plum hover:underline"
                        >
                          {SITE.contact.emailPrimary}
                        </a>{' '}
                        <span className="text-xs text-muted">(Official)</span>
                      </p>
                      <p>
                        <a
                          href={`mailto:${SITE.contact.emailSecondary}`}
                          className="font-medium text-ink hover:text-plum hover:underline"
                        >
                          {SITE.contact.emailSecondary}
                        </a>{' '}
                        <span className="text-xs text-muted">(Team)</span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="liquid-glass rounded-glass p-5">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 text-plum" strokeWidth={1.75} />
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                      Kolkata Office
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-ink">{SITE.contact.address}</p>
                    <div className="mt-3 flex flex-wrap gap-2 text-xs">
                      <a
                        href={SITE.contact.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-full border border-hairline bg-surface/85 px-3 py-1 font-medium text-ink hover:text-plum"
                      >
                        Instagram {SITE.contact.instagramHandle}
                      </a>
                      <a
                        href={SITE.contact.facebookUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-full border border-hairline bg-surface/85 px-3 py-1 font-medium text-ink hover:text-plum"
                      >
                        Facebook {SITE.contact.facebookHandle}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
