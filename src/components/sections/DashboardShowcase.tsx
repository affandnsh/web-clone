'use client';

import React, { useState } from 'react';
import {
  Activity,
  Bot,
  CalendarCheck,
  CheckCircle2,
  ChefHat,
  Heart,
  LayoutDashboard,
  MessageSquare,
  PhoneCall,
  ShoppingBag,
  Sparkles,
  Users,
  Wallet,
} from 'lucide-react';
import { HOMEPAGE_COPY } from '@/data/homepage';
import { RevealOnScroll } from '@/components/motion/RevealOnScroll';
import { cn } from '@/lib/cn';

const EXPERIENCE_TABS = [
  {
    id: 'dashboard',
    label: 'Centralised Dashboard',
    icon: LayoutDashboard,
    caption:
      'Live operational visibility — orders, kitchen queue, guest attention items, and WhatsApp AI usage in one calm glass view.',
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp AI Host',
    icon: MessageSquare,
    caption:
      'Automated reservation capture, instant mobile menu links, direct ordering routing, and floor-staff handoff.',
  },
  {
    id: 'menu-crm',
    label: 'Digital Menu & Guest CRM',
    icon: ShoppingBag,
    caption:
      'Mobile-first digital menu paired with consent-based guest preference & repeat order memory.',
  },
] as const;

