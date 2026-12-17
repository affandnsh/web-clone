'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  ArrowRight,
  Bot,
  CalendarCheck,
  Compass,
  FileText,
  Headset,
  Layers,
  Nfc,
  ShieldCheck,
  Sparkles,
  User,
  X,
} from 'lucide-react';
import { ALL_NAV_ROUTES, SITE, type NavIconKey } from '@/data/site';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { useSmoothScroll } from '@/components/motion/SmoothScrollProvider';
import { cn } from '@/lib/cn';

function NavRouteIcon({ icon, active }: { icon: NavIconKey; active: boolean }) {
  if (icon === 'logo') {
    return (
      <span
        className={cn(
          'flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-colors',
          active
            ? 'border-white/30 bg-ivory/95'
            : 'border-white/75 bg-surface/90'
        )}
      >
        <img
          src="/axs-labs-logo.png"
          alt=""
          width={802}
          height={311}
          className="h-3.5 w-auto object-contain brightness-[0.4] contrast-[1.2]"
        />
      </span>
    );
  }

  const iconClass = cn(
    'h-4 w-4 transition-colors',
    active ? 'text-ivory' : 'text-deep-mauve'
  );

  const badgeClass = cn(
    'flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-colors',
    active
      ? 'border-white/25 bg-ivory/15'
      : 'border-white/75 bg-blush/35'
  );

  const IconMap = {
    user: User,
    bot: Bot,
    sparkles: Sparkles,
    nfc: Nfc,
    layers: Layers,
    'file-text': FileText,
    compass: Compass,
    'shield-check': ShieldCheck,
    headset: Headset,
  } as const;

  const Icon = IconMap[icon];

  return (
    <span className={badgeClass}>
      <Icon className={iconClass} strokeWidth={1.8} />
    </span>
  );
}

/**
 * Fixed 3-element mobile-first global Top Bar:
 * 1. Top-Left: Asymmetric 2-line hamburger button (top longer, bottom shorter) opening 10-route Liquid Glass drawer
 * 2. Top-Centre: Floating Liquid Dynamic Island with authentic AXS Labs logo
 * 3. Top-Right: "Book Consultation" CTA opening WhatsApp demo link
 */
