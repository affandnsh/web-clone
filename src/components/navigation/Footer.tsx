'use client';

import React from 'react';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { SITE } from '@/data/site';
import { HOMEPAGE_COPY, SIDE_NAV_ITEMS } from '@/data/homepage';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { useSmoothScroll } from '@/components/motion/SmoothScrollProvider';
import { useConsultation } from '@/components/ui/ConsultationModal';

export function Footer() {
  const { scrollToHash } = useSmoothScroll();
  const { openConsultation } = useConsultation();

  const handleNavClick = (id: string, sectionTarget?: string) => {
    if (id === 'contact') {
      openConsultation();
      return;
    }
    if (sectionTarget) {
      scrollToHash(sectionTarget);
      if (id === 'lync' || id === 'studio' || id === 'axsessories') {
        window.dispatchEvent(new CustomEvent('axs:select-ecosystem', { detail: id }));
      }
    }
  };

  return (
    <footer className="relative border-t border-hairline bg-beige/55 pb-28 pt-16 backdrop-blur-md sm:pb-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <button
              type="button"
              onClick={() => scrollToHash('#hero')}
              aria-label="AXS Labs — Return to top"
              className="inline-flex focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-mauve rounded-lg"
            >
              <BrandLogo variant="dark-on-light" heightClass="h-8" />
            </button>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              {HOMEPAGE_COPY.footerDescription}
            </p>

            {/* Verified Social Links */}
            <div className="mt-5 flex flex-wrap items-center gap-2.5 text-xs font-medium">
              <a
                href={SITE.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-hairline bg-surface/85 px-3.5 py-1.5 text-charcoal transition-colors hover:border-deep-mauve/50 hover:text-plum"
              >
                Instagram {SITE.contact.instagramHandle}
              </a>
              <a
                href={SITE.contact.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-hairline bg-surface/85 px-3.5 py-1.5 text-charcoal transition-colors hover:border-deep-mauve/50 hover:text-plum"
              >
                Facebook {SITE.contact.facebookHandle}
              </a>
            </div>
          </div>

          {/* Navigation Labels Column */}
          <div className="md:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-deep-mauve">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SIDE_NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleNavClick(item.id, item.sectionTarget)}
                    disabled={item.id === 'insights'}
                    className="inline-flex items-center gap-2 text-left text-charcoal/85 transition-colors hover:text-plum disabled:cursor-default disabled:opacity-60"
                  >
                    <span>{item.label}</span>
                    {item.status === 'future' && item.id !== 'contact' ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-ivory/80 px-2 py-0.5 text-[9px] font-medium uppercase tracking-[0.1em] text-muted">
                        <Clock className="h-2.5 w-2.5" strokeWidth={1.75} />
                        Phase 2
                      </span>
                    ) : null}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Verified Contact Details Column */}
          <div className="md:col-span-4">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-deep-mauve">
              Connect
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-charcoal/85">
              <li>
                <a
                  href={SITE.contact.mailtoUrl}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-plum"
                >
                  <Mail className="h-4 w-4 shrink-0 text-deep-mauve" strokeWidth={1.75} />
                  <span>{SITE.contact.emailPrimary}</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE.contact.telTeamUrl}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-plum"
                >
                  <Phone className="h-4 w-4 shrink-0 text-deep-mauve" strokeWidth={1.75} />
                  <span>{SITE.contact.teamPhoneDisplay}</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-xs leading-relaxed text-muted">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-deep-mauve" strokeWidth={1.75} />
                <span>{SITE.contact.address}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Legal Shortcuts */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-hairline pt-6 text-xs text-muted sm:flex-row sm:items-center">
          <p>Copyright © {new Date().getFullYear()} AXS Labs. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => scrollToHash('#legal')}
              className="transition-colors hover:text-charcoal"
            >
              Terms &amp; Conditions
            </button>
            <button
              type="button"
              onClick={() => scrollToHash('#legal')}
              className="transition-colors hover:text-charcoal"
            >
              Privacy Policy
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
