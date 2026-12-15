'use client';

import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { HOMEPAGE_COPY } from '@/data/homepage';
import { RevealOnScroll } from '@/components/motion/RevealOnScroll';
import { cn } from '@/lib/cn';

/**
 * SECTION 11 — FAQ
 * Animated glass accordion:
 * - First item expanded by default
 * - Only one question expanded at a time
 */
export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleItem = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      id="faq"
      className="relative border-y border-hairline/70 bg-beige/35 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="mb-10 max-w-2xl">
            <p className="eyebrow">{HOMEPAGE_COPY.faq.eyebrow}</p>
            <h2 className="editorial-h2 mt-3">{HOMEPAGE_COPY.faq.headline}</h2>
          </div>

          <div className="liquid-glass overflow-hidden rounded-glass-xl divide-y divide-hairline/80">
            {HOMEPAGE_COPY.faq.items.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `axs-faq-panel-${item.id}`;
              const triggerId = `axs-faq-trigger-${item.id}`;

              return (
                <div
                  key={item.id}
                  className={cn(
                    'transition-colors duration-200',
                    isOpen ? 'bg-surface/75' : 'hover:bg-mauve/10'
                  )}
                >
                  <h3 className="m-0">
                    <button
                      id={triggerId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleItem(idx)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-deep-mauve sm:px-7 sm:py-6"
                    >
                      <span className="font-display text-base font-medium leading-snug text-charcoal sm:text-[17px]">
                        {item.question}
                      </span>
                      <span
                        aria-hidden="true"
                        className={cn(
                          'flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-hairline bg-surface/85 text-charcoal transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]',
                          isOpen && 'rotate-45 border-plum/30 bg-plum text-ivory'
                        )}
                      >
                        <Plus className="h-4 w-4" strokeWidth={1.75} />
                      </span>
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={triggerId}
                    data-open={isOpen ? 'true' : 'false'}
                    className="faq-panel"
                  >
                    <div className="faq-panel-inner">
                      <p className="faq-answer-copy px-5 pb-6 pr-12 text-sm leading-relaxed text-muted sm:px-7 sm:text-[15px]">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
