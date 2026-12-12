'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { PRICING_TABS } from '@/data/pages';
import { cn } from '@/lib/cn';

export function PricingTabsSection() {
  const [activeId, setActiveId] = useState<string>(PRICING_TABS[0].id);
  const currentTab = PRICING_TABS.find((t) => t.id === activeId) ?? PRICING_TABS[0];

  return (
    <div>
      {/* Category Tabs */}
      <div
        role="tablist"
        aria-label="Pricing divisions"
        className="flex flex-wrap justify-center gap-2"
      >
        {PRICING_TABS.map((tab) => {
          const active = tab.id === activeId;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveId(tab.id)}
              className={cn(
                'rounded-full px-5 py-2.5 text-xs font-semibold transition-all',
                active
                  ? 'bg-plum text-surface shadow-plum-glow'
                  : 'liquid-glass text-ink/85 hover:text-plum'
              )}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <p className="mt-6 text-center text-sm text-muted">{currentTab.subtitle}</p>

      {/* Blank Phase-2 Plan Cards */}
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {currentTab.plans.map((plan) => (
          <div
            key={plan.title}
            className="liquid-glass-mauve flex flex-col justify-between rounded-glass-lg p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-glass-hover"
          >
            <div>
              <span className="inline-block rounded-full bg-surface/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-plum">
                {plan.tier}
              </span>
              <h2 className="mt-4 font-display text-2xl font-semibold text-ink">{plan.title}</h2>

              <div className="mt-5 border-y border-white/60 py-4">
                <p className="font-display text-3xl font-semibold text-ink">{plan.price}</p>
                <p className="mt-1 text-xs text-muted">{plan.billingNote}</p>
              </div>

              <ul className="mt-5 space-y-2.5">
                {plan.slots.map((slot) => (
                  <li
                    key={slot}
                    className="rounded-xl border border-white/70 bg-surface/75 px-3.5 py-2.5 text-xs text-muted"
                  >
                    {slot}
                  </li>
                ))}
              </ul>
            </div>

            <Link href="/contact" className="btn-plum mt-8 w-full">
              <span>Request a Custom Proposal</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
