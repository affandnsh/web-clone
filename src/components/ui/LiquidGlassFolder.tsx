'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, FileText, Layers, X } from 'lucide-react';
import type { LegalFolder } from '@/data/legal';
import { useSmoothScroll } from '@/components/motion/SmoothScrollProvider';
import { cn } from '@/lib/cn';

interface LiquidGlassFolderProps {
  folder: LegalFolder;
  index?: number;
}

export function LiquidGlassFolder({ folder }: LiquidGlassFolderProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [activeCardIdx, setActiveCardIdx] = useState(0);
  const { setScrollLocked } = useSmoothScroll();

  useEffect(() => {
    setScrollLocked(modalOpen);
    return () => setScrollLocked(false);
  }, [modalOpen, setScrollLocked]);

  useEffect(() => {
    if (!modalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalOpen]);

  const activeCard = folder.cards[activeCardIdx] ?? folder.cards[0];

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setActiveCardIdx(0);
          setModalOpen(true);
        }}
        className="group relative flex w-full flex-col text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-plum focus-visible:ring-offset-4 focus-visible:ring-offset-canvas rounded-glass-lg"
      >
        {/* Realistic Folder Tab Silhouette */}
        <div className="ml-5 inline-flex items-center gap-2 rounded-t-2xl border border-b-0 border-white/70 bg-mauve/25 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-plum backdrop-blur-md transition-colors group-hover:bg-mauve/35">
          <FileText className="h-3.5 w-3.5" strokeWidth={1.75} />
          <span>{folder.tabLabel}</span>
        </div>

        {/* Folder Body with Inner Peeking Sheets */}
        <div className="relative pt-4">
          {/* Back inner frosted sheet 2 */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-7 top-1 h-16 rounded-t-2xl border border-white/80 bg-surface/80 shadow-sm transition-transform duration-300 ease-out group-hover:-translate-y-4 group-hover:-rotate-2"
          />
          {/* Middle inner frosted sheet 1 */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-4 top-2.5 h-16 rounded-t-2xl border border-white/85 bg-surface/90 shadow-sm transition-transform duration-300 ease-out group-hover:-translate-y-2.5 group-hover:rotate-1"
          >
            <div className="flex items-center justify-between px-4 pt-2.5 text-[10px] font-medium uppercase tracking-[0.16em] text-muted">
              <span>{folder.cards[0]?.cardTitle}</span>
              <span>{folder.cards.length} {folder.cards.length === 1 ? 'Document' : 'Cards'}</span>
            </div>
          </div>

          {/* Front Liquid Glass Folder Cover */}
          <div className="liquid-glass-mauve relative z-10 rounded-glass-lg p-6 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:shadow-glass-hover sm:p-7">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="font-display text-xl font-semibold text-ink sm:text-2xl">
                  {folder.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{folder.summary}</p>
              </div>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-plum text-surface shadow-plum-glow transition-transform duration-300 group-hover:scale-105">
                <Layers className="h-4 w-4" strokeWidth={1.75} />
              </span>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-white/50 pt-4 text-xs font-medium text-plum">
              <span>
                Click to inspect {folder.cards.length} translucent{' '}
                {folder.cards.length === 1 ? 'card' : 'cards'}
              </span>
              <span className="inline-flex items-center gap-1 transition-transform duration-200 group-hover:translate-x-1">
                Open Folder <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
              </span>
            </div>
          </div>
        </div>
      </button>

      {/* Floating Liquid Glass Card Modal Deck */}
      {modalOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={folder.title}
          className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6"
        >
          <div
            className="absolute inset-0 bg-ink/35 backdrop-blur-md"
            onClick={() => setModalOpen(false)}
          />

          <div className="liquid-glass relative z-10 flex max-h-[86vh] w-full max-w-3xl flex-col overflow-hidden rounded-glass-lg bg-surface/90 shadow-2xl">
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 border-b border-hairline px-6 py-5">
              <div>
                <p className="eyebrow">{folder.tabLabel}</p>
                <h3 className="mt-1 font-display text-xl font-semibold text-ink sm:text-2xl">
                  {folder.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close document modal"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-hairline bg-surface text-ink transition-colors hover:bg-plum hover:text-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-plum"
              >
                <X className="h-4 w-4" strokeWidth={1.75} />
              </button>
            </div>

            {/* Tabbed Card Selector when folder holds multiple cards */}
            {folder.cards.length > 1 ? (
              <div className="flex flex-wrap gap-2 border-b border-hairline bg-recessed/40 px-6 py-3">
                {folder.cards.map((card, i) => (
                  <button
                    key={card.cardTitle}
                    type="button"
                    onClick={() => setActiveCardIdx(i)}
                    className={cn(
                      'rounded-full px-3.5 py-1.5 text-xs font-medium transition-all',
                      activeCardIdx === i
                        ? 'bg-plum text-surface shadow-plum-glow'
                        : 'border border-hairline bg-surface/80 text-ink/80 hover:text-plum'
                    )}
                  >
                    {card.cardTitle}
                  </button>
                ))}
              </div>
            ) : null}

            {/* Scrollable Clause Body */}
            <div className="flex-1 overflow-y-auto px-6 py-6">
              {activeCard.subtitle ? (
                <p className="mb-4 text-xs font-medium uppercase tracking-[0.14em] text-muted">
                  {activeCard.subtitle}
                </p>
              ) : null}
              <div className="space-y-4">
                {activeCard.clauses.map((clause, cIdx) => (
                  <div
                    key={cIdx}
                    className="rounded-2xl border border-hairline/80 bg-surface/75 p-4"
                  >
                    {clause.heading ? (
                      <h4 className="font-display text-sm font-semibold text-ink">
                        {clause.heading}
                      </h4>
                    ) : null}
                    <p className="mt-1 text-sm leading-relaxed text-muted">{clause.body}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Modal Footer */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-hairline bg-canvas/80 px-6 py-4">
              {activeCard.footerLink ? (
                <Link
                  href={activeCard.footerLink.href}
                  onClick={() => setModalOpen(false)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-plum underline decoration-mauve underline-offset-4 hover:opacity-80"
                >
                  <span>{activeCard.footerLink.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                </Link>
              ) : (
                <span className="text-xs text-muted">Effective Date: 28.07.2026</span>
              )}
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="btn-plum px-4 py-2 text-xs"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
