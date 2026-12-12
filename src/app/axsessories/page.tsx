import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight, Nfc, QrCode, Smartphone, Sparkles } from 'lucide-react';
import { AXSESSORIES_DATA } from '@/data/pages';
import { AXSESSORIES_FAQS } from '@/data/faqs';
import { buildBreadcrumbJsonLd, buildFaqJsonLd, buildPageMetadata } from '@/lib/seo';
import { CurvedGallery3D } from '@/components/ui/CurvedGallery3D';
import { StandeePlaceholderFrame } from '@/components/visuals/StandeePlaceholderFrame';
import { FAQAccordion } from '@/components/ui/FAQAccordion';
import { FinalCtaBand } from '@/components/sections/FinalCtaBand';

export const metadata: Metadata = buildPageMetadata({
  title: 'AXSessories — QR & NFC Tabletop Standees (Artisan, Xeno, Sculpt)',
  description:
    'Physical QR and NFC-enabled tabletop standees connecting physical spaces like salons, gyms, boutiques, retail stores, and restaurants to digital destinations.',
  path: '/axsessories',
});

const COLLECTION_SLIDES = AXSESSORIES_DATA.products.map((p, idx) => ({
  id: p.id,
  eyebrow: `Design 0${idx + 1} · QR + NFC`,
  title: p.name,
  badge: p.tagline,
  description: p.description,
  lines: p.placeholderSpecs,
}));

