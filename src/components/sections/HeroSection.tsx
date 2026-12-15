'use client';

import React, { useState } from 'react';
import {
  ArrowRight,
  CalendarCheck,
  ChefHat,
  MessageSquare,
  ShoppingBag,
  Sparkles,
} from 'lucide-react';
import { HOMEPAGE_COPY } from '@/data/homepage';
import { SITE } from '@/data/site';
import { useSmoothScroll } from '@/components/motion/SmoothScrollProvider';
import { cn } from '@/lib/cn';

const KITCHEN_STAGES = [
  { id: 'new', label: 'New', count: '02', note: 'Direct Web & QR orders awaiting kitchen accept' },
  { id: 'accepted', label: 'Accepted', count: '03', note: 'Routed cleanly to kitchen & counter queue' },
  { id: 'preparing', label: 'Preparing', count: '04', note: 'Live prep tracking synced with guest status' },
  { id: 'ready', label: 'Ready', count: '01', note: 'Pickup & WhatsApp ready-alert triggered' },
] as const;

export function HeroSection() {
  const [activeStage, setActiveStage] = useState<string>('new');
  const { scrollToHash } = useSmoothScroll();

  const currentStage =
    KITCHEN_STAGES.find((s) => s.id === activeStage) ?? KITCHEN_STAGES[0];

  return (
    <section
      id="hero"
      className="relative overflow-hidden pb-14 pt-12 sm:pb-20 sm:pt-16 lg:pb-24 lg:pt-20"
    >
      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Editorial Column */}
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-white/80 bg-surface/70 px-3.5 py-1.5 shadow-sm backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-sage" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-charcoal">
              {HOMEPAGE_COPY.hero.brandIdentifier}
            </span>
          </div>

          <h1 className="editorial-h1 mt-5">{HOMEPAGE_COPY.hero.headline}</h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            {HOMEPAGE_COPY.hero.supportingText}
          </p>

          <p className="mt-3 text-xs font-semibold uppercase tracking-[0.16em] text-deep-mauve">
            {HOMEPAGE_COPY.hero.secondaryLine}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
            <a
              href={SITE.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary w-full sm:w-auto"
            >
              <span>{HOMEPAGE_COPY.hero.primaryCta}</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
            </a>

            <button
              type="button"
              onClick={() => scrollToHash('#ecosystem')}
              className="btn-secondary w-full sm:w-auto"
            >
              {HOMEPAGE_COPY.hero.secondaryCta}
            </button>
          </div>
        </div>

        {/* Right Liquid Glass Live Operations Preview (Inspired by AXS Dashboard UI) */}
        <div className="lg:col-span-6">
          <div className="liquid-glass-mauve relative rounded-glass-xl p-4 sm:p-6">
            {/* Top Welcome & Live Botanical Status Pill */}
            <div className="rounded-2xl border border-white/80 bg-surface/75 p-4 shadow-sm sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-deep-mauve">
                    Unified Restaurant Infrastructure
                  </p>
                  <p className="mt-1 font-display text-base font-semibold text-charcoal sm:text-lg">
                    Connected Floor &amp; Digital Telemetry
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/85 bg-ivory/90 px-3 py-1 text-[11px] font-medium text-charcoal shadow-sm">
                  <span className="h-2 w-2 rounded-full bg-sage" />
                  <span>Live • Synced</span>
                </span>
              </div>

              {/* 3 Soft-Tinted Rounded-Square Metric Cards */}
              <div className="mt-4 grid grid-cols-3 gap-2.5 sm:gap-3">
                <div className="rounded-2xl border border-white/80 bg-ivory/85 p-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-sage/25 text-charcoal">
                    <ShoppingBag className="h-4 w-4" strokeWidth={1.75} />
                  </span>
                  <p className="mt-2.5 text-[10.5px] font-medium text-muted">Direct Orders</p>
                  <p className="mt-0.5 font-display text-xs font-semibold text-charcoal sm:text-sm">
                    0% Fee Flow
                  </p>
                </div>

                <div className="rounded-2xl border border-white/80 bg-ivory/85 p-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-dusty-blush/25 text-deep-mauve">
                    <CalendarCheck className="h-4 w-4" strokeWidth={1.75} />
                  </span>
                  <p className="mt-2.5 text-[10.5px] font-medium text-muted">Reservations</p>
                  <p className="mt-0.5 font-display text-xs font-semibold text-charcoal sm:text-sm">
                    Table Sync
                  </p>
                </div>

                <div className="rounded-2xl border border-white/80 bg-ivory/85 p-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-mauve/25 text-plum">
                    <MessageSquare className="h-4 w-4" strokeWidth={1.75} />
                  </span>
                  <p className="mt-2.5 text-[10.5px] font-medium text-muted">WhatsApp AI</p>
                  <p className="mt-0.5 font-display text-xs font-semibold text-charcoal sm:text-sm">
                    24/7 Host
                  </p>
                </div>
              </div>
            </div>

            {/* Kitchen Now + Order Channel Split Row */}
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-12">
              {/* Kitchen Flow Interactive Card */}
              <div className="rounded-2xl border border-white/80 bg-surface/75 p-4 shadow-sm sm:col-span-7">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blush/50 text-deep-mauve">
                      <ChefHat className="h-3.5 w-3.5" strokeWidth={1.8} />
                    </span>
                    <span className="font-display text-xs font-semibold text-charcoal">
                      Kitchen Flow
                    </span>
                  </div>
                  <span className="rounded-full border border-hairline bg-ivory/80 px-2.5 py-0.5 text-[10px] font-medium text-muted">
                    Order Stages
                  </span>
                </div>

                <div className="mt-3 grid grid-cols-4 gap-1.5">
                  {KITCHEN_STAGES.map((stage) => {
                    const selected = stage.id === activeStage;
                    return (
                      <button
                        key={stage.id}
                        type="button"
                        onClick={() => setActiveStage(stage.id)}
                        aria-pressed={selected}
                        className={cn(
                          'rounded-xl border px-1.5 py-2 text-center transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-mauve',
                          selected
                            ? 'border-deep-mauve/40 bg-gradient-to-b from-soft-mauve/20 to-dusty-blush/25 shadow-sm'
                            : 'border-white/75 bg-ivory/75 hover:bg-surface'
                        )}
                      >
                        <span className="block font-display text-xs font-semibold text-charcoal sm:text-sm">
                          {stage.count}
                        </span>
                        <span className="mt-0.5 block truncate text-[10px] font-medium text-muted">
                          {stage.label}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <p className="mt-2.5 text-[11px] leading-snug text-muted">
                  {currentStage.note}
                </p>
              </div>

              {/* Channel & AI Sync Card */}
              <div className="flex flex-col justify-between rounded-2xl border border-white/80 bg-surface/75 p-4 shadow-sm sm:col-span-5">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-display text-xs font-semibold text-charcoal">
                      Channel Mix
                    </span>
                    <Sparkles className="h-3.5 w-3.5 text-deep-mauve" strokeWidth={1.8} />
                  </div>
                  <div className="mt-3 space-y-2 text-[11px]">
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-1.5 text-charcoal/85">
                        <span className="h-1.5 w-1.5 rounded-full bg-soft-mauve" />
                        Dine-in QR/NFC
                      </span>
                      <span className="font-semibold text-charcoal">Direct</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-1.5 text-charcoal/85">
                        <span className="h-1.5 w-1.5 rounded-full bg-deep-mauve" />
                        Web Takeaway
                      </span>
                      <span className="font-semibold text-charcoal">Owned</span>
                    </div>
                  </div>
                </div>

                <div className="mt-3 rounded-xl border border-deep-mauve/20 bg-gradient-to-r from-deep-mauve/10 to-soft-mauve/15 px-3 py-2 text-[10.5px] font-medium text-deep-mauve">
                  CRM &amp; WhatsApp connected
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
