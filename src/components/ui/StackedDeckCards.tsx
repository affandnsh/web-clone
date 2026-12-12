'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useSmoothScroll } from '@/components/motion/SmoothScrollProvider';
import { cn } from '@/lib/cn';

gsap.registerPlugin(ScrollTrigger);

export interface StackedDeckItem {
  number: string;
  title: string;
  body: string;
  tag?: string;
}

interface StackedDeckCardsProps {
  items: StackedDeckItem[];
  columns?: 2 | 3;
}

export function StackedDeckCards({ items, columns = 3 }: StackedDeckCardsProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { reducedMotion } = useSmoothScroll();

  useEffect(() => {
    const el = containerRef.current;
    if (!el || reducedMotion) return;

    const ctx = gsap.context(() => {
      const cards = el.querySelectorAll<HTMLElement>('[data-deck-card]');
      gsap.from(cards, {
        y: 28,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: el,
          start: 'top 82%',
          once: true,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <div
      ref={containerRef}
      className={cn(
        'grid grid-cols-1 gap-6 md:grid-cols-2',
        columns === 3 && 'lg:grid-cols-3'
      )}
    >
      {items.map((item, idx) => {
        const tiltClass = idx % 2 === 0 ? 'lg:-rotate-[1.25deg]' : 'lg:rotate-[1.25deg]';
        return (
          <article
            key={item.number}
            data-deck-card
            className={cn(
              'liquid-glass group relative flex flex-col justify-between rounded-glass p-6 transition-all duration-300 hover:rotate-0 hover:-translate-y-1.5 hover:shadow-glass-hover',
              tiltClass
            )}
          >
            {/* Corner Registration Dots */}
            <span
              aria-hidden="true"
              className="absolute right-4 top-4 h-1.5 w-1.5 rounded-full bg-mauve/70"
            />
            <span
              aria-hidden="true"
              className="absolute bottom-4 left-4 h-1.5 w-1.5 rounded-full bg-mauve/50"
            />

            <div>
              {/* High-contrast Header Band */}
              <div className="mb-5 flex items-center justify-between border-b border-hairline pb-3">
                <span className="inline-flex h-7 items-center rounded-full bg-plum px-3 text-[11px] font-semibold tracking-[0.14em] text-surface">
                  {item.number}
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
                  {item.tag ?? 'AXS Standard'}
                </span>
              </div>

              <h3 className="font-display text-lg font-semibold leading-snug text-ink">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted">{item.body}</p>
            </div>
          </article>
        );
      })}
    </div>
  );
}
