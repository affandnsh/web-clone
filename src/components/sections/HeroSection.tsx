'use client';

import React, { useState } from 'react';
import { ArrowRight, Cpu, Globe, MessageSquare, ShoppingBag, Users } from 'lucide-react';
import { HOMEPAGE_COPY } from '@/data/homepage';
import { useConsultation } from '@/components/ui/ConsultationModal';
import { useSmoothScroll } from '@/components/motion/SmoothScrollProvider';
import { cn } from '@/lib/cn';

const INFRA_NODES = [
  {
    id: 'storefront',
    label: 'Owned Storefront & Menu',
    sublabel: 'Web Architecture + Digital Menu',
    icon: Globe,
    status: 'Direct Channel',
    description:
      'Your restaurant website and structured mobile menu work together as the primary hub for discovery and ordering.',
  },
  {
    id: 'ordering',
    label: 'Direct Ordering Flow',
    sublabel: 'Takeaway · Delivery · Table QR',
    icon: ShoppingBag,
    status: 'Direct Settlement',
    description:
      'Orders route straight through your brand experience with settlements directed to your designated payment gateway.',
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp & AI Assistant',
    sublabel: 'Automated Enquiries & Bookings',
    icon: MessageSquare,
    status: 'Always On',
    description:
      'Instant guest responses for timings, menu questions and reservations, escalating smoothly to your staff when needed.',
  },
  {
    id: 'crm',
    label: 'CRM & Retention Memory',
    sublabel: 'Guest Cohorts & Follow-Ups',
    icon: Users,
    status: 'Connected Data',
    description:
      'Consent-based diner profiles unify across orders and enquiries to power structured retention journeys.',
  },
  {
    id: 'operations',
    label: 'POS & Operations Sync',
    sublabel: 'Workflow Integration Layer',
    icon: Cpu,
    status: 'Coordinated',
    description:
      'Designed to complement existing POS setups wherever supported so front-of-house and digital channels stay aligned.',
  },
];

export function HeroSection() {
  const [selectedNodeId, setSelectedNodeId] = useState<string>('storefront');
  const { openConsultation } = useConsultation();
  const { scrollToHash } = useSmoothScroll();

  const activeNode =
    INFRA_NODES.find((node) => node.id === selectedNodeId) ?? INFRA_NODES[0];

  return (
    <section
      id="hero"
      className="relative overflow-hidden pb-16 pt-28 sm:pb-24 sm:pt-36 lg:pb-28 lg:pt-40"
    >
      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Editorial Column */}
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-white/75 bg-surface/65 px-3.5 py-1.5 backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-deep-mauve" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-charcoal">
              {HOMEPAGE_COPY.hero.brandIdentifier}
            </span>
          </div>

          <h1 className="editorial-h1 mt-6">{HOMEPAGE_COPY.hero.headline}</h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            {HOMEPAGE_COPY.hero.supportingText}
          </p>

          <p className="mt-3 text-xs font-semibold uppercase tracking-[0.16em] text-deep-mauve">
            {HOMEPAGE_COPY.hero.secondaryLine}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => openConsultation()}
              className="btn-primary"
            >
              <span>{HOMEPAGE_COPY.hero.primaryCta}</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
            </button>

            <button
              type="button"
              onClick={() => scrollToHash('#ecosystem')}
              className="btn-secondary"
            >
              {HOMEPAGE_COPY.hero.secondaryCta}
            </button>
          </div>
        </div>

        {/* Right Connected Digital Infrastructure Diagram */}
        <div className="lg:col-span-6">
          <div className="liquid-glass-mauve relative rounded-glass-xl p-5 sm:p-7">
            {/* Subtle top bar */}
            <div className="flex items-center justify-between border-b border-white/55 pb-4">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-deep-mauve">
                  Connected Infrastructure Map
                </p>
                <p className="mt-0.5 font-display text-sm font-semibold text-charcoal">
                  Managed Restaurant Digital Architecture
                </p>
              </div>
              <span className="rounded-full border border-white/75 bg-surface/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-plum">
                Unified Ecosystem
              </span>
            </div>

            {/* Interactive Connected Nodes + SVG Spine */}
            <div className="relative mt-5 space-y-2.5">
              {/* Vertical subtle connector line */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-6 left-7 top-6 w-px bg-gradient-to-b from-deep-mauve/50 via-mauve/60 to-deep-mauve/40"
              />

              {INFRA_NODES.map((node) => {
                const Icon = node.icon;
                const active = node.id === selectedNodeId;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setSelectedNodeId(node.id)}
                    aria-pressed={active}
                    className={cn(
                      'relative z-10 flex w-full items-center justify-between gap-3 rounded-2xl border px-3.5 py-3 text-left transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-mauve',
                      active
                        ? 'border-white/90 bg-surface/95 shadow-glass'
                        : 'border-white/55 bg-surface/55 hover:bg-surface/80'
                    )}
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span
                        className={cn(
                          'flex h-8 w-8 shrink-0 items-center justify-center rounded-xl transition-colors',
                          active
                            ? 'bg-plum text-ivory'
                            : 'bg-beige/90 text-plum'
                        )}
                      >
                        <Icon className="h-4 w-4" strokeWidth={1.75} />
                      </span>
                      <div className="min-w-0">
                        <p className="truncate font-display text-xs font-semibold text-charcoal sm:text-sm">
                          {node.label}
                        </p>
                        <p className="truncate text-[11px] text-muted">{node.sublabel}</p>
                      </div>
                    </div>
                    <span
                      className={cn(
                        'shrink-0 rounded-full px-2.5 py-1 text-[10px] font-semibold tracking-wide',
                        active
                          ? 'bg-mauve/30 text-charcoal'
                          : 'bg-ivory/80 text-muted'
                      )}
                    >
                      {node.status}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Node Detail Drawer */}
            <div className="mt-4 rounded-2xl border border-white/30 bg-plum/95 px-4 py-3.5 text-ivory">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-mauve">
                  {activeNode.label}
                </span>
                <span className="text-[10px] text-ivory/75">Architect · Implement · Manage</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-ivory/90">
                {activeNode.description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
