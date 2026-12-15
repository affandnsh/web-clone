'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, Bot, Nfc, Sparkles } from 'lucide-react';
import { HOMEPAGE_COPY } from '@/data/homepage';
import { RevealOnScroll } from '@/components/motion/RevealOnScroll';
import { cn } from '@/lib/cn';

const ENTITY_ICONS = {
  lync: Bot,
  studio: Sparkles,
  axsessories: Nfc,
} as const;

export function EcosystemSection() {
  return (
    <section id="ecosystem" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow justify-center">{HOMEPAGE_COPY.ecosystem.eyebrow}</p>
            <h2 className="editorial-h2 mt-3">{HOMEPAGE_COPY.ecosystem.headline}</h2>
            <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
              {HOMEPAGE_COPY.ecosystem.supportingText}
            </p>
          </div>

          {/* Unified Parent Architecture Header + Branching Connector */}
          <div className="mt-10 flex flex-col items-center">
            <div className="liquid-glass-island inline-flex items-center gap-2.5 rounded-full px-5 py-2.5 text-charcoal">
              <span className="h-2 w-2 rounded-full bg-sage" />
              <span className="font-display text-xs font-semibold uppercase tracking-[0.2em]">
                AXS Labs Ecosystem
              </span>
            </div>

            <svg
              aria-hidden="true"
              viewBox="0 0 900 64"
              className="hidden h-14 w-full max-w-4xl lg:block"
            >
              <path
                d="M450 0 V26 M450 26 C 240 26, 150 32, 150 64 M450 26 V64 M450 26 C 660 26, 750 32, 750 64"
                fill="none"
                stroke="#C9BDB5"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />
              <circle cx="450" cy="26" r="4" fill="#8E4A4D" />
            </svg>
            <div
              aria-hidden="true"
              className="my-3 h-7 w-px border-l border-dashed border-taupe-light lg:hidden"
            />
          </div>

          {/* Three Distinct Layered Glass Cards Linking to Dedicated Pages */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {HOMEPAGE_COPY.ecosystem.entities.map((entity) => {
              const Icon =
                ENTITY_ICONS[entity.id as keyof typeof ENTITY_ICONS] ?? Bot;

              const isDarkCard = entity.id === 'lync';
              const surfaceVariant = isDarkCard
                ? 'liquid-glass-dark text-ivory'
                : entity.id === 'studio'
                  ? 'liquid-glass-mauve text-charcoal'
                  : 'liquid-glass text-charcoal';

              return (
                <Link
                  key={entity.id}
                  href={entity.href}
                  className={cn(
                    'group relative flex flex-col justify-between rounded-glass-xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-glass-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-mauve focus-visible:ring-offset-4 focus-visible:ring-offset-ivory sm:p-8',
                    surfaceVariant
                  )}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={cn(
                          'inline-flex items-center gap-2 rounded-xl px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.15em]',
                          isDarkCard
                            ? 'bg-ivory/15 text-ivory'
                            : 'bg-deep-mauve text-ivory'
                        )}
                      >
                        <Icon className="h-3.5 w-3.5" strokeWidth={1.85} />
                        {entity.badge}
                      </span>

                      <span
                        className={cn(
                          'flex h-8 w-8 items-center justify-center rounded-full border transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5',
                          isDarkCard
                            ? 'border-ivory/25 bg-ivory/10 text-ivory'
                            : 'border-white/80 bg-surface/80 text-deep-mauve'
                        )}
                      >
                        <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} />
                      </span>
                    </div>

                    <h3
                      className={cn(
                        'mt-6 font-display text-2xl font-semibold tracking-tight sm:text-[1.75rem]',
                        isDarkCard ? 'text-ivory' : 'text-charcoal'
                      )}
                    >
                      {entity.name}
                    </h3>

                    <p
                      className={cn(
                        'mt-2 text-sm font-medium',
                        isDarkCard ? 'text-blush' : 'text-deep-mauve'
                      )}
                    >
                      {entity.positioning}
                    </p>

                    <p
                      className={cn(
                        'mt-4 text-sm leading-relaxed',
                        isDarkCard ? 'text-ivory/85' : 'text-muted'
                      )}
                    >
                      {entity.description}
                    </p>
                  </div>

                  <div
                    className={cn(
                      'mt-7 border-t pt-5',
                      isDarkCard ? 'border-ivory/15' : 'border-hairline'
                    )}
                  >
                    <ul className="space-y-2">
                      {entity.scope.map((point) => (
                        <li
                          key={point}
                          className={cn(
                            'flex items-center gap-2 text-xs font-medium',
                            isDarkCard ? 'text-ivory/90' : 'text-charcoal/85'
                          )}
                        >
                          <span
                            className={cn(
                              'h-1.5 w-1.5 rounded-full',
                              isDarkCard ? 'bg-blush' : 'bg-deep-mauve'
                            )}
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                    <div
                      className={cn(
                        'mt-5 inline-flex items-center gap-1.5 text-xs font-semibold',
                        isDarkCard ? 'text-blush' : 'text-deep-mauve'
                      )}
                    >
                      <span>Explore {entity.name}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.85} />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
