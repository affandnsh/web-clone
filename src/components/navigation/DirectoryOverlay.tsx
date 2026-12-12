'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, X } from 'lucide-react';
import { DIRECTORY_ROUTES, SITE } from '@/data/site';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { useSmoothScroll } from '@/components/motion/SmoothScrollProvider';
import { cn } from '@/lib/cn';

interface DirectoryOverlayProps {
  open: boolean;
  onClose: () => void;
}

export function DirectoryOverlay({ open, onClose }: DirectoryOverlayProps) {
  const pathname = usePathname();
  const { setScrollLocked } = useSmoothScroll();

  useEffect(() => {
    setScrollLocked(open);
    return () => setScrollLocked(false);
  }, [open, setScrollLocked]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="AXS Labs Master Directory"
      className="fixed inset-0 z-[70] flex flex-col bg-canvas/85 backdrop-blur-2xl"
    >
      <div className="pointer-events-none absolute -top-24 left-12 h-80 w-80 rounded-full ambient-orb-mauve" />
      <div className="pointer-events-none absolute bottom-12 right-12 h-96 w-96 rounded-full ambient-orb-beige" />

      <div className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between border-b border-hairline/80 px-5 py-4 sm:px-8">
        <Link href="/" onClick={onClose} className="focus-visible:outline-none">
          <BrandLogo showSubtitle />
        </Link>
        <div className="flex items-center gap-3">
          <Link href="/contact" onClick={onClose} className="btn-plum hidden sm:inline-flex">
            Book a Consultation
          </Link>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close directory menu"
            className="flex h-11 w-11 items-center justify-center rounded-full liquid-glass text-ink transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-plum"
          >
            <X className="h-5 w-5" strokeWidth={1.75} />
          </button>
        </div>
      </div>

      <div className="relative z-10 flex-1 overflow-y-auto px-5 py-8 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
            <p className="eyebrow">Master Site Directory · All Pages & Sections</p>
            <p className="text-xs text-muted">{SITE.contact.address}</p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {DIRECTORY_ROUTES.map((route) => {
              const isActive =
                route.href === '/' ? pathname === '/' : pathname.startsWith(route.href);
              return (
                <div
                  key={route.href}
                  className={cn(
                    'rounded-glass p-5 transition-all duration-300',
                    isActive ? 'liquid-glass-mauve' : 'liquid-glass hover:bg-surface/80'
                  )}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      {route.badge ? (
                        <span className="mb-1.5 inline-block rounded-full bg-plum/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-plum">
                          {route.badge}
                        </span>
                      ) : null}
                      <Link
                        href={route.href}
                        onClick={onClose}
                        className="group flex items-center gap-1.5 font-display text-lg font-semibold text-ink hover:text-plum"
                      >
                        <span>{route.title}</span>
                        <ArrowUpRight
                          className="h-4 w-4 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-plum"
                          strokeWidth={1.75}
                        />
                      </Link>
                    </div>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted">{route.description}</p>

                  {route.anchors && route.anchors.length > 0 ? (
                    <div className="mt-4 flex flex-wrap gap-1.5 border-t border-hairline/70 pt-3">
                      {route.anchors.map((anchor) => (
                        <Link
                          key={anchor.href}
                          href={anchor.href}
                          onClick={onClose}
                          className="rounded-full border border-hairline bg-surface/75 px-2.5 py-1 text-[11px] font-medium text-ink/85 transition-colors hover:border-plum/40 hover:bg-plum hover:text-surface"
                        >
                          {anchor.label}
                        </Link>
                      ))}
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
