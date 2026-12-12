'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Compass, Cpu, Home, Nfc, Sparkles } from 'lucide-react';
import { BOTTOM_BAR_ITEMS } from '@/data/site';
import { cn } from '@/lib/cn';

const ICONS = {
  Nfc,
  Sparkles,
  Home,
  Cpu,
  Compass,
};

export function MobileBottomBar() {
  const pathname = usePathname();

  const activeIndex = BOTTOM_BAR_ITEMS.findIndex((item) =>
    item.href === '/' ? pathname === '/' : pathname.startsWith(item.href)
  );

  return (
    <nav
      aria-label="Mobile Quick Navigation"
      className="fixed inset-x-3 bottom-4 z-40 mx-auto max-w-md lg:hidden"
    >
      <div className="liquid-glass relative grid grid-cols-5 items-center rounded-full p-1.5 shadow-[0_18px_45px_-12px_rgba(56,42,50,0.22),inset_0_1px_0_rgba(255,255,255,0.85)]">
        {/* Sliding active capsule indicator */}
        {activeIndex >= 0 ? (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-1.5 top-1.5 left-1.5 rounded-full bg-plum shadow-plum-glow transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              width: 'calc((100% - 12px) / 5)',
              transform: `translateX(${activeIndex * 100}%)`,
            }}
          />
        ) : null}

        {BOTTOM_BAR_ITEMS.map((item) => {
          const Icon = ICONS[item.iconName];
          const isActive =
            item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
          const isCenter = item.href === '/';

          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive ? 'page' : undefined}
              className={cn(
                'relative z-10 flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-full px-1 py-1.5 text-center transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-plum',
                isActive ? 'text-surface' : 'text-ink/80 hover:text-plum'
              )}
            >
              <Icon
                className={cn(
                  'transition-transform duration-200',
                  isCenter ? 'h-[19px] w-[19px]' : 'h-4 w-4',
                  isActive && 'scale-105'
                )}
                strokeWidth={1.75}
              />
              <span className="max-w-full truncate text-[9.5px] font-medium tracking-tight">
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
