'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Mail, MapPin, MessageCircle, Phone, User } from 'lucide-react';
import { ALL_NAV_ROUTES, SITE } from '@/data/site';
import { HOMEPAGE_COPY } from '@/data/homepage';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { cn } from '@/lib/cn';

/**
 * Curtain / Parallax Reveal Footer.
 * Sticks beneath the rounded z-10 main page curtain on larger viewports,
 * and gracefully falls back to normal document flow on compact mobile screens
 * or when `prefers-reduced-motion: reduce` is enabled so nothing ever clips.
 */
export function Footer() {
  const footerRef = useRef<HTMLElement | null>(null);
  const [enableParallax, setEnableParallax] = useState(false);

  useEffect(() => {
    const el = footerRef.current;
    if (!el) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const evaluateLayout = () => {
      if (motionQuery.matches) {
        setEnableParallax(false);
        return;
      }
      const fitsViewport = el.offsetHeight <= window.innerHeight - 24;
      setEnableParallax(fitsViewport);
    };

    evaluateLayout();

    const observer = new ResizeObserver(evaluateLayout);
    observer.observe(el);
    window.addEventListener('resize', evaluateLayout, { passive: true });
    motionQuery.addEventListener('change', evaluateLayout);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', evaluateLayout);
      motionQuery.removeEventListener('change', evaluateLayout);
    };
  }, []);

  const primaryLinks = ALL_NAV_ROUTES.slice(0, 5);
  const secondaryLinks = ALL_NAV_ROUTES.slice(5, 10);

  return (
    <footer
      ref={footerRef}
      className={cn(
        'border-t border-hairline bg-gradient-to-b from-[#EDE1D8] via-[#E9DBD2] to-[#E3D1C9] pb-[112px] pt-14 text-charcoal sm:pt-16',
        enableParallax ? 'sticky bottom-0 z-[1]' : 'relative z-10'
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-4">
            <Link
              href="/"
              aria-label="AXS Labs — Home"
              className="inline-flex rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-mauve"
            >
              <BrandLogo variant="dark-on-light" heightClass="h-8" />
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              {HOMEPAGE_COPY.footerDescription}
            </p>

            {/* Verified Social Links */}
            <div className="mt-5 flex flex-wrap items-center gap-2 text-xs font-medium">
              <a
                href={SITE.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/75 bg-surface/80 px-3.5 py-1.5 text-charcoal transition-colors hover:border-deep-mauve/45 hover:text-deep-mauve"
              >
                Instagram {SITE.contact.instagramHandle}
              </a>
              <a
                href={SITE.contact.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/75 bg-surface/80 px-3.5 py-1.5 text-charcoal transition-colors hover:border-deep-mauve/45 hover:text-deep-mauve"
              >
                Facebook {SITE.contact.facebookHandle}
              </a>
            </div>
          </div>

          {/* All 10 Navigation Links */}
          <div className="grid grid-cols-2 gap-6 md:col-span-4">
            <div>
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-deep-mauve">
                Ecosystem
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {primaryLinks.map((item) => (
                  <li key={item.id}>
                    <Link
                      href={item.href}
                      className="text-charcoal/85 transition-colors hover:text-deep-mauve"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-deep-mauve">
                Company
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {secondaryLinks.map((item) => (
                  <li key={item.id}>
                    <Link
                      href={item.href}
                      className="text-charcoal/85 transition-colors hover:text-deep-mauve"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Verified Contact Details */}
          <div className="md:col-span-4">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-deep-mauve">
              Connect
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-charcoal/90">
              <li>
                <a
                  href={SITE.contact.telTeamUrl}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-deep-mauve"
                >
                  <Phone className="h-4 w-4 shrink-0 text-deep-mauve" strokeWidth={1.8} />
                  <span>Enterprise Line: {SITE.contact.teamPhoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE.contact.telFounderUrl}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-deep-mauve"
                >
                  <User className="h-4 w-4 shrink-0 text-deep-mauve" strokeWidth={1.8} />
                  <span>
                    Founder ({SITE.contact.founderName}): {SITE.contact.founderPhoneDisplay}
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={SITE.contact.mailtoUrl}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-deep-mauve"
                >
                  <Mail className="h-4 w-4 shrink-0 text-deep-mauve" strokeWidth={1.8} />
                  <span>{SITE.contact.emailPrimary}</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-deep-mauve"
                >
                  <MessageCircle className="h-4 w-4 shrink-0 text-deep-mauve" strokeWidth={1.8} />
                  <span>Book a Demo on WhatsApp</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-xs leading-relaxed text-muted">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-deep-mauve" strokeWidth={1.8} />
                <span>{SITE.contact.address}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Legal Links */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-taupe-light/60 pt-6 text-xs text-muted sm:flex-row sm:items-center">
          <p>© 2026 AXS Labs. Founded by Affan Danish. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/legal" className="transition-colors hover:text-charcoal">
              Legal &amp; Policies
            </Link>
            <Link href="/terms-and-conditions" className="transition-colors hover:text-charcoal">
              Terms &amp; Conditions
            </Link>
            <Link href="/privacy-policy" className="transition-colors hover:text-charcoal">
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
