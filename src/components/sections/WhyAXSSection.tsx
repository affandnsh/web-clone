import React from 'react';
import { HOMEPAGE_COPY } from '@/data/homepage';
import { RevealOnScroll } from '@/components/motion/RevealOnScroll';

export function WhyAXSSection() {
  return (
    <section
      id="why-axs-labs"
      className="relative border-y border-hairline/70 bg-beige/40 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left Intro */}
            <div className="lg:col-span-5">
              <p className="eyebrow">{HOMEPAGE_COPY.whyAxs.eyebrow}</p>
              <h2 className="editorial-h2 mt-3">{HOMEPAGE_COPY.whyAxs.headline}</h2>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-muted">
                {HOMEPAGE_COPY.whyAxs.intro.map((line, i) => (
                  <p
                    key={i}
                    className={i === 1 ? 'font-medium text-charcoal' : undefined}
                  >
                    {line}
                  </p>
                ))}
              </div>
            </div>

            {/* Right 6 Partnership Pillars */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
              {HOMEPAGE_COPY.whyAxs.pillars.map((pillar) => (
                <article
                  key={pillar.number}
                  className="liquid-glass rounded-glass p-6 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-glass-hover"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-xs font-semibold tracking-[0.18em] text-deep-mauve">
                      {pillar.number}
                    </span>
                    <span className="h-1.5 w-1.5 rounded-full bg-mauve" />
                  </div>
                  <h3 className="mt-4 font-display text-sm font-semibold uppercase tracking-[0.06em] text-charcoal">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {pillar.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
