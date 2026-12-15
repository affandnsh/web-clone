'use client';

import React, { useState } from 'react';
import {
  Activity,
  CheckCircle2,
  LayoutDashboard,
  MessageSquare,
  ShoppingBag,
  Users,
} from 'lucide-react';
import { HOMEPAGE_COPY } from '@/data/homepage';
import { RevealOnScroll } from '@/components/motion/RevealOnScroll';
import { cn } from '@/lib/cn';

const EXPERIENCE_TABS = [
  {
    id: 'dashboard',
    label: 'Centralised Dashboard',
    icon: LayoutDashboard,
    caption: 'Live operational visibility — orders, guest follow-ups, and AI automation balance in one calm view.',
  },
  {
    id: 'ordering',
    label: 'Digital Menu & Ordering',
    icon: ShoppingBag,
    caption: 'Mobile-first menu navigation with modifiers, takeaway/dine-in routing, and direct settlement.',
  },
  {
    id: 'crm',
    label: 'Customer Records & CRM',
    icon: Users,
    caption: 'Structured guest directory tracking visit cadence, preferences, and consent-based retention cohorts.',
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp Automation',
    icon: MessageSquare,
    caption: 'Automated enquiry resolution, instant menu links, reservation capture, and floor-staff handoff.',
  },
  {
    id: 'analytics',
    label: 'Analytics & Activity Logs',
    icon: Activity,
    caption: 'Transparent channel summaries, automation health logs, and usage tracking.',
  },
] as const;