export default function AxsessoriesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(buildFaqJsonLd(AXSESSORIES_FAQS)),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildBreadcrumbJsonLd([
              { name: 'Home', path: '/' },
              { name: 'AXSessories', path: '/axsessories' },
            ])
          ),
        }}
      />

      {/* 1. HERO */}
      <section className="relative overflow-hidden pb-16 pt-10 sm:pb-24 sm:pt-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-8 h-80 w-80 rounded-full ambient-orb-mauve"
        />
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <p className="eyebrow">SMALL INTERACTIONS. STRONGER DIGITAL CONNECTIONS.</p>
            <h1 className="editorial-h1 mt-4">
              Connect Your Physical Space to the Digital World.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              AXSessories is our dedicated physical product line of QR and NFC-enabled tabletop
              standees—Artisan, Xeno, and Sculpt—built to bridge real-world counters directly to
              reviews, catalogues, WhatsApp, and social channels.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="#collection" className="btn-plum">
                <span>Explore Products</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
              </Link>
              <Link href="/contact" className="btn-glass">
                Enquire Now
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <StandeePlaceholderFrame modelName="Artisan · Xeno · Sculpt" />
          </div>
        </div>
      </section>

      {/* 2. PRODUCT COLLECTION (3D CURVED CAROUSEL + TONAL CARDS) */}
      <section id="collection" className="relative scroll-mt-24 bg-recessed/50 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow justify-center">THE COLLECTION</p>
            <h2 className="editorial-h2 mt-3">Artisan, Xeno &amp; Sculpt.</h2>
            <p className="mt-3 text-base leading-relaxed text-muted">
              Three distinct tabletop forms combining crisp QR scanning and effortless NFC tap
              access with brand customisation.
            </p>
          </div>

          <div className="mt-10">
            <CurvedGallery3D slides={COLLECTION_SLIDES} />
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {AXSESSORIES_DATA.products.map((product) => (
              <article key={product.id} className="liquid-glass rounded-glass-lg p-6">
                <StandeePlaceholderFrame modelName={product.name} />
                <div className="mt-5">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-plum">
                    {product.tagline}
                  </span>
                  <h3 className="mt-1 font-display text-2xl font-semibold text-ink">
                    {product.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{product.description}</p>
                  <ul className="mt-4 space-y-1.5 border-t border-hairline pt-4 text-xs text-muted">
                    {product.placeholderSpecs.map((spec) => (
                      <li key={spec}>• {spec}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. WHAT CAN CUSTOMERS ACCESS? */}
      <section id="destinations" className="relative scroll-mt-24 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="eyebrow">DIGITAL DESTINATIONS</p>
            <h2 className="editorial-h2 mt-3">What Can Customers Access?</h2>
            <p className="mt-3 text-base leading-relaxed text-muted">
              Route every tap or scan to the exact action that helps your physical space grow.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {AXSESSORIES_DATA.destinations.map((dest) => (
              <div key={dest.label} className="liquid-glass-mauve rounded-glass p-6">
                <Sparkles className="h-4 w-4 text-plum" strokeWidth={1.75} />
                <h3 className="mt-3 font-display text-lg font-semibold text-ink">{dest.label}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{dest.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. HOW IT WORKS */}
      <section id="how-it-works" className="relative scroll-mt-24 bg-recessed/50 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="eyebrow">SIMPLE INTERACTION</p>
            <h2 className="editorial-h2 mt-3">How It Works.</h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {AXSESSORIES_DATA.howItWorks.map((step, idx) => {
              const Icon = idx === 1 ? Nfc : idx === 2 ? Smartphone : QrCode;
              return (
                <div key={step.step} className="liquid-glass rounded-glass p-6">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-plum text-xs font-semibold text-surface">
                      {step.step}
                    </span>
                    <Icon className="h-4 w-4 text-plum/70" strokeWidth={1.75} />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-semibold text-ink">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{step.detail}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. WHO IS IT FOR? */}
      <section className="relative py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="eyebrow">VERSATILE ENVIRONMENTS</p>
          <h2 className="editorial-h2 mt-3">Who Is AXSessories For?</h2>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted">
            Built as a standalone physical touchpoint product line for customer-facing counters,
            receptions, and tables across industries.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {AXSESSORIES_DATA.audiences.map((aud) => (
              <div
                key={aud}
                className="liquid-glass flex items-center gap-3 rounded-2xl px-5 py-4"
              >
                <span className="h-2 w-2 shrink-0 rounded-full bg-plum" />
                <span className="font-display text-sm font-semibold text-ink">{aud}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. PRICING & PLANS SECTION (BLANK PLACEHOLDERS FOR PHASE 2) */}
      <section id="pricing" className="relative scroll-mt-24 bg-recessed/50 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow justify-center">PLANS &amp; ENQUIRY</p>
            <h2 className="editorial-h2 mt-3">Pricing &amp; Packages.</h2>
            <p className="mt-3 text-base leading-relaxed text-muted">
              Final package tiers and unit rates are being finalised for Phase 2. Enquire directly
              with our team for current standee pricing and customisation timelines.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {AXSESSORIES_DATA.planPlaceholders.map((plan) => (
              <div
                key={plan.name}
                className="liquid-glass flex flex-col justify-between rounded-glass-lg p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-glass-hover"
              >
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-plum">
                    {plan.subtitle}
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-semibold text-ink">{plan.name}</h3>
                  <div className="mt-5 border-y border-hairline py-4">
                    <p className="font-display text-3xl font-semibold text-ink">{plan.price}</p>
                    <p className="mt-1 text-xs text-muted">{plan.note}</p>
                  </div>
                  <ul className="mt-5 space-y-2.5 text-xs text-muted">
                    {plan.slots.map((slot) => (
                      <li key={slot} className="rounded-xl border border-hairline/70 bg-surface/65 px-3 py-2">
                        {slot}
                      </li>
                    ))}
                  </ul>
                </div>

                <Link href="/contact" className="btn-plum mt-7 w-full">
                  Enquire for Pricing
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. AXSESSORIES FAQ */}
      <FAQAccordion
        id="faq"
        items={AXSESSORIES_FAQS}
        heading="AXSessories Product Questions."
        description="How QR & NFC standees work across Artisan, Xeno, and Sculpt."
      />

      {/* 8. FINAL CTA */}
      <FinalCtaBand
        headline="Give Your Customers a Simpler Way to Connect."
        body="Tell us how many counters or tables you would like to equip and which digital touchpoints matter most."
        primaryLabel="Enquire Now"
        primaryHref="/contact"
        secondaryLabel="View Pricing Hub"
        secondaryHref="/pricing"
      />
    </>
  );
}
