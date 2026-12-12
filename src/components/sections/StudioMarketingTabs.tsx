'use client';

import React, { useState } from 'react';
import { Check, Info } from 'lucide-react';
import { STUDIO_DATA } from '@/data/pages';
import { cn } from '@/lib/cn';

export function StudioMarketingTabs() {
  const [activeId, setActiveId] = useState(STUDIO_DATA.marketingChannels[0].id);
  const current =
    STUDIO_DATA.marketingChannels.find((c) => c.id === activeId) ??
    STUDIO_DATA.marketingChannels[0];

  return (
    <div className="mt-10">
      <div className="flex flex-wrap gap-2">
        {STUDIO_DATA.marketingChannels.map((channel) => (
          <button
            key={channel.id}
            type="button"
            onClick={() => setActiveId(channel.id)}
            className={cn(
              'rounded-full px-4 py-2 text-xs font-medium transition-all',
              activeId === channel.id
                ? 'bg-plum text-surface shadow-plum-glow'
                : 'liquid-glass text-ink/85 hover:text-plum'
            )}
          >
            {channel.tab}
          </button>
        ))}
      </div>

      <div className="liquid-glass-mauve mt-6 rounded-glass-lg p-6 sm:p-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-plum">
              {current.tab}
            </span>
            <h3 className="mt-2 font-display text-2xl font-semibold text-ink">{current.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              {current.description}
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-white/75 bg-surface/80 p-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-plum">
                Key Execution Scope
              </p>
              <ul className="mt-3 space-y-2.5">
                {current.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2.5 text-sm text-ink/85">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-plum" strokeWidth={1.8} />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-6 flex items-start gap-2.5 rounded-2xl border border-hairline bg-surface/75 px-4 py-3 text-xs text-muted">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-plum" strokeWidth={1.75} />
          <p>
            Commercial clarity: Meta &amp; Google advertising budgets, offline printing, creator /
            influencer fees, and third-party media costs are agreed separately with the client.
          </p>
        </div>
      </div>
    </div>
  );
}
