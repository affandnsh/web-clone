'use client';

import React, { useState } from 'react';
import { ArrowUpRight, FileText } from 'lucide-react';
import { HOMEPAGE_LEGAL_FOLDERS, type LegalFolderItem } from '@/data/homepage';
import { LegalDocumentModal } from '@/components/ui/LegalDocumentModal';
import { RevealOnScroll } from '@/components/motion/RevealOnScroll';
import { cn } from '@/lib/cn';

/**
 * Dedicated Legal Section immediately before the Footer.
 * Renders exactly TWO 3D translucent Glassmorphism Folder Cards:
 * - Folder 01: Terms & Conditions
 * - Folder 02: Privacy Policy
 * Only one legal document can be expanded at a time.
 */
export function LegalFolderSection() {
  const [activeFolder, setActiveFolder] = useState<LegalFolderItem | null>(null);

  return (
    <section
      id="legal"
      aria-label="Legal Documentation"
      className="relative pb-16 pt-6 sm:pb-24 sm:pt-10"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="mb-10 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow">TRANSPARENCY &amp; GOVERNANCE</p>
              <h2 className="editorial-h2 mt-2 text-2xl sm:text-3xl">
                Legal &amp; Service Governance
              </h2>
            </div>
            <p className="text-xs text-muted">
              Select a glass folder to read the complete terms or privacy documentation.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {HOMEPAGE_LEGAL_FOLDERS.map((folder, index) => {
              const isTerms = folder.id === 'terms';
              return (
                <button
                  key={folder.id}
                  type="button"
                  onClick={() => setActiveFolder(folder)}
                  className="group relative flex w-full flex-col rounded-glass-xl text-left transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 active:translate-y-0 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-mauve focus-visible:ring-offset-4 focus-visible:ring-offset-ivory"
                >
                  {/* 3D Folder Backplate + Rounded Folder Tab */}
                  <div className="relative flex items-end pl-5">
                    <div
                      className={cn(
                        'inline-flex items-center gap-2 rounded-t-[18px] border border-b-0 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] backdrop-blur-xl transition-all duration-300',
                        isTerms
                          ? 'border-white/75 bg-mauve/35 text-plum group-hover:bg-mauve/45'
                          : 'border-white/75 bg-beige/75 text-charcoal group-hover:bg-beige/90'
                      )}
                    >
                      <FileText className="h-3.5 w-3.5" strokeWidth={1.75} />
                      <span>{folder.tabNumber}</span>
                    </div>
                  </div>

                  {/* Layered Folder Pocket & Peeking Frosted Document Sheets */}
                  <div className="relative pt-5">
                    {/* Back frosted paper sheet */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-8 top-0 h-20 rounded-t-2xl border border-white/80 bg-ivory/80 shadow-sm transition-transform duration-300 ease-out group-hover:-translate-y-3.5 group-hover:-rotate-2"
                    />

                    {/* Middle frosted paper sheet with subtle line details */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-5 top-2 h-20 rounded-t-2xl border border-white/90 bg-surface/92 shadow-sm transition-transform duration-300 ease-out group-hover:-translate-y-2 group-hover:rotate-1"
                    >
                      <div className="flex items-center justify-between px-4 pt-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-deep-mauve">
                        <span>{folder.label}</span>
                        <span>{folder.clauses.length} Clauses</span>
                      </div>
                      <div className="mx-4 mt-2 h-1.5 w-2/3 rounded-full bg-beige/80" />
                    </div>

                    {/* Front 3D Translucent Glass Folder Cover */}
                    <div
                      className={cn(
                        'relative z-10 overflow-hidden rounded-glass-xl border p-6 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:shadow-glass-hover sm:p-8',
                        index === 0
                          ? 'liquid-glass-mauve border-white/75'
                          : 'liquid-glass border-white/80'
                      )}
                    >
                      {/* Soft diagonal specular highlight reflection */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none -right-10 -top-10 absolute h-40 w-40 rounded-full bg-white/30 blur-2xl transition-opacity duration-300 group-hover:opacity-90"
                      />

                      <div className="relative flex items-start justify-between gap-4">
                        <div>
                          <span className="inline-block rounded-full border border-white/75 bg-surface/75 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-deep-mauve">
                            {folder.label}
                          </span>
                          <h3 className="mt-4 font-display text-xl font-semibold text-charcoal sm:text-2xl">
                            {folder.title}
                          </h3>
                          <p className="mt-2 text-sm leading-relaxed text-muted">
                            {folder.description}
                          </p>
                        </div>
                      </div>

                      <div className="relative mt-7 flex items-center justify-between border-t border-white/60 pt-4 text-xs font-semibold text-plum">
                        <span>{folder.clauses.length} numbered clauses</span>
                        <span className="inline-flex items-center gap-1 transition-transform duration-200 group-hover:translate-x-1">
                          Open Folder
                          <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.85} />
                        </span>
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </RevealOnScroll>
      </div>

      <LegalDocumentModal
        folder={activeFolder}
        onClose={() => setActiveFolder(null)}
      />
    </section>
  );
}
