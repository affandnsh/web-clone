'use client';

import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import type { FAQItem } from '@/data/faqs';
import { cn } from '@/lib/cn';

interface FAQAccordionProps {
  items: FAQItem[];
  eyebrow?: string;
  heading?: string;
  description?: string;
  id?: string;
}

export function FAQAccordion({
  items,
  eyebrow = 'FREQUENTLY ASKED QUESTIONS',
  heading = 'Clear Answers Before You Begin.',
  description,
  id = 'faq',
}: FAQAccordionProps) {
  // First FAQ item is expanded by default on page load; strictly single-open
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleItem = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section id={id} className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <p className="eyebrow">{eyebrow}</p>
          <h2 className="editorial-h2 mt-3">{heading}</h2>
          {description ? (
            <p className="mt-3 text-base leading-relaxed text-muted">{description}</p>
          ) : null}
        </div>

        <div className="liquid-glass overflow-hidden rounded-glass-lg divide-y divide-hairline">
          {items.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-trigger-${item.id}`;

            return (
              <div
                key={item.id}
                className={cn(
                  'transition-colors duration-200',
                  isOpen ? 'bg-surface/75' : 'hover:bg-blush/15'
                )}
              >
                <h3 className="m-0">
                  <button
                    id={buttonId}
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
                        'flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-hairline bg-surface/85 text-deep-mauve transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]',
                        isOpen && 'rotate-45 border-deep-mauve/30 bg-deep-mauve text-ivory'
                      )}
                    >
                      <Plus className="h-4 w-4" strokeWidth={1.75} />
                    </span>
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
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
      </div>
    </section>
  );
}
