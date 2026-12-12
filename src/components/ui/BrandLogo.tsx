import React from 'react';
import { cn } from '@/lib/cn';

export function BrandLogo({
  className,
  showSubtitle = false,
}: {
  className?: string;
  showSubtitle?: boolean;
}) {
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-plum text-surface shadow-plum-glow">
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="text-surface"
        >
          <path
            d="M5 17.5L10.5 6.5L16 17.5"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M7.5 13.5H13.5"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          <circle cx="18.2" cy="7.2" r="2.1" fill="#B9A5B5" />
          <path
            d="M15.2 12.2L19 17.5"
            stroke="#B9A5B5"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-[15px] font-semibold tracking-[-0.02em] text-ink">
          AXS <span className="font-normal text-muted">Labs</span>
        </span>
        {showSubtitle ? (
          <span className="mt-0.5 text-[10px] uppercase tracking-[0.18em] text-muted">
            Digital Infrastructure
          </span>
        ) : null}
      </span>
    </span>
  );
}
