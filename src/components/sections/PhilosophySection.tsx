import React from 'react';
import { HOMEPAGE_COPY } from '@/data/homepage';
import { RevealOnScroll } from '@/components/motion/RevealOnScroll';

/**
 * SECTION 05 — OUR PHILOSOPHY
 * Deliberately spacious, open-typography editorial section without glass boxes
 * to maintain visual rhythm across the homepage.
 */
export function PhilosophySection() {
  return (
    <section
      id="philosophy"
      className="relative border-y border-hairline/75 bg-ivory/60 py-24 sm:py-32"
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
        </RevealOnScroll>
      </div>
    </section>
  );
}
