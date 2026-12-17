'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Mail, MapPin, Phone, User } from 'lucide-react';
import { SITE } from '@/data/site';
import { SOCIAL_LINKS } from '@/config/socialLinks';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { cn } from '@/lib/cn';

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    </svg>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

const ECOSYSTEM_LINKS = [
  { label: 'AXS Lync', href: '/axs-lync' },
  { label: 'AXS Studio', href: '/axs-studio' },
  { label: 'AXSessories', href: '/axsessories' },
];

const INFRASTRUCTURE_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Insights', href: '/insights' },
];

const COMPANY_LINKS = [
  { label: 'About Us', href: '/about' },
  { label: 'Contact Us', href: '/contact' },
  { label: 'Legal & Policies', href: '/legal' },
];

const LEGAL_STRIP_LINKS = [
  { label: 'Refund & Payment Policy', href: '/legal#refund-payment-policy' },
  { label: 'Terms & Conditions', href: '/legal#terms-and-conditions' },
  { label: 'Privacy & Data Governance', href: '/legal#privacy-data-governance' },
  { label: 'Razorpay / MSME Standards', href: '/legal#razorpay-msme-standards' },
];

/**
 * Scroll-to-Reveal Parallax Footer (Global across all 10 routes).
 * Uses `fixed bottom-0 z-[5]` + ResizeObserver dynamic spacer beneath the elevated
 * `z-10` <main> curtain when the footer fits safely below the fixed top header,
 * and falls back to normal `relative z-10` flow on shorter screens or reduced motion.
 */
