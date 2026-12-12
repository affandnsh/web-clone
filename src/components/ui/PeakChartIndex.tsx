'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TrendingUp, WalletCards } from 'lucide-react';
import { useSmoothScroll } from '@/components/motion/SmoothScrollProvider';

gsap.registerPlugin(ScrollTrigger);

export function PeakChartIndex() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const { reducedMotion } = useSmoothScroll();

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || reducedMotion) return;

    const ctx = gsap.context(() => {
      const counters = el.querySelectorAll<HTMLElement>('[data-count-target]');
      counters.forEach((counter) => {
        const target = Number(counter.dataset.countTarget ?? '0');
        const state = { val: 0 };
        gsap.to(state, {
          val: target,
          duration: 1.5,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 80%',
            once: true,
          },
          onUpdate: () => {
            counter.textContent = `${Math.round(state.val)}%`;
          },
        });
      });

      const paths = el.querySelectorAll<SVGPathElement>('[data-spline-path]');
      paths.forEach((path) => {
        const length = path.getTotalLength();
        gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
        gsap.to(path, {
          strokeDashoffset: 0,
          duration: 1.4,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 80%',
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section id="impact-index" ref={sectionRef} className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="eyebrow">OPERATIONAL POTENTIAL INDEX</p>
            <h2 className="editorial-h2 mt-3">
              Designed Around Direct Channel Economics.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted">
            Connecting owned direct ordering with structured guest retention opens measurable margin
            and repeat-visit potential across restaurant operations.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Card 1: Deep Mauve Translucent Glass */}
          <div className="liquid-glass-plum relative overflow-hidden rounded-glass-lg p-6 text-surface sm:p-8">
            <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-mauve/20 blur-2xl" />
            <div className="relative z-10 flex items-start justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-mauve/30 bg-surface/10 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.16em] text-mauve">
                  <WalletCards className="h-3.5 w-3.5" strokeWidth={1.75} />
                  Channel Efficiency
                </span>
                <p className="mt-4 text-sm font-medium text-surface/80">Potential Cost Savings</p>
                <div className="mt-1 flex items-baseline gap-2">
                  <span className="text-sm font-medium text-mauve">Up to</span>
                  <span
                    data-count-target="30"
                    className="font-display text-5xl font-semibold tracking-tight text-surface sm:text-6xl"
                  >
                    30%
                  </span>
                </div>
              </div>
              <span className="rounded-full border border-mauve/25 bg-surface/5 px-3 py-1 text-[11px] text-surface/75">
                Direct Ordering Mix
              </span>
            </div>

            {/* Animated Spline Chart */}
            <div className="relative mt-6 h-40 w-full">
              <svg
                viewBox="0 0 400 140"
                className="h-full w-full overflow-visible"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="plumArea" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#B9A5B5" stopOpacity="0.42" />
                    <stop offset="100%" stopColor="#B9A5B5" stopOpacity="0.0" />
                  </linearGradient>
                </defs>
                {/* Subtle Gridlines */}
                {[30, 65, 100, 130].map((y) => (
                  <line
                    key={y}
                    x1="0"
                    y1={y}
                    x2="400"
                    y2={y}
                    stroke="rgba(252,249,246,0.1)"
                    strokeDasharray="4 4"
                  />
                ))}
                <path
                  d="M0 122 C 65 118, 110 92, 165 86 C 225 78, 275 44, 345 30 L 400 24 L 400 135 L 0 135 Z"
                  fill="url(#plumArea)"
                />
                <path
                  data-spline-path
                  d="M0 122 C 65 118, 110 92, 165 86 C 225 78, 275 44, 345 30 L 400 24"
                  fill="none"
                  stroke="#FCF9F6"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                {/* Peak Node */}
                <circle cx="345" cy="30" r="10" fill="rgba(185,165,181,0.35)" className="animate-pulse" />
                <circle cx="345" cy="30" r="4.5" fill="#FCF9F6" />
              </svg>
            </div>

            <p className="mt-3 text-xs leading-relaxed text-surface/75">
              Illustrative potential from shifting repeat neighbourhood orders onto owned direct
              ordering channels rather than commission-heavy marketplaces.
            </p>
          </div>

          {/* Card 2: Warm Ivory Translucent Liquid Glass */}
          <div className="liquid-glass-mauve relative overflow-hidden rounded-glass-lg p-6 sm:p-8">
            <div className="pointer-events-none absolute -left-10 -bottom-10 h-52 w-52 rounded-full ambient-orb-mauve" />
            <div className="relative z-10 flex items-start justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-plum/15 bg-surface/75 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.16em] text-plum">
                  <TrendingUp className="h-3.5 w-3.5" strokeWidth={1.75} />
                  Compounding Retention
                </span>
                <p className="mt-4 text-sm font-medium text-muted">Potential Revenue Growth</p>
                <div className="mt-1 flex items-baseline gap-2">
                  <span className="text-sm font-medium text-plum">Up to</span>
                  <span
                    data-count-target="150"
                    className="font-display text-5xl font-semibold tracking-tight text-ink sm:text-6xl"
                  >
                    150%
                  </span>
                </div>
              </div>
              <span className="rounded-full border border-hairline bg-surface/80 px-3 py-1 text-[11px] text-muted">
                Ordering + CRM + Retention
              </span>
            </div>

            {/* Animated Spline Chart */}
            <div className="relative mt-6 h-40 w-full">
              <svg
                viewBox="0 0 400 140"
                className="h-full w-full overflow-visible"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="ivoryArea" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#382A32" stopOpacity="0.22" />
                    <stop offset="100%" stopColor="#382A32" stopOpacity="0.0" />
                  </linearGradient>
                </defs>
                {[30, 65, 100, 130].map((y) => (
                  <line
                    key={y}
                    x1="0"
                    y1={y}
                    x2="400"
                    y2={y}
                    stroke="rgba(56,42,50,0.09)"
                    strokeDasharray="4 4"
                  />
                ))}
                <path
                  d="M0 124 C 75 116, 130 105, 185 82 C 245 56, 300 38, 360 18 L 400 14 L 400 135 L 0 135 Z"
                  fill="url(#ivoryArea)"
                />
                <path
                  data-spline-path
                  d="M0 124 C 75 116, 130 105, 185 82 C 245 56, 300 38, 360 18 L 400 14"
                  fill="none"
                  stroke="#382A32"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <circle cx="360" cy="18" r="10" fill="rgba(56,42,50,0.16)" className="animate-pulse" />
                <circle cx="360" cy="18" r="4.5" fill="#382A32" />
              </svg>
            </div>

            <p className="mt-3 text-xs leading-relaxed text-muted">
              Illustrative potential from connecting direct ordering, CRM customer segmentation,
              WhatsApp automation, and structured repeat-visit campaigns.
            </p>
          </div>
        </div>

        <p className="mt-4 text-center text-xs text-muted">
          Note: Figures represent illustrative operational benchmarks depending on outlet volume,
          execution, and guest adoption—not guaranteed financial outcomes.
        </p>
      </div>
    </section>
  );
}
