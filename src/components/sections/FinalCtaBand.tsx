import React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

interface FinalCtaBandProps {
  eyebrow?: string;
  headline: string;
  body: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export function FinalCtaBand({
  eyebrow = 'START A CONVERSATION',
  headline,
  body,
  primaryLabel,
  primaryHref,
  secondaryLabel,
  secondaryHref,
}: FinalCtaBandProps) {
  return (
    <section className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="liquid-glass-mauve relative overflow-hidden rounded-glass-lg px-6 py-12 text-center sm:px-12 sm:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-16 -top-16 h-64 w-64 rounded-full ambient-orb-mauve"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-16 -right-16 h-64 w-64 rounded-full ambient-orb-beige"
          />

          <div className="relative z-10 mx-auto max-w-2xl">
            <p className="eyebrow justify-center">{eyebrow}</p>
            <h2 className="editorial-h2 mt-3">{headline}</h2>
            <p className="mt-4 text-base leading-relaxed text-muted">{body}</p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link href={primaryHref} className="btn-plum">
                <span>{primaryLabel}</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
              </Link>
              {secondaryLabel && secondaryHref ? (
                <Link href={secondaryHref} className="btn-glass">
                  {secondaryLabel}
                </Link>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
