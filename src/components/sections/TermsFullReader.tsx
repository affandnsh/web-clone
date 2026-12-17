'use client';

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { TERMS_LEGAL_FOLDERS } from '@/data/legal';
import { cn } from '@/lib/cn';

export function TermsFullReader() {
  const [expanded, setExpanded] = useState(true);

  return (
    <section className="mt-12">
      <div className="liquid-glass overflow-hidden rounded-glass-lg">
        <button
          type="button"
          aria-expanded={expanded}
          onClick={() => setExpanded((prev) => !prev)}
          className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-surface/65 sm:px-8"
        >
          <div>
            <p className="eyebrow">FULL READABLE TEXT</p>
            <h2 className="mt-1 font-display text-xl font-semibold text-ink sm:text-2xl">
              Complete Verbatim Policy Documentation
            </h2>
          </div>
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-deep-mauve text-ivory">
            <ChevronDown
              className={cn('h-4 w-4 transition-transform duration-300', expanded && 'rotate-180')}
              strokeWidth={1.75}
            />
          </span>
        </button>

        {expanded ? (
          <div className="space-y-10 border-t border-hairline px-6 py-8 sm:px-8">
            {TERMS_LEGAL_FOLDERS.map((folder) => (
              <div key={folder.id} className="space-y-5">
                <div className="border-b border-hairline pb-3">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-deep-mauve">
                    {folder.tabLabel}
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-semibold text-ink">
                    {folder.title}
                  </h3>
                </div>

                {folder.cards.map((card) => (
                  <div
                    key={card.cardTitle}
                    className="rounded-2xl border border-hairline bg-surface/75 p-5 sm:p-6"
                  >
                    <h4 className="font-display text-lg font-semibold text-ink">
                      {card.cardTitle}
                    </h4>
                    {card.subtitle ? (
                      <p className="mt-1 text-xs font-medium text-muted">{card.subtitle}</p>
                    ) : null}

                    <div className="mt-4 space-y-3.5">
                      {card.clauses.map((clause, idx) => (
                        <div key={idx}>
                          {clause.heading ? (
                            <p className="text-sm font-semibold text-ink">{clause.heading}</p>
                          ) : null}
                          <p className="mt-1 text-sm leading-relaxed text-muted">{clause.body}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
