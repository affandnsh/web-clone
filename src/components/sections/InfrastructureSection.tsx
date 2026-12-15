import React from 'react';
import { HOMEPAGE_COPY } from '@/data/homepage';
import { RevealOnScroll } from '@/components/motion/RevealOnScroll';

export function InfrastructureSection() {
  return (
    <section id="infrastructure-matters" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6">
              <p className="eyebrow">{HOMEPAGE_COPY.infrastructureMatters.eyebrow}</p>
              <h2 className="editorial-h2 mt-3">
                {HOMEPAGE_COPY.infrastructureMatters.headline}
              </h2>
            </div>

            <div className="space-y-3 text-base leading-relaxed text-muted lg:col-span-6">
              {HOMEPAGE_COPY.infrastructureMatters.paragraphs.map((p, idx) => (
                <p
                  key={idx}
                  className={idx === 2 ? 'font-medium text-charcoal' : undefined}
                >
                  {p}
                </p>
              ))}
            </div>
          </div>

          {/* Four Core Ideas in Interconnected 2x2 Architectural Composition */}
          <div className="relative mt-12">
            {/* Subtle desktop crosshair SVG connecting the four pillars */}
            <svg
              aria-hidden="true"
              viewBox="0 0 800 400"
              className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
              preserveAspectRatio="none"
            >
              <line
                x1="400"
                y1="24"
                x2="400"
                y2="376"
                stroke="#C9BDB5"
                strokeWidth="1"
                strokeDasharray="4 5"
              />
              <line
                x1="24"
                y1="200"
                x2="776"
                y2="200"
                stroke="#C9BDB5"
                strokeWidth="1"
                strokeDasharray="4 5"
              />
              <circle cx="400" cy="200" r="6" fill="#927D91" fillOpacity="0.45" />
            </svg>

            <div className="relative z-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:gap-7">
              {HOMEPAGE_COPY.infrastructureMatters.pillars.map((pillar) => (
                <article
                  key={pillar.number}
                  className="liquid-glass rounded-glass-lg p-6 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-glass-hover sm:p-8"
                >
                  <div className="flex items-center justify-between border-b border-hairline pb-4">
                    <span className="text-xs font-semibold uppercase tracking-[0.2em] text-deep-mauve">
                      Core Principle {pillar.number}
                    </span>
                    <span className="h-2 w-2 rounded-full bg-mauve" />
                  </div>
                  <h3 className="mt-5 font-display text-lg font-semibold uppercase tracking-[0.04em] text-charcoal sm:text-xl">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-base">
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
