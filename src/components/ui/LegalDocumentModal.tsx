'use client';

import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { FileText, X } from 'lucide-react';
import type { LegalFolderItem } from '@/data/homepage';
import { useSmoothScroll } from '@/components/motion/SmoothScrollProvider';
import { cn } from '@/lib/cn';

interface LegalDocumentModalProps {
  folder: LegalFolderItem | null;
  onClose: () => void;
}

/**
 * Floating translucent glass document card revealed when a Legal Folder is opened.
 * Portaled to document.body at z-[95] so it cleanly sits above fixed navigation bars,
 * with smooth enter (320ms) and exit (220ms) transitions.
 */
export function LegalDocumentModal({ folder, onClose }: LegalDocumentModalProps) {
  const { setScrollLocked, reducedMotion } = useSmoothScroll();
  const [renderedFolder, setRenderedFolder] = useState<LegalFolderItem | null>(folder);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let raf1 = 0;
    let raf2 = 0;
    let timer: ReturnType<typeof setTimeout> | undefined;

    if (folder) {
      setRenderedFolder(folder);
      raf1 = requestAnimationFrame(() => {
        raf2 = requestAnimationFrame(() => {
          setVisible(true);
        });
      });
    } else {
      setVisible(false);
      timer = setTimeout(
        () => {
          setRenderedFolder(null);
        },
        reducedMotion ? 20 : 230
      );
    }

    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
      if (timer) clearTimeout(timer);
    };
  }, [folder, reducedMotion]);

  useEffect(() => {
    setScrollLocked(Boolean(folder));
    return () => setScrollLocked(false);
  }, [folder, setScrollLocked]);

  useEffect(() => {
    if (!folder) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [folder, onClose]);

  if (!renderedFolder || typeof document === 'undefined') return null;

  const isEntering = Boolean(folder) && visible;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={renderedFolder.title}
      className="fixed inset-0 z-[95] flex items-center justify-center p-4 sm:p-6"
    >
      {/* Dimmed frosted backdrop */}
      <div
        onClick={onClose}
        className={cn(
          'absolute inset-0 bg-charcoal/40 backdrop-blur-md transition-opacity',
          isEntering
            ? 'duration-[220ms] ease-[cubic-bezier(0.22,1,0.36,1)] opacity-100'
            : 'duration-[220ms] ease-in opacity-0'
        )}
      />

      {/* Floating Glass Document Card */}
      <div
        className={cn(
          'liquid-glass relative z-10 flex max-h-[86dvh] w-full max-w-3xl flex-col overflow-hidden rounded-glass-xl bg-ivory/96 shadow-2xl transition-all will-change-transform',
          isEntering
            ? 'duration-[320ms] ease-[cubic-bezier(0.22,1,0.36,1)] translate-y-0 scale-100 opacity-100'
            : 'duration-[220ms] ease-in translate-y-5 scale-95 opacity-0'
        )}
      >
        {/* Header */}
        <div className="flex shrink-0 items-start justify-between gap-4 border-b border-hairline px-5 py-4 sm:px-8 sm:py-5">
          <div>
            <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-deep-mauve">
              <FileText className="h-3.5 w-3.5" strokeWidth={1.75} />
              <span>{renderedFolder.tabNumber}</span>
            </div>
            <h3 className="mt-1.5 font-display text-xl font-semibold text-charcoal sm:text-2xl">
              {renderedFolder.title}
            </h3>
            <p className="mt-0.5 text-xs text-muted">{renderedFolder.subtitle}</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={`Close ${renderedFolder.title}`}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-hairline bg-surface text-charcoal transition-colors hover:bg-deep-mauve hover:text-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-mauve"
          >
            <X className="h-4 w-4" strokeWidth={1.85} />
          </button>
        </div>

        {/* Scrollable Clauses */}
        <div
          data-lenis-prevent
          data-lenis-prevent-wheel
          data-lenis-prevent-touch
          onWheel={(e) => e.stopPropagation()}
          onTouchMove={(e) => e.stopPropagation()}
          style={{ WebkitOverflowScrolling: 'touch' }}
          className="axs-drawer-scroll flex-1 min-h-0 overflow-y-auto overscroll-contain touch-pan-y px-5 py-5 sm:px-8 sm:py-6"
        >
          <div className="space-y-4">
            {renderedFolder.clauses.map((clause) => (
              <div
                key={clause.heading}
                className="rounded-2xl border border-white/85 bg-surface/85 p-4 sm:p-5"
              >
                <h4 className="font-display text-sm font-semibold text-charcoal sm:text-base">
                  {clause.heading}
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{clause.body}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="flex shrink-0 items-center justify-between gap-3 border-t border-hairline bg-beige/40 px-5 py-4 sm:px-8">
          <span className="text-xs text-muted">AXS Labs Legal &amp; Governance</span>
          <button
            type="button"
            onClick={onClose}
            className="btn-primary px-5 py-2 text-xs"
          >
            Close Document
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}
