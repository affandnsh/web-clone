'use client';

import React, { useState } from 'react';
import {
  BarChart3,
  BookOpen,
  Compass,
  HeartHandshake,
  Settings2,
  ShoppingBag,
} from 'lucide-react';
import { HOMEPAGE_COPY } from '@/data/homepage';
import { RevealOnScroll } from '@/components/motion/RevealOnScroll';
import { cn } from '@/lib/cn';

const NODE_ICONS = {
  discovery: Compass,
  menus: BookOpen,
  ordering: ShoppingBag,
  relationships: HeartHandshake,
  operations: Settings2,
  intelligence: BarChart3,
};

export function IndustrySection() {
  const [activeId, setActiveId] = useState<string>('discovery');
  const activeNode =
    HOMEPAGE_COPY.industryShift.nodes.find((n) => n.id === activeId) ??
    HOMEPAGE_COPY.industryShift.nodes[0];

  return (
    <section
      id="industry-shift"
      className="relative border-y border-hairline/70 bg-beige/45 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Connected Elements Diagram */}
            <div className="order-2 lg:order-1 lg:col-span-6">
              <div className="liquid-glass-mauve relative rounded-glass-xl p-5 sm:p-7">
                <div className="flex items-center justify-between border-b border-white/55 pb-4">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-deep-mauve">
                    Connected Guest &amp; Operations Journey
                  </span>
                  <span className="text-[11px] font-medium text-muted">
                    6 Connected Touchpoints
                  </span>
                </div>

                <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {HOMEPAGE_COPY.industryShift.nodes.map((node, index) => {
                    const Icon =
                      NODE_ICONS[node.id as keyof typeof NODE_ICONS] ?? Compass;
                    const isSelected = node.id === activeId;
                    return (
                      <button
                        key={node.id}
                        type="button"
                        onClick={() => setActiveId(node.id)}
                        aria-pressed={isSelected}
                        className={cn(
                          'flex items-center gap-3 rounded-2xl border p-3.5 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-mauve',
                          isSelected
                            ? 'border-white bg-surface/95 shadow-glass'
                            : 'border-white/55 bg-surface/55 hover:bg-surface/80'
                        )}
                      >
                        <span
                          className={cn(
                            'flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors',
                            isSelected ? 'bg-plum text-ivory' : 'bg-beige text-plum'
                          )}
                        >
                          <Icon className="h-4 w-4" strokeWidth={1.75} />
                        </span>
                        <div className="min-w-0">
                          <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-deep-mauve">
                            0{index + 1}
                          </span>
                          <span className="block truncate font-display text-sm font-semibold text-charcoal">
                            {node.title}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Selected Connection Summary */}
                <div className="mt-4 rounded-2xl border border-white/75 bg-surface/85 p-4">
                  <div className="flex items-center justify-between">
                    <p className="font-display text-sm font-semibold text-charcoal">
                      {activeNode.title}
                    </p>
                    <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-deep-mauve">
                      Part of One Foundation
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted">
                    {activeNode.detail}
                  </p>
                </div>
              </div>
            </div>

            {/* Right Editorial Narrative */}
            <div className="order-1 lg:order-2 lg:col-span-6">
              <p className="eyebrow">{HOMEPAGE_COPY.industryShift.eyebrow}</p>
              <h2 className="editorial-h2 mt-3">{HOMEPAGE_COPY.industryShift.headline}</h2>

              <div className="mt-6 space-y-4 text-base leading-relaxed text-muted">
                {HOMEPAGE_COPY.industryShift.paragraphs.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className={
                      idx === HOMEPAGE_COPY.industryShift.paragraphs.length - 1
                        ? 'font-medium text-charcoal'
                        : undefined
                    }
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