export function DashboardShowcase() {
  const [activeTab, setActiveTab] = useState<(typeof EXPERIENCE_TABS)[number]['id']>('dashboard');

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

          {/* Interactive Module Switcher */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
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
                    'inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-mauve',
                    selected
                      ? 'liquid-glass-island text-ivory shadow-mauve-glow'
                      : 'liquid-glass text-charcoal/85 hover:bg-surface/90 hover:text-charcoal'
                  )}
                >
                  <Icon className="h-3.5 w-3.5" strokeWidth={1.75} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Showcase Stage */}
          <div className="liquid-glass-mauve mt-6 overflow-hidden rounded-glass-xl p-3 sm:p-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 px-2 pt-1">
              <p className="text-xs font-medium text-charcoal">{currentTab.caption}</p>
              <span className="rounded-full border border-white/75 bg-surface/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-deep-mauve">
                Managed Implementation
              </span>
            </div>

            {activeTab === 'dashboard' ? (
              <div className="relative overflow-hidden rounded-2xl border border-white/80 bg-surface/75 shadow-glass">
                <img
                  src="/axs-dashboard-preview.jpg"
                  alt="AXS Labs Restaurant Management Dashboard showing Needs Attention, Guests ratings and bookings, and AI usage and WhatsApp automation overview"
                  loading="lazy"
                  className="h-auto w-full object-cover"
                />
              </div>
            ) : null}

            {activeTab === 'ordering' ? (
              <div className="grid grid-cols-1 gap-4 rounded-2xl border border-white/75 bg-surface/80 p-5 md:grid-cols-12">
                <div className="space-y-3 md:col-span-7">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-deep-mauve">
                    Digital Menu &amp; Table QR Experience
                  </p>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {[
                      { name: 'Signature Mezze Platter', tag: 'Chef Special · Customisable', route: 'Direct Web' },
                      { name: 'Slow-Roasted Herb Chicken', tag: 'Modifiers · Spice Level', route: 'Table QR' },
                      { name: 'Artisan Cold Brew', tag: 'Quick Add-On · Pickup', route: 'Direct Web' },
                      { name: 'Seasonal Tasting Set', tag: 'Pre-Order · Dine-In', route: 'WhatsApp Link' },
                    ].map((item) => (
                      <div
                        key={item.name}
                        className="rounded-2xl border border-hairline bg-ivory/80 p-4"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-deep-mauve">
                            {item.route}
                          </span>
                          <span className="h-2 w-2 rounded-full bg-mauve" />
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
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-deep-mauve">
                      Direct Checkout Flow
                    </p>
                    <h3 className="mt-2 font-display text-lg font-semibold text-charcoal">
                      Owned Storefront Routing
                    </h3>
                    <ul className="mt-4 space-y-2.5 text-xs text-charcoal/85">
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="h-3.5 w-3.5 text-deep-mauve" />
                        <span>Direct payment settlement to restaurant gateway</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="h-3.5 w-3.5 text-deep-mauve" />
                        <span>Real-time kitchen &amp; counter queue visibility</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="h-3.5 w-3.5 text-deep-mauve" />
                        <span>Automatic sync to customer profile history</span>
                      </li>
                    </ul>
                  </div>
                  <div className="mt-5 rounded-xl bg-plum px-4 py-2.5 text-[11px] font-medium text-ivory">
                    Order status updates delivered seamlessly via WhatsApp &amp; web
                  </div>
                </div>
              </div>
            ) : null}

            {activeTab === 'crm' ? (
              <div className="grid grid-cols-1 gap-4 rounded-2xl border border-white/75 bg-surface/80 p-5 md:grid-cols-3">
                {[
                  {
                    cohort: 'New Guests',
                    status: 'Welcome Sequence',
                    description: 'First direct order or table reservation logged with consent.',
                    action: 'Second-visit invitation scheduled',
                  },
                  {
                    cohort: 'Regular Patrons',
                    status: 'Active Segment',
                    description: 'Consistent diners with recorded dish preferences and visit cadence.',
                    action: 'Seasonal menu preview access',
                  },
                  {
                    cohort: 'Inactive Contacts',
                    status: 'Win-Back Workflow',
                    description: 'Guests who have not visited within your configured threshold.',
                    action: 'Thoughtful personalised follow-up',
                  },
                ].map((card) => (
                  <div
                    key={card.cohort}
                    className="flex flex-col justify-between rounded-2xl border border-hairline bg-ivory/80 p-5"
                  >
                    <div>
                      <span className="rounded-full bg-mauve/25 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-plum">
                        {card.status}
                      </span>
                      <h3 className="mt-3 font-display text-base font-semibold text-charcoal">
                        {card.cohort}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-muted">
                        {card.description}
                      </p>
                    </div>
                    <p className="mt-4 border-t border-hairline pt-3 text-[11px] font-medium text-deep-mauve">
                      {card.action}
                    </p>
                  </div>
                ))}
              </div>
            ) : null}

            {activeTab === 'whatsapp' ? (
              <div className="rounded-2xl border border-white/75 bg-surface/80 p-5">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                  <div className="rounded-2xl border border-hairline bg-ivory/85 p-4">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-deep-mauve">
                      01 · Guest Message
                    </span>
                    <p className="mt-2 text-sm font-medium text-charcoal">
                      &ldquo;Hi, can I see your dinner menu and book a table for 4 tonight?&rdquo;
                    </p>
                  </div>
                  <div className="rounded-2xl border border-hairline bg-beige/45 p-4">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-deep-mauve">
                      02 · Automated Assistant
                    </span>
                    <p className="mt-2 text-sm leading-relaxed text-charcoal/90">
                      Shares your live mobile menu link immediately and collects preferred dining
                      time and seating notes.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-hairline bg-plum p-4 text-ivory">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-mauve">
                      03 · Staff &amp; CRM Sync
                    </span>
                    <p className="mt-2 text-sm leading-relaxed text-ivory/90">
                      Logs booking request for floor confirmation and alerts staff only when human
                      attention is required.
                    </p>
                  </div>
                </div>
              </div>
            ) : null}

            {activeTab === 'analytics' ? (
              <div className="grid grid-cols-1 gap-4 rounded-2xl border border-white/75 bg-surface/80 p-5 md:grid-cols-2">
                <div className="rounded-2xl border border-hairline bg-ivory/80 p-5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-deep-mauve">
                    System Activity &amp; Audit Logs
                  </p>
                  <div className="mt-4 space-y-2.5 text-xs">
                    {[
                      { event: 'Direct ordering webhook synced', state: 'Healthy' },
                      { event: 'WhatsApp menu assistant flow verified', state: 'Active' },
                      { event: 'CRM consent segment refreshed', state: 'Updated' },
                      { event: 'Google Business menu link checked', state: 'Verified' },
                    ].map((row) => (
                      <div
                        key={row.event}
                        className="flex items-center justify-between rounded-xl border border-hairline bg-surface px-3.5 py-2.5"
                      >
                        <span className="font-medium text-charcoal">{row.event}</span>
                        <span className="rounded-full bg-mauve/25 px-2.5 py-0.5 text-[10px] font-semibold text-plum">
                          {row.state}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col justify-between rounded-2xl border border-hairline bg-beige/45 p-5">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-deep-mauve">
                      Operational Decision Support
                    </p>
                    <h3 className="mt-2 font-display text-lg font-semibold text-charcoal">
                      Clarity Without Guesswork
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      Monitor ordering channels, guest repeat patterns, AI usage, and campaign
                      responses side by side — managed and reviewed with you over time.
                    </p>
                  </div>
                  <p className="mt-4 text-[11px] font-medium text-charcoal/80">
                    Built for restaurant owners who want clear insight without learning complex
                    software dashboards on their own.
                  </p>
                </div>
              </div>
            ) : null}
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
