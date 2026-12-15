'use client';

import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Clock, Menu, X } from 'lucide-react';
import { SIDE_NAV_ITEMS, type NavDestination } from '@/data/homepage';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { useSmoothScroll } from '@/components/motion/SmoothScrollProvider';
import { useConsultation } from '@/components/ui/ConsultationModal';
import { cn } from '@/lib/cn';

/**
 * Top-left floating menu trigger that opens a refined glass left-side navigation panel.
 * Displays all Phase 1 & Phase 2 navigation labels cleanly, marking future pages distinctly.
 */
export function SideNavigation() {
  const [open, setOpen] = useState(false);
  const [statusNote, setStatusNote] = useState<string | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const { scrollToHash, setScrollLocked } = useSmoothScroll();
  const { openConsultation } = useConsultation();

  useEffect(() => {
    setScrollLocked(open);
    return () => setScrollLocked(false);
  }, [open, setScrollLocked]);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as Node;
      if (
        panelRef.current &&
        !panelRef.current.contains(target) &&
        triggerRef.current &&
        !triggerRef.current.contains(target)
      ) {
        setOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('pointerdown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('pointerdown', onPointerDown);
    };
  }, [open]);

  const handleSelect = (item: NavDestination) => {
    if (item.id === 'contact') {
      setOpen(false);
      openConsultation();
      return;
    }

    if (item.id === 'insights') {
      setStatusNote(
        'Insights is scheduled for Phase 2. Explore our restaurant infrastructure story on the homepage below.'
      );
      return;
    }

    setStatusNote(null);
    setOpen(false);
    if (item.sectionTarget) {
      scrollToHash(item.sectionTarget);
      if (item.id === 'lync' || item.id === 'studio' || item.id === 'axsessories') {
        window.dispatchEvent(new CustomEvent('axs:select-ecosystem', { detail: item.id }));
      }
    }
  };

  return (
    <>
      <div className="fixed left-3.5 top-3.5 z-50 sm:left-6 sm:top-4">
        <button
          ref={triggerRef}
          type="button"
          onClick={() => {
            setStatusNote(null);
            setOpen((prev) => !prev);
          }}
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={open}
          aria-controls="axs-side-navigation"
          className="liquid-glass flex h-11 w-11 items-center justify-center rounded-full text-charcoal transition-all duration-300 hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-mauve focus-visible:ring-offset-2 focus-visible:ring-offset-ivory sm:h-11 sm:w-auto sm:gap-2 sm:px-4"
        >
          {open ? (
            <X className="h-4 w-4 text-charcoal" strokeWidth={1.85} />
          ) : (
            <Menu className="h-4 w-4 text-charcoal" strokeWidth={1.85} />
          )}
          <span className="hidden text-xs font-medium tracking-wide text-charcoal sm:inline">
            Menu
          </span>
        </button>
      </div>

      {/* Backdrop */}
      <div
        aria-hidden="true"
        className={cn(
          'fixed inset-0 z-[55] bg-charcoal/20 backdrop-blur-sm transition-opacity duration-300',
          open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        )}
      />

      {/* Left-Side Liquid Glass Panel */}
      <aside
        id="axs-side-navigation"
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Site Navigation"
        aria-hidden={!open}
        className={cn(
          'fixed bottom-3 left-3 top-3 z-[60] flex w-[calc(100vw-24px)] max-w-sm flex-col justify-between overflow-hidden rounded-glass-xl border border-white/75 bg-ivory/90 p-5 shadow-2xl backdrop-blur-2xl transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] sm:bottom-5 sm:left-5 sm:top-5 sm:p-6',
          open
            ? 'pointer-events-auto translate-x-0 opacity-100'
            : 'pointer-events-none -translate-x-8 opacity-0'
        )}
      >
        <div>
          {/* Top header */}
          <div className="flex items-center justify-between border-b border-hairline pb-4">
            <BrandLogo variant="dark-on-light" heightClass="h-6" />
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close navigation panel"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-hairline bg-surface/85 text-charcoal transition-colors hover:bg-charcoal hover:text-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-mauve"
            >
              <X className="h-4 w-4" strokeWidth={1.75} />
            </button>
          </div>

          <div className="mt-4 flex items-center justify-between">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-deep-mauve">
              Navigation · Phase 1
            </p>
            <span className="rounded-full bg-mauve/25 px-2.5 py-0.5 text-[10px] font-medium text-plum">
              Homepage Live
            </span>
          </div>

          {/* Nav items */}
          <nav aria-label="Main Menu" className="mt-4 space-y-1.5 overflow-y-auto pr-1">
            {SIDE_NAV_ITEMS.map((item) => {
              const isActive = item.status === 'active';
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item)}
                  aria-current={isActive ? 'page' : undefined}
                  className={cn(
                    'group flex w-full items-center justify-between rounded-2xl px-3.5 py-3 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-mauve',
                    isActive
                      ? 'liquid-glass-island text-ivory'
                      : 'border border-transparent bg-surface/55 text-charcoal hover:border-white/80 hover:bg-surface/90'
                  )}
                >
                  <div className="min-w-0 pr-3">
                    <div className="flex items-center gap-2">
                      <span className="font-display text-sm font-semibold tracking-tight">
                        {item.label}
                      </span>
                      {item.status === 'future' ? (
                        <span className="inline-flex items-center gap-1 rounded-full border border-hairline bg-beige/70 px-2 py-0.5 text-[9.5px] font-medium uppercase tracking-[0.12em] text-muted">
                          <Clock className="h-2.5 w-2.5" strokeWidth={1.75} />
                          Phase 2
                        </span>
                      ) : null}
                    </div>
                    <p
                      className={cn(
                        'mt-0.5 truncate text-[11px]',
                        isActive ? 'text-ivory/80' : 'text-muted'
                      )}
                    >
                      {item.subtitle}
                    </p>
                  </div>
                  <ArrowRight
                    className={cn(
                      'h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5',
                      isActive ? 'text-ivory' : 'text-deep-mauve'
                    )}
                    strokeWidth={1.75}
                  />
                </button>
              );
            })}
          </nav>

          {statusNote ? (
            <div
              role="status"
              className="mt-3 rounded-2xl border border-mauve/40 bg-mauve/15 px-3.5 py-2.5 text-xs leading-relaxed text-charcoal"
            >
              {statusNote}
            </div>
          ) : null}
        </div>

        {/* Bottom CTA inside Side Panel */}
        <div className="mt-4 border-t border-hairline pt-4">
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              openConsultation();
            }}
            className="btn-primary w-full py-3 text-xs"
          >
            <span>Let&apos;s Talk About Your Business</span>
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
          </button>
          <p className="mt-2.5 text-center text-[11px] text-muted">
            Digital Infrastructure &amp; Growth Partner for Restaurants
          </p>
        </div>
      </aside>
    </>
  );
}
