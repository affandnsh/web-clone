'use client';

import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/cn';

export interface FannedCardItem {
  tag: string;
  title: string;
  subtitle: string;
  metric?: string;
  href?: string;
}

interface FannedDeckProps {
  cards: FannedCardItem[];
  className?: string;
}

export function FannedDeck({ cards, className }: FannedDeckProps) {
  const [activeIndex, setActiveIndex] = useState(Math.floor(cards.length / 2));

  return (
    <div className={cn('relative', className)}>
      {/* Desktop / Tablet Fanned Arc */}
      <div className="hidden min-h-[340px] items-center justify-center sm:flex">
        <div className="relative flex h-[320px] w-full max-w-4xl items-center justify-center">
          {cards.map((card, idx) => {
            const offset = idx - activeIndex;
            const isCenter = offset === 0;
            const translateX = offset * 120;
            const translateY = Math.abs(offset) * 16;
            const rotate = offset * 5.5;
            const scale = isCenter ? 1.02 : Math.max(0.84, 1 - Math.abs(offset) * 0.07);
            const zIndex = cards.length - Math.abs(offset);

            return (
              <button
                key={card.title}
                type="button"
                onClick={() => setActiveIndex(idx)}
                style={{
                  transform: `translateX(${translateX}px) translateY(${translateY}px) rotate(${rotate}deg) scale(${scale})`,
                  zIndex,
                }}
                aria-pressed={isCenter}
                className={cn(
                  'absolute flex h-[270px] w-[240px] flex-col justify-between rounded-glass p-5 text-left transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-plum',
                  isCenter
                    ? 'liquid-glass-plum text-surface shadow-plum-glow'
                    : 'liquid-glass-mauve text-ink hover:-translate-y-2'
                )}
              >
                <div>
                  <span
                    className={cn(
                      'inline-block rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.15em]',
                      isCenter
                        ? 'bg-surface/15 text-mauve'
                        : 'bg-surface/80 text-plum'
                    )}
                  >
                    {card.tag}
                  </span>
                  <h3
                    className={cn(
                      'mt-4 font-display text-lg font-semibold leading-snug',
                      isCenter ? 'text-surface' : 'text-ink'
                    )}
                  >
                    {card.title}
                  </h3>
                  <p
                    className={cn(
                      'mt-2 text-xs leading-relaxed',
                      isCenter ? 'text-surface/80' : 'text-muted'
                    )}
                  >
                    {card.subtitle}
                  </p>
                </div>

                <div
                  className={cn(
                    'flex items-center justify-between border-t pt-3 text-[11px] font-medium',
                    isCenter ? 'border-surface/15 text-mauve' : 'border-hairline text-plum'
                  )}
                >
                  <span>{card.metric ?? 'Click to focus'}</span>
                  {card.href && isCenter ? (
                    <Link
                      href={card.href}
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1 text-surface underline underline-offset-4"
                    >
                      Open <ArrowUpRight className="h-3 w-3" />
                    </Link>
                  ) : null}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Mobile Swipe Deck Fallback */}
      <div className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 sm:hidden">
        {cards.map((card, idx) => (
          <div
            key={card.title}
            onClick={() => setActiveIndex(idx)}
            className={cn(
              'w-[260px] shrink-0 snap-center rounded-glass p-5',
              idx === activeIndex ? 'liquid-glass-plum text-surface' : 'liquid-glass-mauve text-ink'
            )}
          >
            <span
              className={cn(
                'inline-block rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.15em]',
                idx === activeIndex ? 'bg-surface/15 text-mauve' : 'bg-surface/80 text-plum'
              )}
            >
              {card.tag}
            </span>
            <h3 className="mt-3 font-display text-lg font-semibold">{card.title}</h3>
            <p
              className={cn(
                'mt-2 text-xs leading-relaxed',
                idx === activeIndex ? 'text-surface/80' : 'text-muted'
              )}
            >
              {card.subtitle}
            </p>
          </div>
        ))}
      </div>

      {/* Selector Dots */}
      <div className="mt-4 flex justify-center gap-2">
        {cards.map((card, idx) => (
          <button
            key={card.title}
            type="button"
            aria-label={`Focus ${card.title}`}
            onClick={() => setActiveIndex(idx)}
            className={cn(
              'h-2 rounded-full transition-all duration-300',
              activeIndex === idx ? 'w-7 bg-plum' : 'w-2 bg-mauve/60 hover:bg-mauve'
            )}
          />
        ))}
      </div>
    </div>
  );
}
