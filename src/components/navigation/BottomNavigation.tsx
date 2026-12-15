'use client';

import React, { useEffect, useState } from 'react';
import { BOTTOM_CAPSULE_ITEMS } from '@/data/homepage';
import { useSmoothScroll } from '@/components/motion/SmoothScrollProvider';
import { cn } from '@/lib/cn';

/**
 * Fixed bottom-left unified liquid-glass capsule containing:
 * 1. AXS Lync
 * 2. AXS Studio
 * 3. AXSessories
 * All three buttons live inside ONE shared translucent glass capsule.
 */
export function BottomNavigation() {
  const [activeId, setActiveId] = useState<string>('lync');
  const { scrollToHash } = useSmoothScroll();

  useEffect(() => {
    const onSync = (e: Event) => {
      const detail = (e as CustomEvent<string>).detail;
      if (detail) setActiveId(detail);
    };
    window.addEventListener('axs:select-ecosystem', onSync);
    return () => window.removeEventListener('axs:select-ecosystem', onSync);
  }, []);

  const handleClick = (id: string, target: string) => {
    setActiveId(id);
    window.dispatchEvent(new CustomEvent('axs:select-ecosystem', { detail: id }));
    scrollToHash(target);
  };

  return (
    <nav
      aria-label="AXS Ecosystem Quick Switcher"
      className="pointer-events-none fixed bottom-4 left-3 z-40 max-w-[calc(100vw-84px)] sm:bottom-6 sm:left-6 sm:max-w-none"
    >
      <div className="pointer-events-auto liquid-glass inline-flex items-center gap-0.5 rounded-full p-1 shadow-[0_18px_46px_-12px_rgba(41,38,43,0.18),inset_0_1px_0_rgba(255,255,255,0.88)] sm:gap-1 sm:p-1.5">
        {BOTTOM_CAPSULE_ITEMS.map((item) => {
          const isActive = activeId === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleClick(item.id, item.target)}
              aria-pressed={isActive}
              className={cn(
                'relative flex min-h-[42px] items-center justify-center rounded-full px-3 py-2 text-[11px] font-medium tracking-tight whitespace-nowrap transition-all duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-mauve sm:min-h-[44px] sm:px-4 sm:text-xs',
                isActive
                  ? 'liquid-glass-island text-ivory shadow-sm'
                  : 'text-charcoal/85 hover:bg-surface/70 hover:text-charcoal'
              )}
            >
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
