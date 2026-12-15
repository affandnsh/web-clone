import React from 'react';
import { HOMEPAGE_COPY } from '@/data/homepage';
import { RevealOnScroll } from '@/components/motion/RevealOnScroll';

/**
 * SECTION 10 — HOW WE WORK
 * Horizontal connected process on desktop, vertical connected process on mobile.
 */
export function ProcessSection() {
  return (
    <section id="how-we-work" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="max-w-2xl">
            <p className="eyebrow">{HOMEPAGE_COPY.process.eyebrow}</p>
            <h2 className="editorial-h2 mt-3">{HOMEPAGE_COPY.process.headline}</h2>
          </div>

          <div className="relative mt-14">
            {/* Horizontal Desktop Connector */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-8 right-8 top-6 hidden h-px bg-gradient-to-r from-mauve/40 via-deep-mauve/55 to-mauve/40 lg:block"
            />

            {/* Vertical Mobile Connector */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-8 left-[22px] top-6 w-px bg-gradient-to-b from-deep-mauve/50 via-mauve/60 to-deep-mauve/30 lg:hidden"
            />

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-4 lg:gap-6">
              {HOMEPAGE_COPY.process.stages.map((stage) => (
                <div
                  key={stage.step}
                  className="relative flex items-start gap-5 pl-0 lg:flex-col lg:gap-5"
                >
                  {/* Step Node */}
                  <div className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/80 bg-deep-mauve font-display text-xs font-semibold tracking-wider text-ivory shadow-mauve-glow">
                    {stage.step}
                  </div>

                  {/* Step Content */}
                  <div className="liquid-glass flex-1 rounded-glass p-6">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-deep-mauve">
                      {stage.step} — {stage.label}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-charcoal/85">
                      {stage.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
