import React from 'react';
import { HOMEPAGE_COPY } from '@/data/homepage';
import { RevealOnScroll } from '@/components/motion/RevealOnScroll';

/**
 * SECTION 05 — OUR PHILOSOPHY
 * Open, breathable editorial section with generous whitespace
 * and a subtle glass pull-quote emphasis to break up card density.
 */
export function PhilosophySection() {
  return (
    <section
      id="philosophy"
      className="relative border-y border-hairline/75 bg-ivory/55 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <p className="eyebrow">{HOMEPAGE_COPY.philosophy.eyebrow}</p>
          <h2 className="editorial-h2 mt-4 max-w-3xl text-3xl sm:text-4xl lg:text-5xl lg:leading-[1.12]">
            {HOMEPAGE_COPY.philosophy.headline}
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-8 border-t border-hairline pt-10 md:grid-cols-2">
            {HOMEPAGE_COPY.philosophy.paragraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className={
                  idx === HOMEPAGE_COPY.philosophy.paragraphs.length - 1
                    ? 'text-base font-medium leading-relaxed text-charcoal sm:text-[17px]'
                    : 'text-base leading-relaxed text-muted sm:text-[17px]'
                }
              >
                {paragraph}
              </p>
            ))}
          </div>

          {/* Subtle Glass Pull-Quote Emphasis */}
          <div className="liquid-glass mt-10 rounded-glass-lg px-6 py-5 sm:px-8 sm:py-6">
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-deep-mauve">
              Architectural Principle
            </p>
            <p className="mt-2 font-display text-base font-medium leading-relaxed text-charcoal sm:text-lg">
              &ldquo;Build what the restaurant actually needs, implement it with care around existing workflows, and stay accountable as it evolves.&rdquo;
            </p>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
