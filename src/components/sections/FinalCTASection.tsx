import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { HOMEPAGE_COPY } from '@/data/homepage';
import { SITE } from '@/data/site';
import { RevealOnScroll } from '@/components/motion/RevealOnScroll';

export function FinalCTASection() {
  return (
    <section id="final-cta" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="liquid-glass-mauve relative overflow-hidden rounded-glass-xl px-6 py-14 text-center sm:px-14 sm:py-20">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-dusty-blush/25 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-blush/60 blur-3xl"
            />

            <div className="relative z-10 mx-auto max-w-2xl">
              <p className="eyebrow justify-center">{HOMEPAGE_COPY.finalCta.eyebrow}</p>
              <h2 className="editorial-h2 mt-4">{HOMEPAGE_COPY.finalCta.headline}</h2>
              <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
                {HOMEPAGE_COPY.finalCta.supportingText}
              </p>

              <div className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row sm:flex-wrap">
                <a
                  href={SITE.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary w-full sm:w-auto"
                >
                  <span>{HOMEPAGE_COPY.finalCta.primaryCta}</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
                </a>
                <Link href="/about" className="btn-secondary w-full sm:w-auto">
                  {HOMEPAGE_COPY.finalCta.secondaryCta}
                </Link>
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
