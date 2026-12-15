import React from 'react';
import { cn } from '@/lib/cn';

interface BrandLogoProps {
  variant?: 'light-on-dark' | 'dark-on-light';
  className?: string;
  heightClass?: string;
  showSubtitle?: boolean;
}

/**
 * Renders the authentic AXS Labs logo asset from /public/axs-labs-logo.png.
 * Adapts tone subtly when placed on light ivory/beige surfaces vs smoked mauve glass.
 */
export function BrandLogo({
  variant = 'light-on-dark',
  className,
  heightClass = 'h-7 sm:h-8',
  showSubtitle = false,
}: BrandLogoProps) {
  return (
    <span
      data-subtitle={showSubtitle ? 'true' : undefined}
      className={cn('inline-flex items-center select-none', className)}
    >
      <img
        src="/axs-labs-logo.png"
        alt="AXS Labs — Digital Growth Partner"
        width={802}
        height={311}
        className={cn(
          'w-auto object-contain',
          heightClass,
          variant === 'dark-on-light'
            ? 'brightness-[0.38] contrast-[1.25] saturate-[0.85]'
            : 'brightness-[1.06] contrast-[1.04] drop-shadow-[0_1px_2px_rgba(41,38,43,0.35)]'
        )}
      />
    </span>
  );
}
