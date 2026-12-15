'use client';

import React, { useEffect, useState } from 'react';
import { Clock, Cpu, Nfc, Sparkles } from 'lucide-react';
import { HOMEPAGE_COPY } from '@/data/homepage';
import { RevealOnScroll } from '@/components/motion/RevealOnScroll';
import { cn } from '@/lib/cn';

const ENTITY_ICONS = {
  lync: Cpu,
  studio: Sparkles,
  axsessories: Nfc,
};

export function EcosystemSection() {
  const [selectedId, setSelectedId] = useState<string>('lync');

  useEffect(() => {
    const onSelect = (e: Event) => {
      const detail = (e as CustomEvent<string>).detail;
      if (detail) setSelectedId(detail);
    };
    window.addEventListener('axs:select-ecosystem', onSelect);
    return () => window.removeEventListener('axs:select-ecosystem', onSelect);
  }, []);

  const handleCardSelect = (id: string) => {
    setSelectedId(id);
    window.dispatchEvent(new CustomEvent('axs:select-ecosystem', { detail: id }));
  };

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
          <div className="mt-12 flex flex-col items-center">
            <div className="liquid-glass-island inline-flex items-center gap-3 rounded-full px-5 py-2.5 text-ivory">
              <span className="h-2 w-2 rounded-full bg-mauve" />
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
                stroke="#B9A5B5"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />
              <circle cx="450" cy="26" r="4" fill="#927D91" />
            </svg>
            <div
              aria-hidden="true"
              className="my-3 h-7 w-px border-l border-dashed border-mauve lg:hidden"
            />
          </div>

          {/* Three Distinct Identities Under One Parent Brand */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {HOMEPAGE_COPY.ecosystem.entities.map((entity) => {
              const Icon =
                ENTITY_ICONS[entity.id as keyof typeof ENTITY_ICONS] ?? Cpu;
              const isSelected = selectedId === entity.id;

              const surfaceVariant =
                entity.id === 'lync'
                  ? 'liquid-glass-dark text-ivory'
                  : entity.id === 'studio'
                    ? 'liquid-glass-mauve text-charcoal'
                    : 'liquid-glass text-charcoal';

              const isDarkCard = entity.id === 'lync';

              return (
                <article
                  key={entity.id}
                  onClick={() => handleCardSelect(entity.id)}
                  className={cn(
                    'group relative flex cursor-pointer flex-col justify-between rounded-glass-xl p-7 transition-all duration-300 sm:p-8',
                    surfaceVariant,
                    isSelected
                      ? '-translate-y-1 ring-2 ring-deep-mauve/55 shadow-glass-hover'
                      : 'hover:-translate-y-0.5 hover:shadow-glass-hover'
                  )}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={cn(
                          'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.15em]',
                          isDarkCard
                            ? 'bg-ivory/15 text-mauve'
                            : 'bg-plum text-ivory'
                        )}
                      >
                        <Icon className="h-3.5 w-3.5" strokeWidth={1.75} />
                        {entity.badge}
                      </span>

                      <span
                        className={cn(
                          'inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-medium',
                          isDarkCard
                            ? 'border border-ivory/20 text-ivory/75'
                            : 'border border-hairline bg-surface/75 text-muted'
                        )}
                      >
                        <Clock className="h-2.5 w-2.5" strokeWidth={1.75} />
                        Phase 2 Page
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
                        isDarkCard ? 'text-mauve' : 'text-deep-mauve'
                      )}
                    >
                      {entity.positioning}
                    </p>

                    <p
                      className={cn(
                        'mt-4 text-sm leading-relaxed',
                        isDarkCard ? 'text-ivory/80' : 'text-muted'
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
                              isDarkCard ? 'bg-mauve' : 'bg-deep-mauve'
                            )}
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
