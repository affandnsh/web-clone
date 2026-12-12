'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronDown, Menu } from 'lucide-react';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { DirectoryOverlay } from './DirectoryOverlay';
import { DIRECTORY_ROUTES } from '@/data/site';
import { cn } from '@/lib/cn';

const lyncAnchors = DIRECTORY_ROUTES.find((r) => r.href === '/lync')?.anchors ?? [];
const studioAnchors = DIRECTORY_ROUTES.find((r) => r.href === '/studio')?.anchors ?? [];

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<'lync' | 'studio' | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpenDropdown(null);
  }, [pathname]);

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-40 transition-all duration-300',
          scrolled
            ? 'border-b border-white/60 bg-surface/75 py-2.5 shadow-[0_10px_30px_-14px_rgba(56,42,50,0.08)] backdrop-blur-xl'
            : 'bg-transparent py-4'
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Top-Left Master Directory Menu Trigger + Brand */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open full site directory"
              aria-expanded={menuOpen}
              className="flex h-10 w-10 items-center justify-center rounded-full liquid-glass text-ink transition-all hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-plum"
            >
              <Menu className="h-4 w-4" strokeWidth={1.75} />
            </button>
            <Link
              href="/"
              aria-label="AXS Labs Home"
              className="rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-plum"
            >
              <BrandLogo />
            </Link>
          </div>

          {/* Desktop Primary Navigation */}
          <nav aria-label="Primary Navigation" className="hidden items-center gap-1 lg:flex">
            <Link
              href="/"
              className={cn(
                'rounded-full px-3.5 py-2 text-xs font-medium transition-colors',
                pathname === '/'
                  ? 'bg-plum/10 text-plum'
                  : 'text-ink/80 hover:bg-surface/80 hover:text-ink'
              )}
            >
              Home
            </Link>

            {/* AXS Lync Prominent Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('lync')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <div className="flex items-center">
                <Link
                  href="/lync"
                  className={cn(
                    'inline-flex items-center gap-1 rounded-full px-4 py-2 text-xs font-semibold transition-all',
                    pathname.startsWith('/lync')
                      ? 'bg-plum text-surface shadow-plum-glow'
                      : 'liquid-glass-mauve text-plum hover:bg-plum hover:text-surface'
                  )}
                >
                  <span>AXS Lync</span>
                  <ChevronDown
                    className={cn(
                      'h-3.5 w-3.5 transition-transform duration-200',
                      openDropdown === 'lync' && 'rotate-180'
                    )}
                    strokeWidth={1.75}
                  />
                </Link>
              </div>
              {openDropdown === 'lync' ? (
                <div className="absolute left-0 top-full w-64 pt-2">
                  <div className="liquid-glass rounded-2xl p-2 shadow-glass-hover">
                    <Link
                      href="/lync"
                      onClick={() => setOpenDropdown(null)}
                      className="block rounded-xl px-3 py-2 text-xs font-semibold text-plum hover:bg-plum/10"
                    >
                      AXS Lync Overview →
                    </Link>
                    <div className="my-1 border-t border-hairline/70" />
                    {lyncAnchors.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setOpenDropdown(null)}
                        className="block rounded-xl px-3 py-1.5 text-xs text-ink/85 transition-colors hover:bg-surface hover:text-plum"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>

            {/* AXS Studio Prominent Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('studio')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <div className="flex items-center">
                <Link
                  href="/studio"
                  className={cn(
                    'inline-flex items-center gap-1 rounded-full px-4 py-2 text-xs font-semibold transition-all',
                    pathname.startsWith('/studio')
                      ? 'bg-plum text-surface shadow-plum-glow'
                      : 'liquid-glass-mauve text-plum hover:bg-plum hover:text-surface'
                  )}
                >
                  <span>AXS Studio</span>
                  <ChevronDown
                    className={cn(
                      'h-3.5 w-3.5 transition-transform duration-200',
                      openDropdown === 'studio' && 'rotate-180'
                    )}
                    strokeWidth={1.75}
                  />
                </Link>
              </div>
              {openDropdown === 'studio' ? (
                <div className="absolute left-0 top-full w-64 pt-2">
                  <div className="liquid-glass rounded-2xl p-2 shadow-glass-hover">
                    <Link
                      href="/studio"
                      onClick={() => setOpenDropdown(null)}
                      className="block rounded-xl px-3 py-2 text-xs font-semibold text-plum hover:bg-plum/10"
                    >
                      AXS Studio Overview →
                    </Link>
                    <div className="my-1 border-t border-hairline/70" />
                    {studioAnchors.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setOpenDropdown(null)}
                        className="block rounded-xl px-3 py-1.5 text-xs text-ink/85 transition-colors hover:bg-surface hover:text-plum"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>

            {[
              { label: 'AXSessories', href: '/axsessories' },
              { label: 'About', href: '/about' },
              { label: 'Insights', href: '/insights' },
              { label: 'Pricing', href: '/pricing' },
            ].map((item) => {
              const active = pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'rounded-full px-3.5 py-2 text-xs font-medium transition-colors',
                    active
                      ? 'bg-plum/10 text-plum'
                      : 'text-ink/80 hover:bg-surface/80 hover:text-ink'
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Primary CTA */}
          <div className="flex items-center gap-2">
            <Link href="/contact" className="btn-plum px-4 py-2 text-xs sm:px-5 sm:py-2.5">
              Book a Consultation
            </Link>
          </div>
        </div>
      </header>

      <DirectoryOverlay open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
