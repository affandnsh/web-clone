'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Bot, Nfc, Sparkles } from 'lucide-react';
import { BOTTOM_ECOSYSTEM_ITEMS } from '@/data/site';
import { cn } from '@/lib/cn';

const ICONS = {
  bot: Bot,
  sparkles: Sparkles,
  nfc: Nfc,
} as const;

/**
 * Fixed bottom-left unified liquid-glass capsule containing:
 * 1. AXS Lync (/axs-lync)
 * 2. AXS Studio (/axs-studio)
 * 3. AXSessories (/axsessories)
 * All three buttons live inside ONE shared translucent glass capsule.
 */
export function BottomNavigation() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="AXS Ecosystem Navigation"
      className="pointer-events-none fixed bottom-3.5 left-3 z-40 max-w-[calc(100vw-80px)] sm:bottom-5 sm:left-6 sm:max-w-none"
    >
      <div className="pointer-events-auto liquid-glass-island inline-flex items-center gap-0.5 rounded-full p-1 sm:gap-1 sm:p-1.5">
        {BOTTOM_ECOSYSTEM_ITEMS.map((item) => {
          const Icon = ICONS[item.icon];
          const isActive =
            pathname === item.href ||
            pathname === item.aliasHref ||
            pathname.startsWith(`${item.href}/`);

          return (
            <Link
              key={item.id}
              href={item.href}
              aria-current={isActive ? 'page' : undefined}
              className={cn(
                'relative flex min-h-[42px] items-center justify-center gap-1 rounded-full px-2.5 py-2 text-[10.5px] font-medium tracking-tight whitespace-nowrap transition-all duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-mauve sm:min-h-[44px] sm:gap-1.5 sm:px-4 sm:text-xs',
                isActive
                  ? 'liquid-glass-pill-active shadow-sm'
                  : 'text-charcoal/90 hover:bg-surface/75 hover:text-deep-mauve'
              )}
            >
              <Icon className="h-3.5 w-3.5 shrink-0" strokeWidth={1.85} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
