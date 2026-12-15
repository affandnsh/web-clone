'use client';

import React, { useEffect, useState } from 'react';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { useSmoothScroll } from '@/components/motion/SmoothScrollProvider';
import { cn } from '@/lib/cn';

/**
 * Top-centre floating liquid-glass Dynamic Island containing the authentic AXS Labs logo.
 * Gently compresses on scroll while maintaining accessible touch target and smooth return-to-top.
 */
export function DynamicIsland() {
  const [scrolled, setScrolled] = useState(false);
  const { scrollToHash } = useSmoothScroll();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-x-0 top-3.5 z-50 flex justify-center px-16 sm:top-4">
      <button
        type="button"
        onClick={() => scrollToHash('#hero')}
        aria-label="AXS Labs — Return to top"
        className={cn(
          'pointer-events-auto liquid-glass-island group inline-flex items-center gap-2.5 rounded-full transition-all duration-300 ease-out active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-mauve focus-visible:ring-offset-2 focus-visible:ring-offset-ivory',
          scrolled
            ? 'px-3.5 py-1.5 sm:px-4 sm:py-2'
            : 'px-4 py-2 sm:px-5 sm:py-2.5 hover:scale-[1.02]'
        )}
      >
        <BrandLogo
          variant="light-on-dark"
          heightClass={scrolled ? 'h-5 sm:h-6' : 'h-6 sm:h-7'}
        />
        <span
          aria-hidden="true"
          className="hidden h-1.5 w-1.5 rounded-full bg-mauve/90 transition-transform duration-300 group-hover:scale-125 sm:inline-block"
        />
      </button>
    </div>
  );
}
