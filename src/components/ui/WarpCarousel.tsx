'use client';

import React, { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/cn';

export interface WarpCardItem {
  tag: string;
  title: string;
  detail: string;
}

interface WarpCarouselProps {
  items: WarpCardItem[];
  monumentalText?: string;
}

export function WarpCarousel({ items, monumentalText = 'AXS LABS' }: WarpCarouselProps) {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [activeEdge, setActiveEdge] = useState(0);

  const nudge = (dir: -1 | 1) => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 320, behavior: 'smooth' });
  };

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const progress = el.scrollLeft / Math.max(1, el.scrollWidth - el.clientWidth);
    setActiveEdge(progress);
  };

  return (
    <section className="relative overflow-hidden py-14 sm:py-20">
      {/* Subtle Ambient Orbs */}
      <div className="pointer-events-none absolute left-1/4 top-0 h-64 w-64 rounded-full ambient-orb-mauve" />

      <div className="mx-auto mb-6 flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div>
          <p className="eyebrow">CONNECTED TOUCHPOINTS</p>
          <p className="mt-1 text-sm text-muted">
            One infrastructure spanning ordering, AI communication, CRM, and tabletop interaction.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => nudge(-1)}
            aria-label="Scroll strip left"
            className="flex h-10 w-10 items-center justify-center rounded-full liquid-glass text-ink transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-plum"
          >
            <ChevronLeft className="h-4 w-4" strokeWidth={1.75} />
          </button>
          <button
            type="button"
            onClick={() => nudge(1)}
            aria-label="Scroll strip right"
            className="flex h-10 w-10 items-center justify-center rounded-full liquid-glass text-ink transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-plum"
          >
            <ChevronRight className="h-4 w-4" strokeWidth={1.75} />
          </button>
        </div>
      </div>

      {/* Edge-to-Edge Horizontal Warp Strip */}
      <div className="relative">
        {/* Soft margin glass warp veil left & right */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-canvas via-canvas/70 to-transparent backdrop-blur-[1.5px] sm:w-20"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-canvas via-canvas/70 to-transparent backdrop-blur-[1.5px] sm:w-20"
        />

        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto px-8 py-4 sm:px-20"
        >
          {items.map((item, idx) => {
            const isOuterBias = idx === 0 && activeEdge < 0.15;
            return (
              <div
                key={item.title}
                className={cn(
                  'liquid-glass-mauve flex w-[280px] shrink-0 snap-center flex-col justify-between rounded-glass p-6 transition-all duration-300 hover:-translate-y-1 sm:w-[320px]',
                  isOuterBias && 'scale-[0.98]'
                )}
              >
                <div>
                  <span className="inline-block rounded-full border border-white/60 bg-surface/75 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-plum">
                    {item.tag}
                  </span>
                  <h3 className="mt-5 font-display text-xl font-semibold leading-snug text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.detail}</p>
                </div>

                {/* Minimal Editorial Visual Accent */}
                <div className="mt-6 flex items-center justify-between border-t border-white/50 pt-3">
                  <span className="text-[11px] font-medium text-muted">
                    0{idx + 1} / 0{items.length}
                  </span>
                  <div className="flex gap-1">
                    <span className="h-1.5 w-6 rounded-full bg-plum/70" />
                    <span className="h-1.5 w-2 rounded-full bg-mauve" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Monumental Editorial Display Typography */}
      <div className="mx-auto mt-6 max-w-7xl px-4 sm:px-6 lg:px-8">
        <p
          aria-hidden="true"
          className="select-none text-center font-display text-[15vw] font-semibold leading-[0.86] tracking-[-0.04em] text-ink/[0.06] sm:text-[11vw] lg:text-[148px]"
        >
          {monumentalText}
        </p>
      </div>
    </section>
  );
}
