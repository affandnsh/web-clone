'use client';

import React, { useState } from 'react';
import { CheckCircle2, MessageSquare, ShoppingBag, Users } from 'lucide-react';
import { cn } from '@/lib/cn';

const MODES = [
  {
    id: 'orders',
    label: 'Direct Orders',
    icon: ShoppingBag,
    title: 'Direct Ordering Queue',
    meta: 'Settlement: Client Gateway',
    rows: [
      { id: '#AX-204', item: 'Smoked Garlic Naan + Kosha Mangsho', tag: 'Direct Web · Paid' },
      { id: '#AX-205', item: 'Artisan Cold Brew + Croissant Box', tag: 'Table QR #07 · Ready' },
      { id: '#AX-206', item: 'Family Biryani Platter (Pickup 8:15 PM)', tag: 'WhatsApp Link · Prep' },
    ],
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp AI',
    icon: MessageSquare,
    title: 'Guest Assistant Flow',
    meta: 'Response Time: Instant',
    rows: [
      { id: 'Guest', item: '“Do you have a table for 4 at 8:30 PM tonight?”', tag: 'Inbound Query' },
      { id: 'AI Flow', item: '“Yes — 8:30 PM indoor & terrace slots are open. Confirm?”', tag: 'Automated Reply' },
      { id: 'Action', item: 'Reservation logged + Menu link delivered', tag: 'Synced to CRM' },
    ],
  },
  {
    id: 'crm',
    label: 'CRM Retention',
    icon: Users,
    title: 'Consent-Based Segments',
    meta: 'Systematic Follow-Up',
    rows: [
      { id: 'VIP Cohort', item: 'Frequent Weekend Diners · Early Menu Preview', tag: 'Active Journey' },
      { id: '45d Quiet', item: 'Configured Win-Back Invitation Ready', tag: 'Automated Check-In' },
      { id: 'Milestones', item: 'Birthday & Anniversary Opt-In Greetings', tag: 'Scheduled' },
    ],
  },
];

export function HeroEcosystemPreview() {
  const [modeId, setModeId] = useState('orders');
  const activeMode = MODES.find((m) => m.id === modeId) ?? MODES[0];

  return (
    <div className="relative mx-auto w-full max-w-xl">
      {/* Ambient Light Orbs behind glass */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-8 -top-10 h-56 w-56 rounded-full ambient-orb-mauve"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 -left-8 h-56 w-56 rounded-full ambient-orb-beige"
      />

      {/* Main Liquid Glass Console */}
      <div className="liquid-glass relative rounded-glass-lg p-5 sm:p-6">
        {/* Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline/80 pb-4">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-plum" />
            <span className="font-display text-xs font-semibold uppercase tracking-[0.15em] text-ink">
              AXS Connected Console
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {MODES.map((m) => {
              const Icon = m.icon;
              const selected = m.id === modeId;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setModeId(m.id)}
                  className={cn(
                    'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-medium transition-all',
                    selected
                      ? 'bg-plum text-surface shadow-plum-glow'
                      : 'border border-hairline bg-surface/80 text-muted hover:text-ink'
                  )}
                >
                  <Icon className="h-3 w-3" strokeWidth={1.75} />
                  <span>{m.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Module Content */}
        <div className="mt-5">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-base font-semibold text-ink">{activeMode.title}</h2>
            <span className="rounded-full bg-mauve/25 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-plum">
              {activeMode.meta}
            </span>
          </div>

          <div className="mt-4 space-y-2.5">
            {activeMode.rows.map((row) => (
              <div
                key={row.id}
                className="flex flex-col justify-between gap-1.5 rounded-2xl border border-white/70 bg-surface/75 px-4 py-3 sm:flex-row sm:items-center"
              >
                <div className="min-w-0">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-plum">
                    {row.id}
                  </span>
                  <p className="truncate text-xs font-medium text-ink sm:text-sm">{row.item}</p>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1 self-start rounded-full border border-hairline bg-canvas px-2.5 py-1 text-[10px] font-medium text-muted sm:self-auto">
                  <CheckCircle2 className="h-3 w-3 text-plum" strokeWidth={1.75} />
                  {row.tag}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom SVG Connector Strip */}
        <div className="mt-5 flex items-center justify-between rounded-2xl border border-white/60 bg-plum/95 px-4 py-3 text-surface">
          <div>
            <p className="text-[10px] uppercase tracking-[0.16em] text-mauve">Unified Architecture</p>
            <p className="mt-0.5 text-xs font-medium text-surface/90">
              AXS Lync Operations ↔ AXS Studio Retention
            </p>
          </div>
          <svg width="72" height="22" viewBox="0 0 72 22" fill="none" aria-hidden="true">
            <path
              d="M4 11H68"
              stroke="#B9A5B5"
              strokeWidth="1.5"
              strokeDasharray="3 3"
              strokeLinecap="round"
            />
            <circle cx="8" cy="11" r="4" fill="#FCF9F6" />
            <circle cx="36" cy="11" r="3.5" fill="#B9A5B5" />
            <circle cx="64" cy="11" r="4" fill="#FCF9F6" />
          </svg>
        </div>
      </div>
    </div>
  );
}
