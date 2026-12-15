'use client';

import React, { useEffect } from 'react';
import { FileText, X } from 'lucide-react';
import type { LegalFolderItem } from '@/data/homepage';
import { useSmoothScroll } from '@/components/motion/SmoothScrollProvider';

interface LegalDocumentModalProps {
  folder: LegalFolderItem | null;
  onClose: () => void;
}

/**
 * Floating translucent glass document card revealed when a Legal Folder is opened.
 * Only one legal document can be expanded at a time.
 */
export function LegalDocumentModal({ folder, onClose }: LegalDocumentModalProps) {
  const { setScrollLocked } = useSmoothScroll();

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

  if (!folder) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={folder.title}
      className="fixed inset-0 z-[85] flex items-center justify-center p-4 sm:p-6"
    >
      {/* Dimmed frosted backdrop */}
      <div
        className="absolute inset-0 bg-charcoal/35 backdrop-blur-md transition-opacity duration-300"
        onClick={onClose}
      />

      {/* Floating Glass Document Card */}
      <div className="liquid-glass relative z-10 flex max-h-[86vh] w-full max-w-3xl flex-col overflow-hidden rounded-glass-xl bg-ivory/95 shadow-2xl">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-hairline px-6 py-5 sm:px-8">
          <div>
            <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-deep-mauve">
              <FileText className="h-3.5 w-3.5" strokeWidth={1.75} />
              <span>{folder.tabNumber}</span>
            </div>
            <h3 className="mt-1.5 font-display text-xl font-semibold text-charcoal sm:text-2xl">
              {folder.title}
            </h3>
            <p className="mt-0.5 text-xs text-muted">{folder.subtitle}</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={`Close ${folder.title}`}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-hairline bg-surface text-charcoal transition-colors hover:bg-charcoal hover:text-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-mauve"
          >
            <X className="h-4 w-4" strokeWidth={1.75} />
          </button>
        </div>

        {/* Scrollable Clauses */}
        <div className="flex-1 overflow-y-auto px-6 py-6 sm:px-8">
          <div className="space-y-4">
            {folder.clauses.map((clause) => (
              <div
                key={clause.heading}
                className="rounded-2xl border border-white/85 bg-surface/80 p-4 sm:p-5"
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
        <div className="flex items-center justify-between gap-3 border-t border-hairline bg-beige/35 px-6 py-4 sm:px-8">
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
    </div>
  );
}
