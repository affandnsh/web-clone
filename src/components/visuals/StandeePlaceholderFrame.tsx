import React from 'react';
import { Nfc, QrCode } from 'lucide-react';
import { cn } from '@/lib/cn';

interface StandeePlaceholderFrameProps {
  modelName: 'Artisan' | 'Xeno' | 'Sculpt' | string;
  aspectClass?: string;
  className?: string;
}

export function StandeePlaceholderFrame({
  modelName,
  aspectClass = 'aspect-[4/3]',
  className,
}: StandeePlaceholderFrameProps) {
  return (
    <div
      className={cn(
        'relative flex w-full flex-col items-center justify-center overflow-hidden rounded-2xl border border-white/75 bg-gradient-to-br from-surface via-recessed/70 to-mauve/25 p-6',
        aspectClass,
        className
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full ambient-orb-mauve"
      />
      {/* Architectural Standee Silhouette */}
      <div className="relative flex flex-col items-center">
        <div className="flex h-28 w-20 flex-col items-center justify-between rounded-2xl border border-white/80 bg-surface/85 p-3 shadow-glass">
          <div className="flex w-full items-center justify-between text-plum/80">
            <Nfc className="h-3.5 w-3.5" strokeWidth={1.75} />
            <span className="h-1.5 w-1.5 rounded-full bg-mauve" />
          </div>
          <QrCode className="h-9 w-9 text-plum" strokeWidth={1.5} />
          <span className="text-[8px] font-semibold uppercase tracking-[0.18em] text-muted">
            {modelName}
          </span>
        </div>
        <div className="h-2.5 w-24 rounded-full bg-plum/85 shadow-sm" />
      </div>

      <span className="mt-4 rounded-full border border-hairline bg-surface/85 px-3 py-1 text-[10px] font-medium tracking-wide text-muted">
        [Phase 2 Visual: {modelName} Standee]
      </span>
    </div>
  );
}