export function TopNavigation() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const { setScrollLocked, scrollToHash } = useSmoothScroll();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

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

  const isRouteActive = (href: string) => {
    if (href === '/') return pathname === '/';
    if (href === '/axs-lync') return pathname === '/axs-lync' || pathname === '/lync';
    if (href === '/axs-studio') return pathname === '/axs-studio' || pathname === '/studio';
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-3 z-40 px-3 sm:top-4 sm:px-6">
        <div className="mx-auto grid max-w-7xl grid-cols-[1fr_auto_1fr] items-center gap-2">
          {/* 1. Top-Left: Asymmetric 2-Line Hamburger Menu Button */}
          <div className="justify-self-start">
            <button
              ref={triggerRef}
              type="button"
              onClick={() => setOpen((prev) => !prev)}
              aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={open}
              aria-controls="axs-side-navigation"
              className="pointer-events-auto liquid-glass-island flex h-11 min-w-[44px] items-center justify-center gap-2.5 rounded-full px-3 text-charcoal transition-all duration-300 hover:scale-[1.03] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-mauve focus-visible:ring-offset-2 focus-visible:ring-offset-ivory sm:px-4"
            >
              <span
                aria-hidden="true"
                className="relative flex h-3.5 w-[18px] flex-col items-start justify-center gap-[5px]"
              >
                <span
                  className={cn(
                    'block h-[1.8px] rounded-full bg-charcoal transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]',
                    open
                      ? 'w-[18px] translate-y-[3.4px] rotate-45'
                      : 'w-[18px]'
                  )}
                />
                <span
                  className={cn(
                    'block h-[1.8px] rounded-full bg-deep-mauve transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]',
                    open
                      ? 'w-[18px] -translate-y-[3.4px] -rotate-45 bg-charcoal'
                      : 'w-[12px]'
                  )}
                />
              </span>
              <span className="hidden text-xs font-medium tracking-wide text-charcoal md:inline">
                Menu
              </span>
            </button>
          </div>

          {/* 2. Top-Centre: Floating Liquid Dynamic Island */}
          <div className="justify-self-center">
            {pathname === '/' ? (
              <button
                type="button"
                onClick={() => scrollToHash('#hero')}
                aria-label="AXS Labs — Return to top"
                className={cn(
                  'pointer-events-auto liquid-glass-island group inline-flex min-h-[44px] items-center gap-2 rounded-full transition-all duration-300 ease-out active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-mauve focus-visible:ring-offset-2 focus-visible:ring-offset-ivory',
                  scrolled
                    ? 'px-3.5 py-1.5 sm:px-4'
                    : 'px-4 py-1.5 hover:scale-[1.02] sm:px-5'
                )}
              >
                <BrandLogo
                  variant="dark-on-light"
                  heightClass={scrolled ? 'h-5 sm:h-6' : 'h-6 sm:h-7'}
                />
                <span
                  aria-hidden="true"
                  className="hidden h-1.5 w-1.5 rounded-full bg-sage transition-transform duration-300 group-hover:scale-125 sm:inline-block"
                />
              </button>
            ) : (
              <Link
                href="/"
                aria-label="AXS Labs — Go to Home"
                className={cn(
                  'pointer-events-auto liquid-glass-island group inline-flex min-h-[44px] items-center gap-2 rounded-full transition-all duration-300 ease-out active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-mauve focus-visible:ring-offset-2 focus-visible:ring-offset-ivory',
                  scrolled
                    ? 'px-3.5 py-1.5 sm:px-4'
                    : 'px-4 py-1.5 hover:scale-[1.02] sm:px-5'
                )}
              >
                <BrandLogo
                  variant="dark-on-light"
                  heightClass={scrolled ? 'h-5 sm:h-6' : 'h-6 sm:h-7'}
                />
                <span
                  aria-hidden="true"
                  className="hidden h-1.5 w-1.5 rounded-full bg-sage transition-transform duration-300 group-hover:scale-125 sm:inline-block"
                />
              </Link>
            )}
          </div>

          {/* 3. Top-Right: Book Consultation CTA Button */}
          <div className="justify-self-end">
            <a
              href={SITE.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Book Consultation on WhatsApp"
              className="pointer-events-auto inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-white/35 bg-gradient-to-br from-deep-mauve to-soft-mauve px-3 py-2 text-[11.5px] font-medium text-ivory shadow-mauve-glow transition-all duration-300 hover:-translate-y-0.5 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-mauve focus-visible:ring-offset-2 focus-visible:ring-offset-ivory sm:px-4 sm:text-xs"
            >
              <CalendarCheck className="h-3.5 w-3.5 shrink-0" strokeWidth={1.85} />
              <span className="hidden min-[400px]:inline whitespace-nowrap">
                Book Consultation
              </span>
              <span className="min-[400px]:hidden whitespace-nowrap">Book</span>
            </a>
          </div>
        </div>
      </header>

      {/* Backdrop */}
      <div
        aria-hidden="true"
        className={cn(
          'fixed inset-0 z-[55] bg-charcoal/25 backdrop-blur-sm transition-opacity duration-300',
          open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        )}
      />

      {/* Slide-out Liquid Glass Navigation Drawer (All 10 Pages) */}
      <aside
        id="axs-side-navigation"
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="AXS Labs Navigation"
        aria-hidden={!open}
        className={cn(
          'fixed left-3 top-3 z-[60] flex max-h-[calc(100dvh-24px)] w-[calc(100vw-24px)] max-w-sm flex-col overflow-hidden rounded-glass-xl border border-white/80 bg-ivory/94 p-4 shadow-2xl backdrop-blur-xl transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] sm:left-5 sm:top-5 sm:max-h-[calc(100dvh-40px)] sm:p-6',
          open
            ? 'pointer-events-auto translate-x-0 opacity-100'
            : 'pointer-events-none -translate-x-8 opacity-0'
        )}
      >
        {/* Drawer Header (shrink-0) */}
        <div className="shrink-0">
          <div className="flex items-center justify-between border-b border-hairline pb-3.5">
            <Link
              href="/"
              onClick={() => setOpen(false)}
              className="inline-flex items-center rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-mauve"
            >
              <BrandLogo variant="dark-on-light" heightClass="h-6" />
            </Link>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close navigation panel"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-hairline bg-surface/90 text-charcoal transition-colors hover:bg-deep-mauve hover:text-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-mauve"
            >
              <X className="h-4 w-4" strokeWidth={1.85} />
            </button>
          </div>

          <div className="mt-3 flex items-center justify-between pb-2">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-deep-mauve">
              AXS Ecosystem Directory
            </p>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/75 bg-surface/75 px-2.5 py-0.5 text-[10px] font-medium text-charcoal">
              <span className="h-1.5 w-1.5 rounded-full bg-sage" />
              10 Pages
            </span>
          </div>
        </div>

        {/* Scrollable 10 Navigation Links */}
        <nav
          aria-label="Main Menu"
          data-lenis-prevent
          data-lenis-prevent-wheel
          data-lenis-prevent-touch
          onWheel={(e) => e.stopPropagation()}
          onTouchMove={(e) => e.stopPropagation()}
          style={{ WebkitOverflowScrolling: 'touch' }}
          className="axs-drawer-scroll mt-1 flex-1 min-h-0 space-y-1.5 overflow-y-auto overscroll-contain touch-pan-y pr-1.5 pb-1"
        >
            {ALL_NAV_ROUTES.map((item) => {
              const active = isRouteActive(item.href);
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'group flex min-h-[52px] w-full items-center justify-between rounded-2xl px-3 py-2.5 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-mauve',
                    active
                      ? 'liquid-glass-pill-active'
                      : 'border border-white/60 bg-surface/65 text-charcoal hover:border-white/90 hover:bg-surface/95'
                  )}
                >
                  <div className="flex min-w-0 items-center gap-3 pr-2">
                    <NavRouteIcon icon={item.icon} active={active} />
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-display text-sm font-semibold tracking-tight">
                          {item.label}
                        </span>
                        {item.badge ? (
                          <span
                            className={cn(
                              'rounded-full px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.12em]',
                              active
                                ? 'bg-ivory/20 text-ivory'
                                : 'bg-blush/45 text-deep-mauve'
                            )}
                          >
                            {item.badge}
                          </span>
                        ) : null}
                      </div>
                      <p
                        className={cn(
                          'mt-0.5 truncate text-[11px]',
                          active ? 'text-ivory/85' : 'text-muted'
                        )}
                      >
                        {item.subtitle}
                      </p>
                    </div>
                  </div>
                  <ArrowRight
                    className={cn(
                      'h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5',
                      active ? 'text-ivory' : 'text-deep-mauve'
                    )}
                    strokeWidth={1.8}
                  />
                </Link>
              );
            })}
        </nav>

        {/* Drawer Footer CTA (shrink-0) */}
        <div className="mt-3 shrink-0 border-t border-hairline pt-3.5">
          <a
            href={SITE.contact.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="btn-primary w-full py-3 text-xs"
          >
            <span>Book Consultation on WhatsApp</span>
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.8} />
          </a>
          <p className="mt-2 text-center text-[10.5px] text-muted">
            Digital Infrastructure &amp; Growth Partner for Restaurants
          </p>
        </div>
      </aside>
    </>
  );
}
