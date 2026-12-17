'use client';

import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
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
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);
  const [activeCardIdx, setActiveCardIdx] = useState(0);
  const { setScrollLocked, reducedMotion } = useSmoothScroll();

  useEffect(() => {
    let raf1 = 0;
    let raf2 = 0;
    let timer: ReturnType<typeof setTimeout> | undefined;

    if (modalOpen) {
      setMounted(true);
      raf1 = requestAnimationFrame(() => {
        raf2 = requestAnimationFrame(() => {
          setVisible(true);
        });
      });
    } else {
      setVisible(false);
      timer = setTimeout(
        () => {
          setMounted(false);
        },
        reducedMotion ? 20 : 230
      );
    }

    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
      if (timer) clearTimeout(timer);
    };
  }, [modalOpen, reducedMotion]);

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
  const isEntering = modalOpen && visible;

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setActiveCardIdx(0);
          setModalOpen(true);
        }}
        className="group relative flex w-full flex-col rounded-glass-lg text-left transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 active:translate-y-0 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-mauve focus-visible:ring-offset-4 focus-visible:ring-offset-ivory"
      >
        {/* Realistic Folder Tab Silhouette */}
        <div className="ml-5 inline-flex items-center gap-2 rounded-t-2xl border border-b-0 border-white/75 bg-blush/40 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-deep-mauve backdrop-blur-md transition-colors group-hover:bg-blush/60">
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
            className="pointer-events-none absolute inset-x-4 top-2.5 h-16 rounded-t-2xl border border-white/85 bg-surface/92 shadow-sm transition-transform duration-300 ease-out group-hover:-translate-y-2.5 group-hover:rotate-1"
          >
            <div className="flex items-center justify-between px-4 pt-2.5 text-[10px] font-medium uppercase tracking-[0.16em] text-muted">
              <span className="truncate pr-2">{folder.cards[0]?.cardTitle}</span>
              <span className="shrink-0">
                {folder.cards.length} {folder.cards.length === 1 ? 'Document' : 'Cards'}
              </span>
            </div>
          </div>

          {/* Front Liquid Glass Folder Cover */}
          <div className="liquid-glass-mauve relative z-10 rounded-glass-lg p-6 transition-all duration-300 group-hover:shadow-glass-hover sm:p-7">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="font-display text-xl font-semibold text-charcoal sm:text-2xl">
                  {folder.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{folder.summary}</p>
              </div>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-deep-mauve text-ivory shadow-mauve-glow transition-transform duration-300 group-hover:scale-105">
                <Layers className="h-4 w-4" strokeWidth={1.75} />
              </span>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-white/60 pt-4 text-xs font-medium text-deep-mauve">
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

      {/* Floating Liquid Glass Card Modal Deck (Portaled above top & bottom bars) */}
      {mounted && typeof document !== 'undefined'
        ? createPortal(
            <div
              role="dialog"
              aria-modal="true"
              aria-label={folder.title}
              className="fixed inset-0 z-[95] flex items-center justify-center p-4 sm:p-6"
            >
              <div
                onClick={() => setModalOpen(false)}
                className={cn(
                  'absolute inset-0 bg-charcoal/40 backdrop-blur-md transition-opacity',
                  isEntering
                    ? 'duration-[220ms] ease-[cubic-bezier(0.22,1,0.36,1)] opacity-100'
                    : 'duration-[220ms] ease-in opacity-0'
                )}
              />

              <div
                className={cn(
                  'liquid-glass relative z-10 flex max-h-[86dvh] w-full max-w-3xl flex-col overflow-hidden rounded-glass-xl bg-ivory/96 shadow-2xl transition-all will-change-transform',
                  isEntering
                    ? 'duration-[320ms] ease-[cubic-bezier(0.22,1,0.36,1)] translate-y-0 scale-100 opacity-100'
                    : 'duration-[220ms] ease-in translate-y-5 scale-95 opacity-0'
                )}
              >
                {/* Modal Header */}
                <div className="flex shrink-0 items-start justify-between gap-4 border-b border-hairline px-5 py-4 sm:px-7 sm:py-5">
                  <div>
                    <p className="eyebrow">{folder.tabLabel}</p>
                    <h3 className="mt-1 font-display text-xl font-semibold text-charcoal sm:text-2xl">
                      {folder.title}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    aria-label="Close document modal"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-hairline bg-surface text-charcoal transition-colors hover:bg-deep-mauve hover:text-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-mauve"
                  >
                    <X className="h-4 w-4" strokeWidth={1.85} />
                  </button>
                </div>

                {/* Tabbed Card Selector when folder holds multiple cards */}
                {folder.cards.length > 1 ? (
                  <div className="flex shrink-0 flex-wrap gap-2 border-b border-hairline bg-beige/40 px-5 py-3 sm:px-7">
                    {folder.cards.map((card, i) => (
                      <button
                        key={card.cardTitle}
                        type="button"
                        onClick={() => setActiveCardIdx(i)}
                        className={cn(
                          'rounded-full px-3.5 py-1.5 text-xs font-medium transition-all duration-200',
                          activeCardIdx === i
                            ? 'liquid-glass-pill-active'
                            : 'border border-hairline bg-surface/85 text-charcoal/85 hover:text-deep-mauve'
                        )}
                      >
                        {card.cardTitle}
                      </button>
                    ))}
                  </div>
                ) : null}

                {/* Scrollable Clause Body with smooth 180ms tab crossfade */}
                <div
                  data-lenis-prevent
                  data-lenis-prevent-wheel
                  data-lenis-prevent-touch
                  onWheel={(e) => e.stopPropagation()}
                  onTouchMove={(e) => e.stopPropagation()}
                  style={{ WebkitOverflowScrolling: 'touch' }}
                  className="axs-drawer-scroll flex-1 min-h-0 overflow-y-auto overscroll-contain touch-pan-y px-5 py-5 sm:px-7 sm:py-6"
                >
                  <div key={activeCardIdx} className="axs-tab-switch">
                    {activeCard.subtitle ? (
                      <p className="mb-4 text-xs font-medium uppercase tracking-[0.14em] text-muted">
                        {activeCard.subtitle}
                      </p>
                    ) : null}
                    <div className="space-y-4">
                      {activeCard.clauses.map((clause, cIdx) => (
                        <div
                          key={cIdx}
                          className="rounded-2xl border border-hairline/80 bg-surface/85 p-4"
                        >
                          {clause.heading ? (
                            <h4 className="font-display text-sm font-semibold text-charcoal">
                              {clause.heading}
                            </h4>
                          ) : null}
                          <p className="mt-1 text-sm leading-relaxed text-muted">{clause.body}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Modal Footer */}
                <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-hairline bg-beige/40 px-5 py-4 sm:px-7">
                  {activeCard.footerLink ? (
                    <Link
                      href={activeCard.footerLink.href}
                      onClick={() => setModalOpen(false)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-deep-mauve underline decoration-mauve underline-offset-4 hover:opacity-80"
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
                    className="btn-primary px-5 py-2 text-xs"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>,
            document.body
          )
        : null}
    </>
  );
}
