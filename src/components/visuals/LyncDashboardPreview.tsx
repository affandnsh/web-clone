'use client';

import React, { useState } from 'react';
import { QrCode, Smartphone, Terminal } from 'lucide-react';
import { cn } from '@/lib/cn';

const PANELS = [
  {
    id: 'ordering',
    label: 'Direct Ordering',
    icon: Smartphone,
    headline: 'Direct Checkout → Client Payment Gateway',
    cards: [
      { label: 'Channel', value: 'Owned Website + Mobile Menu' },
      { label: 'Order Routing', value: 'Live KOT / Kitchen Queue' },
      { label: 'Settlement', value: 'Direct to Client Bank / Gateway' },
    ],
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp AI',
    icon: Terminal,
    headline: '24/7 Hospitality Assistant & Staff Handoff',
    cards: [
      { label: 'Menu & Timings', value: 'Instant Verified Answers' },
      { label: 'Reservations', value: 'Guided Party Size & Slot Capture' },
      { label: 'Escalation', value: 'Direct Alert to Floor Manager' },
    ],
  },
  {
    id: 'table',
    label: 'QR / NFC Dining',
    icon: QrCode,
    headline: 'Zero-App Tabletop Menu & Review Flow',
    cards: [
      { label: 'Entry Point', value: 'Table QR / NFC Standee Tap' },
      { label: 'Menu Format', value: 'Filterable HTML + Modifiers' },
      { label: 'Post-Meal', value: 'Direct Review & CRM Opt-In' },
    ],
  },
];

export function LyncDashboardPreview() {
  const [active, setActive] = useState('ordering');
  const current = PANELS.find((p) => p.id === active) ?? PANELS[0];

  return (
    <div className="liquid-glass-mauve rounded-glass-lg p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/50 pb-4">
        <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-plum">
          AXS Lync · Interactive Preview
        </span>
        <div className="flex flex-wrap gap-1.5">
          {PANELS.map((panel) => {
            const Icon = panel.icon;
            return (
              <button
                key={panel.id}
                type="button"
                onClick={() => setActive(panel.id)}
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-medium transition-all',
                  active === panel.id
                    ? 'bg-plum text-surface shadow-plum-glow'
                    : 'border border-white/70 bg-surface/75 text-ink hover:text-plum'
                )}
              >
                <Icon className="h-3 w-3" strokeWidth={1.75} />
                <span>{panel.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-5">
        <p className="font-display text-base font-semibold text-ink sm:text-lg">
          {current.headline}
        </p>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {current.cards.map((c) => (
            <div
              key={c.label}
              className="rounded-2xl border border-white/75 bg-surface/80 p-4"
            >
              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
                {c.label}
              </p>
              <p className="mt-1.5 font-display text-sm font-semibold text-ink">{c.value}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
