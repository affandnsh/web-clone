'use client';

import React, { useState } from 'react';
import { STUDIO_DATA } from '@/data/pages';
import { cn } from '@/lib/cn';

export function StudioCrmPreview() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const active = STUDIO_DATA.crmSegments[selectedIdx] ?? STUDIO_DATA.crmSegments[0];

  return (
    <div className="liquid-glass rounded-glass-lg p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-4">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-plum">
            AXS Studio · CRM Segment Explorer
          </p>
          <p className="mt-0.5 font-display text-base font-semibold text-ink">
            Consent-Based Customer Cohorts
          </p>
        </div>
        <span className="rounded-full bg-plum px-3 py-1 text-[10px] font-medium text-surface">
          Live Intelligence Model
        </span>
      </div>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {STUDIO_DATA.crmSegments.map((seg, idx) => (
          <button
            key={seg.name}
            type="button"
            onClick={() => setSelectedIdx(idx)}
            className={cn(
              'rounded-full px-3 py-1.5 text-xs font-medium transition-all',
              selectedIdx === idx
                ? 'bg-plum text-surface shadow-plum-glow'
                : 'border border-hairline bg-surface/80 text-ink/80 hover:border-plum/30 hover:text-plum'
            )}
          >
            {seg.name}
          </button>
        ))}
      </div>

      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="rounded-2xl border border-hairline bg-surface/85 p-4">
          <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
            Qualification Signal
          </p>
          <p className="mt-1.5 font-display text-sm font-semibold text-ink">{active.criteria}</p>
        </div>
        <div className="rounded-2xl border border-mauve/40 bg-mauve/20 p-4">
          <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-plum">
            Recommended Journey
          </p>
          <p className="mt-1.5 font-display text-sm font-semibold text-ink">{active.action}</p>
        </div>
      </div>
    </div>
  );
}
