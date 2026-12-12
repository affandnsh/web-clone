import React from 'react';
import Link from 'next/link';
import { FOOTER_COLUMNS, SITE } from '@/data/site';
import { BrandLogo } from '@/components/ui/BrandLogo';

export function Footer() {
  return (
    <footer className="relative border-t border-hairline bg-recessed/70 pb-28 pt-14 backdrop-blur-md lg:pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Brand */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex">
              <BrandLogo showSubtitle />
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">{SITE.shortTagline}</p>
            <p className="mt-4 text-xs leading-relaxed text-ink/80">{SITE.contact.address}</p>
            <div className="mt-4 flex flex-wrap items-center gap-3 text-xs font-medium">
              <a
                href={SITE.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-hairline bg-surface/75 px-3 py-1.5 text-ink transition-colors hover:border-plum/40 hover:text-plum"
              >
                Instagram {SITE.contact.instagramHandle}
              </a>
              <a
                href={SITE.contact.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-hairline bg-surface/75 px-3 py-1.5 text-ink transition-colors hover:border-plum/40 hover:text-plum"
              >
                Facebook {SITE.contact.facebookHandle}
              </a>
            </div>
          </div>

          {/* Column 2: Company */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-plum">Company</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {FOOTER_COLUMNS.company.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-ink/80 transition-colors hover:text-plum"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Solutions */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-plum">
              Solutions
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {FOOTER_COLUMNS.solutions.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-ink/80 transition-colors hover:text-plum"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: AXS Lync */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-plum">AXS Lync</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {FOOTER_COLUMNS.lync.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-ink/80 transition-colors hover:text-plum"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 5: AXS Studio */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-plum">
              AXS Studio
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {FOOTER_COLUMNS.studio.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-ink/80 transition-colors hover:text-plum"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-hairline pt-6 text-xs text-muted sm:flex-row sm:items-center">
          <p>Copyright © AXS Labs.</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link href="/privacy-policy" className="transition-colors hover:text-plum">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="transition-colors hover:text-plum">
              Terms &amp; Conditions
            </Link>
            <Link href="/cookie-policy" className="transition-colors hover:text-plum">
              Cookie Policy
            </Link>
            <Link href="/disclaimer" className="transition-colors hover:text-plum">
              Disclaimer
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
