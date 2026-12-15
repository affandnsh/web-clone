import React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { HOMEPAGE_COPY } from '@/data/homepage';
import { RevealOnScroll } from '@/components/motion/RevealOnScroll';
import { cn } from '@/lib/cn';

/**
 * SECTION 07 — WHAT WE BUILD
 * Asymmetric Modular Bento Layout showcasing the 10 integrated capabilities.
 */
export function CapabilitiesSection() {
  const items = HOMEPAGE_COPY.capabilities.items;

  return (
    <section
      id="capabilities"
      className="relative border-y border-hairline/70 bg-beige/35 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="eyebrow">{HOMEPAGE_COPY.capabilities.eyebrow}</p>
              <h2 className="editorial-h2 mt-3">{HOMEPAGE_COPY.capabilities.headline}</h2>
              <p className="mt-4 text-base leading-relaxed text-muted">
                {HOMEPAGE_COPY.capabilities.supportingText}
              </p>
            </div>
            <Link
              href="/services"
              className="btn-secondary shrink-0 self-start lg:self-end"
            >
              <span>Explore Full Stack</span>
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} />
            </Link>
          </div>

          {/* Asymmetric Modular Bento Grid */}
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12">
            {items.map((item, idx) => {
              // Vary spans asymmetrically across 12 columns for editorial rhythm
              const spanClass =
                idx === 0 || idx === 3
                  ? 'lg:col-span-6'
                  : idx === 1 || idx === 2 || idx === 4 || idx === 5
                    ? 'lg:col-span-3'
                    : idx === 6 || idx === 7
                      ? 'lg:col-span-4'
                      : 'lg:col-span-2';

              const isFeatured = idx === 0 || idx === 3;
              const isTallAccent = idx === 8 || idx === 9;

              return (
                <article
                  key={item.code}
                  className={cn(
                    'flex flex-col justify-between rounded-glass-lg p-5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-glass-hover sm:p-6',
                    isFeatured
                      ? 'liquid-glass-mauve'
                      : 'liquid-glass',
                    spanClass,
                    isTallAccent && 'lg:col-span-6'
                  )}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-xs font-semibold tracking-[0.14em] text-deep-mauve">
                        {item.code}
                      </span>
                      <span className="rounded-full border border-white/80 bg-ivory/85 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-charcoal">
                        {item.group}
                      </span>
                    </div>
                    <h3
                      className={cn(
                        'mt-4 font-display font-semibold text-charcoal',
                        isFeatured ? 'text-lg sm:text-xl' : 'text-base sm:text-[17px]'
                      )}
                    >
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-muted sm:text-sm">
                    {item.detail}
                  </p>
                </article>
              );
            })}
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
