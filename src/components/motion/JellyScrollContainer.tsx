'use client';

import React, { useEffect, useRef } from 'react';
import { useSmoothScroll } from './SmoothScrollProvider';
import { cn } from '@/lib/cn';

interface JellyScrollContainerProps {
  children: React.ReactNode;
  className?: string;
  intensity?: number;
}

export function JellyScrollContainer({
  children,
  className,
  intensity = 1,
}: JellyScrollContainerProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const { reducedMotion } = useSmoothScroll();

  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion) return;

    let rafId = 0;
    let currentSkew = 0;
    let currentScale = 1;

    const update = () => {
      const getVelocity = (window as unknown as { __axsScrollVelocity?: () => number })
        .__axsScrollVelocity;
      const rawVelocity = getVelocity ? getVelocity() : 0;

      const clampedSkew = Math.max(-2.5, Math.min(2.5, rawVelocity * 0.08 * intensity));
      const targetScale = 1 - Math.min(0.018, Math.abs(rawVelocity) * 0.0007 * intensity);

      currentSkew += (clampedSkew - currentSkew) * 0.14;
      currentScale += (targetScale - currentScale) * 0.14;

      if (Math.abs(currentSkew) < 0.008 && Math.abs(1 - currentScale) < 0.0005) {
        el.style.transform = 'translate3d(0,0,0) skewY(0deg) scaleY(1)';
      } else {
        el.style.transform = `translate3d(0,0,0) skewY(${currentSkew.toFixed(3)}deg) scaleY(${currentScale.toFixed(4)})`;
      }

      rafId = window.requestAnimationFrame(update);
    };

    rafId = window.requestAnimationFrame(update);

    return () => {
      window.cancelAnimationFrame(rafId);
      if (el) {
        el.style.transform = '';
      }
    };
  }, [reducedMotion, intensity]);

  return (
    <div
      ref={ref}
      className={cn('will-change-transform transition-transform duration-75', className)}
    >
      {children}
    </div>
  );
}
