import React from 'react';
import { Check, Layers, ShieldCheck, Wrench } from 'lucide-react';
import { HOMEPAGE_COPY } from '@/data/homepage';
import { RevealOnScroll } from '@/components/motion/RevealOnScroll';

export function AboutSection() {
  return (
    <section id="who-we-are" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          {/* Compact Capability Trust Strip */}
          <div className="mb-12 flex flex-wrap items-center gap-2 sm:justify-between">
            {HOMEPAGE_COPY.whoWeAre.trustStrip.map((pill) => (
              <div
                key={pill}
                className="liquid-glass inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-[11px] font-medium text-charcoal sm:px-4 sm:text-xs"
              >
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-sage" />
                <span>{pill}</span>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Editorial Narrative */}
            <div className="lg:col-span-6">
              <p className="eyebrow">{HOMEPAGE_COPY.whoWeAre.eyebrow}</p>
              <h2 className="editorial-h2 mt-3">{HOMEPAGE_COPY.whoWeAre.headline}</h2>

              <div className="mt-6 space-y-5 text-base leading-relaxed text-muted">
                {HOMEPAGE_COPY.whoWeAre.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>

            {/* Refined Glass Partnership Panel */}
            <div className="lg:col-span-6">
              <div className="liquid-glass rounded-glass-xl p-6 sm:p-8">
                <div className="flex items-center justify-between border-b border-hairline pb-4">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-deep-mauve">
                    Our Positioning
                  </span>
                  <span className="rounded-full bg-beige px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-charcoal">
                    Managed Partnership
                  </span>
                </div>

                <blockquote className="mt-6 font-display text-lg font-medium leading-relaxed text-charcoal sm:text-xl">
                  &ldquo;{HOMEPAGE_COPY.coreMessage}&rdquo;
                </blockquote>

                {/* Connected Infrastructure Diagram */}
                <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <div className="rounded-2xl border border-white/80 bg-surface/80 p-4">
                    <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-blush/45 text-deep-mauve">
                      <Layers className="h-4 w-4" strokeWidth={1.75} />
                    </span>
                    <p className="mt-2.5 font-display text-xs font-semibold text-charcoal">
                      Architect
                    </p>
                    <p className="mt-1 text-[11px] leading-relaxed text-muted">
                      Systems designed around your operations.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-white/80 bg-surface/80 p-4">
                    <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-mauve/25 text-plum">
                      <Wrench className="h-4 w-4" strokeWidth={1.75} />
                    </span>
                    <p className="mt-2.5 font-display text-xs font-semibold text-charcoal">
                      Implement
                    </p>
                    <p className="mt-1 text-[11px] leading-relaxed text-muted">
                      Configured, integrated and deployed for you.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-white/80 bg-surface/80 p-4">
                    <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-sage/25 text-charcoal">
                      <ShieldCheck className="h-4 w-4" strokeWidth={1.75} />
                    </span>
                    <p className="mt-2.5 font-display text-xs font-semibold text-charcoal">
                      Manage
                    </p>
                    <p className="mt-1 text-[11px] leading-relaxed text-muted">
                      Continuous maintenance and optimisation.
                    </p>
                  </div>
                </div>

                <ul className="mt-6 space-y-2.5 border-t border-hairline pt-5">
                  {HOMEPAGE_COPY.whoWeAre.distinctions.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 text-sm font-medium text-charcoal/90"
                    >
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-dusty-blush/30 text-deep-mauve">
                        <Check className="h-3 w-3" strokeWidth={2.2} />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