export function Footer() {
  const footerRef = useRef<HTMLElement | null>(null);
  const [footerHeight, setFooterHeight] = useState(0);
  const [useFixedCurtain, setUseFixedCurtain] = useState(false);

  useEffect(() => {
    const el = footerRef.current;
    if (!el) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const evaluateLayout = () => {
      const measuredHeight = el.offsetHeight;
      setFooterHeight(measuredHeight);
      if (motionQuery.matches) {
        setUseFixedCurtain(false);
        return;
      }
      const maxAllowedHeight = Math.min(window.innerHeight * 0.85, window.innerHeight - 92);
      setUseFixedCurtain(measuredHeight > 0 && measuredHeight <= maxAllowedHeight);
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

  return (
    <>
      {useFixedCurtain && footerHeight > 0 ? (
        <div
          aria-hidden="true"
          style={{ height: `${footerHeight}px` }}
          className="pointer-events-none relative z-0 w-full"
        />
      ) : null}

      <footer
        ref={footerRef}
        className={cn(
          'border-t border-[rgba(142,74,77,0.16)] bg-gradient-to-b from-[#EDE2DA] via-[#E9DFD6] to-[#E2D2CA] pb-[98px] pt-7 text-charcoal opacity-100 visible md:pb-[96px] md:pt-14',
          useFixedCurtain
            ? 'fixed bottom-0 left-0 right-0 z-[5]'
            : 'relative z-10 w-full'
        )}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* ZONE 1 — Top Multi-Column Row */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-12 md:gap-8">
            {/* Column 1: Brand Identity */}
            <div className="md:col-span-4">
              <Link
                href="/"
                aria-label="AXS Labs — Home"
                className="inline-flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-mauve"
              >
                <BrandLogo variant="dark-on-light" heightClass="h-7 md:h-8" />
                <span className="font-display text-base font-semibold tracking-tight text-charcoal md:text-lg">
                  AXS Labs
                </span>
              </Link>

              <p className="mt-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-deep-mauve md:mt-2.5 md:text-[10.5px]">
                FOUNDED BY AFFAN DANISH
              </p>

              <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-charcoal/85 md:mt-2.5 md:text-sm">
                Digital Infrastructure &amp; Growth Partner for Restaurants.
              </p>

              <div className="mt-2 flex items-start gap-2 text-[11px] leading-relaxed text-muted md:mt-3.5 md:text-xs">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-deep-mauve" strokeWidth={1.8} />
                <span>{SITE.contact.address}.</span>
              </div>
            </div>

            {/* Columns 2, 3, 4: Navigation & Direct Contact */}
            <div className="grid grid-cols-2 gap-x-5 gap-y-4 sm:grid-cols-3 md:col-span-8 md:gap-x-6 md:gap-y-7">
              {/* Column 2: Ecosystem */}
              <div>
                <h3 className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-deep-mauve md:text-[11px]">
                  Ecosystem
                </h3>
                <ul className="mt-2 space-y-1.5 text-[13px] md:mt-3.5 md:space-y-2.5 md:text-sm">
                  {ECOSYSTEM_LINKS.map((item) => (
                    <li key={item.href}>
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

              {/* Column 3: Infrastructure */}
              <div>
                <h3 className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-deep-mauve md:text-[11px]">
                  Infrastructure
                </h3>
                <ul className="mt-2 space-y-1.5 text-[13px] md:mt-3.5 md:space-y-2.5 md:text-sm">
                  {INFRASTRUCTURE_LINKS.map((item) => (
                    <li key={item.href}>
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

              {/* Column 4: Company & Direct Contact */}
              <div className="col-span-2 sm:col-span-1">
                <h3 className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-deep-mauve md:text-[11px]">
                  Company
                </h3>
                <div className="mt-2 grid grid-cols-2 gap-x-5 sm:block md:mt-3.5">
                  <ul className="space-y-1.5 text-[13px] md:space-y-2.5 md:text-sm">
                    {COMPANY_LINKS.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          className="text-charcoal/85 transition-colors hover:text-deep-mauve"
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <ul className="space-y-2 text-xs sm:mt-2.5">
                    <li>
                      <a
                        href={SITE.contact.telTeamUrl}
                        className="inline-flex items-center gap-1.5 font-medium text-charcoal/90 transition-colors hover:text-deep-mauve"
                      >
                        <Phone className="h-3.5 w-3.5 shrink-0 text-deep-mauve" strokeWidth={1.8} />
                        <span>{SITE.contact.teamPhoneDisplay}</span>
                      </a>
                    </li>
                    <li>
                      <a
                        href={SITE.contact.telFounderUrl}
                        className="inline-flex items-center gap-1.5 font-medium text-charcoal/90 transition-colors hover:text-deep-mauve"
                      >
                        <User className="h-3.5 w-3.5 shrink-0 text-deep-mauve" strokeWidth={1.8} />
                        <span>{SITE.contact.founderPhoneDisplay}</span>
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* ZONE 2 — Full-Width Hairline Divider */}
          <hr className="my-5 border-0 border-t border-[rgba(142,74,77,0.18)] md:my-8" />

          {/* ZONE 3 — Centered Bottom Stack */}
          <div className="flex flex-col items-center text-center">
            {/* 4 Circular Social & Agency Contact Buttons */}
            <div className="flex items-center justify-center gap-3.5">
              <a
                href={SOCIAL_LINKS.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp with AXS Labs"
                title="WhatsApp"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[rgba(142,74,77,0.3)] bg-ivory/60 text-deep-mauve shadow-sm backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-deep-mauve hover:bg-deep-mauve hover:text-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-mauve"
              >
                <WhatsAppIcon className="h-[18px] w-[18px]" />
              </a>

              <a
                href={SOCIAL_LINKS.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="AXS Labs Facebook Page"
                title="Facebook"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[rgba(142,74,77,0.3)] bg-ivory/60 text-deep-mauve shadow-sm backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-deep-mauve hover:bg-deep-mauve hover:text-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-mauve"
              >
                <FacebookIcon className="h-[18px] w-[18px]" />
              </a>

              <a
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="AXS Labs Instagram Page"
                title="Instagram"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[rgba(142,74,77,0.3)] bg-ivory/60 text-deep-mauve shadow-sm backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-deep-mauve hover:bg-deep-mauve hover:text-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-mauve"
              >
                <InstagramIcon className="h-[18px] w-[18px]" />
              </a>

              <a
                href={SOCIAL_LINKS.email}
                aria-label={`Email ${SITE.contact.emailPrimary}`}
                title="Email"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[rgba(142,74,77,0.3)] bg-ivory/60 text-deep-mauve shadow-sm backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-deep-mauve hover:bg-deep-mauve hover:text-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-mauve"
              >
                <Mail className="h-[18px] w-[18px]" strokeWidth={1.8} />
              </a>
            </div>

            {/* Legal & Compliance Hyperlinks Row */}
            <nav
              aria-label="Legal and Compliance Links"
              className="mt-4 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-[11px] font-medium text-charcoal/85 md:mt-5 md:gap-x-2.5 md:text-xs"
            >
              {LEGAL_STRIP_LINKS.map((item, idx) => (
                <React.Fragment key={item.href}>
                  {idx > 0 ? (
                    <span aria-hidden="true" className="text-deep-mauve/55">
                      •
                    </span>
                  ) : null}
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-deep-mauve hover:underline underline-offset-4"
                  >
                    {item.label}
                  </Link>
                </React.Fragment>
              ))}
            </nav>

            {/* Copyright Line */}
            <p className="mt-2.5 text-[11px] text-muted md:mt-3 md:text-xs">
              © 2026 AXS Labs. Founded by Affan Danish. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
