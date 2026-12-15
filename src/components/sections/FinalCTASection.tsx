'use client';

import React from 'react';
import { ArrowRight } from 'lucide-react';
import { HOMEPAGE_COPY } from '@/data/homepage';
import { useConsultation } from '@/components/ui/ConsultationModal';
import { useSmoothScroll } from '@/components/motion/SmoothScrollProvider';
import { RevealOnScroll } from '@/components/motion/RevealOnScroll';

export function FinalCTASection() {
  const { openConsultation } = useConsultation();
  const { scrollToHash } = useSmoothScroll();

  return (
    <section id="final-cta" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="liquid-glass-mauve relative overflow-hidden rounded-glass-xl px-6 py-14 text-center sm:px-14 sm:py-20">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-mauve/25 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-beige/70 blur-3xl"
            />

            <div className="relative z-10 mx-auto max-w-2xl">
              <p className="eyebrow justify-center">{HOMEPAGE_COPY.finalCta.eyebrow}</p>
              <h2 className="editorial-h2 mt-4">{HOMEPAGE_COPY.finalCta.headline}</h2>
              <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
                {HOMEPAGE_COPY.finalCta.supportingText}
              </p>

              <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
                <button
                  type="button"
                  onClick={() => openConsultation()}
                  className="btn-primary"
                >
                  <span>{HOMEPAGE_COPY.finalCta.primaryCta}</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToHash('#who-we-are')}
                  className="btn-secondary"
                >
                  {HOMEPAGE_COPY.finalCta.secondaryCta}
                </button>
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
