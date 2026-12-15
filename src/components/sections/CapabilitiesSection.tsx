import React from 'react';
import { HOMEPAGE_COPY } from '@/data/homepage';
import { RevealOnScroll } from '@/components/motion/RevealOnScroll';

/**
 * SECTION 07 — WHAT WE BUILD
 * Presented as a refined modular capability index with editorial row dividers
 * rather than a repetitive service-catalogue card grid.
 */
export function CapabilitiesSection() {
  return (
    <section
      id="capabilities"
      className="relative border-y border-hairline/70 bg-beige/40 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Sticky Editorial Intro */}
            <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
              <p className="eyebrow">{HOMEPAGE_COPY.capabilities.eyebrow}</p>
              <h2 className="editorial-h2 mt-3">{HOMEPAGE_COPY.capabilities.headline}</h2>
              <p className="mt-4 text-base leading-relaxed text-muted">
                {HOMEPAGE_COPY.capabilities.supportingText}
              </p>

              <div className="mt-8 rounded-glass border border-white/75 bg-surface/65 p-5 backdrop-blur-md">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-deep-mauve">
                  Integrated by Design
                </p>
                <p className="mt-2 text-sm leading-relaxed text-charcoal/90">
                  Rather than deploying isolated plugins, we architect how your website, ordering,
                  CRM, WhatsApp automation and POS systems share context cleanly.
                </p>
              </div>
            </div>

            {/* 10 Integrated Capabilities Modular List */}
            <div className="lg:col-span-7">
              <div className="liquid-glass overflow-hidden rounded-glass-xl divide-y divide-hairline/80">
                {HOMEPAGE_COPY.capabilities.items.map((item) => (
                  <div
                    key={item.code}
                    className="group flex flex-col justify-between gap-3 px-5 py-5 transition-colors duration-200 hover:bg-surface/75 sm:flex-row sm:items-center sm:px-7 sm:py-5"
                  >
                    <div className="flex items-start gap-4">
                      <span className="mt-0.5 font-display text-xs font-semibold tracking-[0.14em] text-deep-mauve">
                        {item.code}
                      </span>
                      <div>
                        <h3 className="font-display text-base font-semibold text-charcoal sm:text-[17px]">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-muted sm:text-sm">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                    <span className="self-start rounded-full border border-hairline bg-ivory/85 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-plum sm:self-center shrink-0">
                      {item.group}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