export function DashboardShowcase() {
  const [activeTab, setActiveTab] =
    useState<(typeof EXPERIENCE_TABS)[number]['id']>('dashboard');

  const currentTab =
    EXPERIENCE_TABS.find((t) => t.id === activeTab) ?? EXPERIENCE_TABS[0];

  return (
    <section id="inside-axs-experience" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="mx-auto max-w-3xl text-center">
            <p className="eyebrow justify-center">{HOMEPAGE_COPY.experience.eyebrow}</p>
            <h2 className="editorial-h2 mt-3">{HOMEPAGE_COPY.experience.headline}</h2>
            <div className="mt-4 space-y-2 text-base leading-relaxed text-muted">
              {HOMEPAGE_COPY.experience.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </div>

          {/* Mobile-Swipeable / Centered Tab Switcher */}
          <div className="no-scrollbar mt-9 flex items-center justify-start gap-2 overflow-x-auto pb-1 sm:justify-center">
            {EXPERIENCE_TABS.map((tab) => {
              const Icon = tab.icon;
              const selected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  aria-pressed={selected}
                  className={cn(
                    'inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-xs font-medium whitespace-nowrap transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-mauve',
                    selected
                      ? 'liquid-glass-pill-active'
                      : 'liquid-glass text-charcoal/85 hover:bg-surface/90 hover:text-charcoal'
                  )}
                >
                  <Icon className="h-3.5 w-3.5" strokeWidth={1.8} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Showcase Stage */}
          <div className="liquid-glass-mauve mt-5 overflow-hidden rounded-glass-xl p-3.5 sm:p-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 px-1.5 pt-1">
              <p className="text-xs font-medium text-charcoal">{currentTab.caption}</p>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/80 bg-surface/85 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-deep-mauve">
                <span className="h-1.5 w-1.5 rounded-full bg-sage" />
                Live Architecture View
              </span>
            </div>

            {activeTab === 'dashboard' ? (
              <div className="space-y-3.5">
                {/* Top Welcome + 3 Metric Tiles */}
                <div className="grid grid-cols-1 gap-3.5 rounded-2xl border border-white/80 bg-surface/80 p-4 shadow-sm lg:grid-cols-12 lg:p-5">
                  <div className="flex flex-col justify-between lg:col-span-5">
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-deep-mauve">
                        Operations Overview
                      </p>
                      <h3 className="mt-1 font-display text-lg font-semibold text-charcoal sm:text-xl">
                        Good evening, Partner Outlet
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-muted">
                        Verified direct payments, table bookings, and WhatsApp AI activity synced in one view.
                      </p>
                    </div>
                    <div className="mt-3 inline-flex w-fit items-center gap-1.5 rounded-full border border-hairline bg-ivory/90 px-3 py-1 text-[11px] font-medium text-charcoal">
                      <span className="h-2 w-2 rounded-full bg-sage" />
                      <span>Live • Synced automatically</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 lg:col-span-7">
                    <div className="rounded-2xl border border-white/80 bg-ivory/85 p-3.5">
                      <div className="flex items-center gap-2">
                        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-sage/25 text-charcoal">
                          <Wallet className="h-3.5 w-3.5" strokeWidth={1.75} />
                        </span>
                        <span className="text-[11px] font-medium text-muted">Direct Takings</span>
                      </div>
                      <p className="mt-3 font-display text-lg font-semibold text-charcoal">
                        Direct Gateway
                      </p>
                      <p className="mt-0.5 text-[11px] text-muted">Settled straight to outlet</p>
                    </div>

                    <div className="rounded-2xl border border-white/80 bg-ivory/85 p-3.5">
                      <div className="flex items-center gap-2">
                        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-dusty-blush/25 text-deep-mauve">
                          <ShoppingBag className="h-3.5 w-3.5" strokeWidth={1.75} />
                        </span>
                        <span className="text-[11px] font-medium text-muted">Orders Flow</span>
                      </div>
                      <p className="mt-3 font-display text-lg font-semibold text-charcoal">
                        Dine-in &amp; Pickup
                      </p>
                      <p className="mt-0.5 text-[11px] text-muted">Paid &amp; counter split</p>
                    </div>

                    <div className="rounded-2xl border border-white/80 bg-ivory/85 p-3.5">
                      <div className="flex items-center gap-2">
                        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-mauve/25 text-plum">
                          <CalendarCheck className="h-3.5 w-3.5" strokeWidth={1.75} />
                        </span>
                        <span className="text-[11px] font-medium text-muted">Bookings Today</span>
                      </div>
                      <p className="mt-3 font-display text-lg font-semibold text-charcoal">
                        Table Slots
                      </p>
                      <p className="mt-0.5 text-[11px] text-muted">Confirmed via WhatsApp &amp; Web</p>
                    </div>
                  </div>
                </div>

                {/* Middle Grid: Kitchen Now + Needs Attention + Guest & AI Sync */}
                <div className="grid grid-cols-1 gap-3.5 md:grid-cols-12">
                  {/* Kitchen Now */}
                  <div className="rounded-2xl border border-white/80 bg-surface/80 p-4 shadow-sm md:col-span-5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blush/50 text-deep-mauve">
                          <ChefHat className="h-3.5 w-3.5" strokeWidth={1.8} />
                        </span>
                        <div>
                          <p className="font-display text-sm font-semibold text-charcoal">
                            Kitchen now
                          </p>
                          <p className="text-[10.5px] text-muted">Paid orders at each step</p>
                        </div>
                      </div>
                      <span className="rounded-full border border-hairline bg-ivory px-2.5 py-0.5 text-[10px] font-medium text-charcoal">
                        Kitchen
                      </span>
                    </div>

                    <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-beige">
                      <div className="h-full w-3/5 rounded-full bg-gradient-to-r from-soft-mauve to-deep-mauve" />
                    </div>

                    <div className="mt-3 grid grid-cols-4 gap-2 text-center">
                      {[
                        { label: 'New', count: '1' },
                        { label: 'Accepted', count: '1' },
                        { label: 'Preparing', count: '2' },
                        { label: 'Ready', count: '1' },
                      ].map((step) => (
                        <div
                          key={step.label}
                          className="rounded-xl border border-hairline/70 bg-ivory/85 px-2 py-2.5"
                        >
                          <p className="font-display text-base font-semibold text-charcoal">
                            {step.count}
                          </p>
                          <p className="text-[10px] text-muted">{step.label}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Needs Attention */}
                  <div className="rounded-2xl border border-white/80 bg-surface/80 p-4 shadow-sm md:col-span-4">
                    <div className="flex items-center gap-2">
                      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-dusty-blush/25 text-deep-mauve">
                        <Activity className="h-3.5 w-3.5" strokeWidth={1.8} />
                      </span>
                      <div>
                        <p className="font-display text-sm font-semibold text-charcoal">
                          Needs attention
                        </p>
                        <p className="text-[10.5px] text-muted">Actionable floor items</p>
                      </div>
                    </div>

                    <div className="mt-3 space-y-2 text-xs">
                      <div className="flex items-center justify-between rounded-xl border border-hairline/70 bg-ivory/85 px-3 py-2">
                        <span className="flex items-center gap-2 text-charcoal">
                          <PhoneCall className="h-3.5 w-3.5 text-deep-mauve" />
                          Pay-at-counter confirmations
                        </span>
                        <span className="font-semibold text-deep-mauve">Active</span>
                      </div>
                      <div className="flex items-center justify-between rounded-xl border border-hairline/70 bg-ivory/85 px-3 py-2">
                        <span className="flex items-center gap-2 text-charcoal">
                          <Heart className="h-3.5 w-3.5 text-soft-mauve" />
                          Guest feedback follow-ups
                        </span>
                        <span className="font-semibold text-charcoal">CRM</span>
                      </div>
                    </div>
                  </div>

                  {/* AI Usage & Guests */}
                  <div className="flex flex-col justify-between rounded-2xl border border-white/80 bg-surface/80 p-4 shadow-sm md:col-span-3">
                    <div className="flex items-center gap-2">
                      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-sage/25 text-charcoal">
                        <Bot className="h-3.5 w-3.5" strokeWidth={1.8} />
                      </span>
                      <div>
                        <p className="font-display text-sm font-semibold text-charcoal">
                          AI &amp; WhatsApp
                        </p>
                        <p className="text-[10.5px] text-muted">Automated guest replies</p>
                      </div>
                    </div>

                    <div className="mt-3 rounded-xl border border-hairline/70 bg-ivory/85 p-3">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-deep-mauve">
                        Connected Memory
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-muted">
                        Menu links, booking slots &amp; review triggers synced automatically.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ) : null}

            {activeTab === 'whatsapp' ? (
              <div className="rounded-2xl border border-white/80 bg-surface/85 p-4 sm:p-6">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                  <div className="rounded-2xl border border-hairline bg-ivory/90 p-4">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-deep-mauve">
                      01 · Guest Message
                    </span>
                    <p className="mt-2.5 text-sm font-medium leading-relaxed text-charcoal">
                      &ldquo;Hi, can I see your dinner menu and reserve a table for 4 at 8:30 PM?&rdquo;
                    </p>
                  </div>
                  <div className="rounded-2xl border border-hairline bg-beige/45 p-4">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-deep-mauve">
                      02 · AI WhatsApp Host
                    </span>
                    <p className="mt-2.5 text-sm leading-relaxed text-charcoal/90">
                      Sends your structured mobile menu link immediately, confirms dietary notes, and captures the 8:30 PM slot.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-white/25 bg-gradient-to-br from-plum to-deep-mauve p-4 text-ivory">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-blush">
                      03 · Floor &amp; CRM Sync
                    </span>
                    <p className="mt-2.5 text-sm leading-relaxed text-ivory/90">
                      Logs booking directly to your dashboard and escalates to staff only when special host care is requested.
                    </p>
                  </div>
                </div>
              </div>
            ) : null}

            {activeTab === 'menu-crm' ? (
              <div className="grid grid-cols-1 gap-4 rounded-2xl border border-white/80 bg-surface/85 p-4 sm:p-6 md:grid-cols-12">
                <div className="space-y-3 md:col-span-7">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-deep-mauve">
                    Mobile Digital Menu &amp; Table Ordering
                  </p>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {[
                      {
                        name: 'Chef Signature Tasting',
                        tag: 'Dietary tags · Modifiers',
                        route: 'Table NFC',
                      },
                      {
                        name: 'Artisan Wood-Fired Main',
                        tag: 'Add-ons · Prep Time Sync',
                        route: 'Direct Web',
                      },
                      {
                        name: 'House Cold Brew & Patisserie',
                        tag: 'Quick Pickup Slot',
                        route: 'QR Menu',
                      },
                      {
                        name: 'Weekend Family Platter',
                        tag: 'Direct Gateway Settlement',
                        route: 'WhatsApp Link',
                      },
                    ].map((item) => (
                      <div
                        key={item.name}
                        className="rounded-2xl border border-hairline bg-ivory/85 p-4"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-deep-mauve">
                            {item.route}
                          </span>
                          <span className="h-2 w-2 rounded-full bg-sage" />
                        </div>
                        <p className="mt-2 font-display text-sm font-semibold text-charcoal">
                          {item.name}
                        </p>
                        <p className="mt-1 text-[11px] text-muted">{item.tag}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col justify-between rounded-2xl border border-hairline bg-beige/45 p-5 md:col-span-5">
                  <div>
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4 text-deep-mauve" strokeWidth={1.8} />
                      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-deep-mauve">
                        Guest CRM Memory
                      </p>
                    </div>
                    <h3 className="mt-2 font-display text-lg font-semibold text-charcoal">
                      First-Party Guest Ownership
                    </h3>
                    <ul className="mt-4 space-y-2.5 text-xs text-charcoal/90">
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-deep-mauve" />
                        <span>Tracks order cadence &amp; seating preferences</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-deep-mauve" />
                        <span>Consent-based birthday &amp; 30/60/90-day win-back</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-deep-mauve" />
                        <span>Direct payment settlement to your bank</span>
                      </li>
                    </ul>
                  </div>

                  <div className="mt-5 flex items-center gap-2 rounded-xl bg-deep-mauve px-4 py-2.5 text-[11px] font-medium text-ivory">
                    <Sparkles className="h-3.5 w-3.5 shrink-0" />
                    <span>Zero third-party aggregator commission</span>
                  </div>
                </div>
              </div>
            ) : null}
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
