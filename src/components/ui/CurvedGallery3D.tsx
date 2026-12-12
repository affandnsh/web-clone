'use client';

import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/cn';

export interface CurvedGallerySlide {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  badge?: string;
  lines?: string[];
}

interface CurvedGallery3DProps {
  slides: CurvedGallerySlide[];
  className?: string;
}

export function CurvedGallery3D({ slides, className }: CurvedGallery3DProps) {
  const [active, setActive] = useState(0);
  const pointerStartX = React.useRef<number | null>(null);

  const prev = () => setActive((i) => (i - 1 + slides.length) % slides.length);
  const next = () => setActive((i) => (i + 1) % slides.length);

  return (
    <div
      className={cn('relative select-none', className)}
      onPointerDown={(e) => {
        pointerStartX.current = e.clientX;
      }}
      onPointerUp={(e) => {
        if (pointerStartX.current === null) return;
        const delta = e.clientX - pointerStartX.current;
        if (delta > 40) prev();
        if (delta < -40) next();
        pointerStartX.current = null;
      }}
    >
      {/* 3D Perspective Stage */}
      <div
        className="relative flex min-h-[340px] items-center justify-center overflow-hidden py-4"
        style={{ perspective: '1200px' }}
      >
        {slides.map((slide, idx) => {
          // Shortest wrapped distance
          let diff = idx - active;
          if (diff > slides.length / 2) diff -= slides.length;
          if (diff < -slides.length / 2) diff += slides.length;

          const isVisible = Math.abs(diff) <= 2;
          const isCenter = diff === 0;
          const translateX = diff * 210;
          const translateZ = -Math.abs(diff) * 115;
          const rotateY = diff * -22;
          const opacity = isVisible ? Math.max(0.35, 1 - Math.abs(diff) * 0.3) : 0;

          return (
            <button
              key={slide.id}
              type="button"
              onClick={() => setActive(idx)}
              aria-hidden={!isVisible}
              tabIndex={isVisible ? 0 : -1}
              style={{
                transform: `translate3d(${translateX}px, 0, ${translateZ}px) rotateY(${rotateY}deg)`,
                opacity,
                zIndex: 20 - Math.abs(diff),
              }}
              className={cn(
                'absolute flex w-[270px] flex-col justify-between rounded-glass-lg p-6 text-left transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:w-[340px] sm:p-7',
                isCenter
                  ? 'liquid-glass-plum text-surface shadow-plum-glow'
                  : 'liquid-glass text-ink',
                !isVisible && 'pointer-events-none'
              )}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={cn(
                      'rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em]',
                      isCenter ? 'bg-surface/15 text-mauve' : 'bg-plum/10 text-plum'
                    )}
                  >
                    {slide.eyebrow}
                  </span>
                  {slide.badge ? (
                    <span
                      className={cn(
                        'text-[11px] font-medium',
                        isCenter ? 'text-surface/75' : 'text-muted'
                      )}
                    >
                      {slide.badge}
                    </span>
                  ) : null}
                </div>

                <h3
                  className={cn(
                    'mt-5 font-display text-2xl font-semibold',
                    isCenter ? 'text-surface' : 'text-ink'
                  )}
                >
                  {slide.title}
                </h3>
                <p
                  className={cn(
                    'mt-2 text-sm leading-relaxed',
                    isCenter ? 'text-surface/80' : 'text-muted'
                  )}
                >
                  {slide.description}
                </p>

                {slide.lines && slide.lines.length > 0 ? (
                  <ul className="mt-5 space-y-2 border-t border-current/15 pt-4 text-xs">
                    {slide.lines.map((line) => (
                      <li key={line} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-mauve" />
                        <span className={isCenter ? 'text-surface/85' : 'text-ink/80'}>
                          {line}
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>

              <div className="mt-5 flex items-center justify-between text-[11px] opacity-70">
                <span>Drag or tap to rotate</span>
                <span>
                  {idx + 1} / {slides.length}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Controls */}
      <div className="mt-4 flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={prev}
          aria-label="Previous slide"
          className="flex h-10 w-10 items-center justify-center rounded-full liquid-glass text-ink transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-plum"
        >
          <ChevronLeft className="h-4 w-4" strokeWidth={1.75} />
        </button>
        <div className="flex gap-1.5">
          {slides.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setActive(idx)}
              aria-label={`Select ${s.title}`}
              className={cn(
                'h-2 rounded-full transition-all duration-300',
                active === idx ? 'w-7 bg-plum' : 'w-2 bg-mauve/60'
              )}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={next}
          aria-label="Next slide"
          className="flex h-10 w-10 items-center justify-center rounded-full liquid-glass text-ink transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-plum"
        >
          <ChevronRight className="h-4 w-4" strokeWidth={1.75} />
        </button>
      </div>
    </div>
  );
}
