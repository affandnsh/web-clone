'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, RotateCw } from 'lucide-react';
import { cn } from '@/lib/cn';

export interface SpiralCardItem {
  eyebrow: string;
  title: string;
  description: string;
  href: string;
}

interface SpiralGallery3DProps {
  items: SpiralCardItem[];
  centerHeading?: string;
}

export function SpiralGallery3D({
  items,
  centerHeading = 'AXS ECOSYSTEM',
}: SpiralGallery3DProps) {
  const [angle, setAngle] = useState(0);
  const dragStart = useRef<{ x: number; baseAngle: number } | null>(null);

  return (
    <div
      className="relative select-none overflow-hidden rounded-glass-lg border border-white/60 bg-recessed/50 py-14 backdrop-blur-lg"
      onPointerDown={(e) => {
        dragStart.current = { x: e.clientX, baseAngle: angle };
      }}
      onPointerMove={(e) => {
        if (!dragStart.current) return;
        const delta = e.clientX - dragStart.current.x;
        setAngle(dragStart.current.baseAngle + delta * 0.35);
      }}
      onPointerUp={() => {
        dragStart.current = null;
      }}
      onPointerLeave={() => {
        dragStart.current = null;
      }}
    >
      <div className="mx-auto max-w-6xl px-4 text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-surface/80 px-3.5 py-1 text-[11px] font-medium uppercase tracking-[0.16em] text-muted">
          <RotateCw className="h-3 w-3 text-plum" strokeWidth={1.75} />
          Drag to Orbit Ecosystem
        </span>
      </div>

      {/* Centered Large Typography + Orbiting Ribbon */}
      <div
        className="relative mx-auto mt-6 flex h-[340px] max-w-5xl items-center justify-center sm:h-[380px]"
        style={{ perspective: '1100px' }}
      >
        <p
          aria-hidden="true"
          className="pointer-events-none select-none text-center font-display text-4xl font-semibold tracking-[-0.03em] text-ink/10 sm:text-6xl lg:text-7xl"
        >
          {centerHeading}
        </p>

        {items.map((item, idx) => {
          const stepAngle = (360 / items.length) * idx + angle;
          const rad = (stepAngle * Math.PI) / 180;
          const radiusX = 250;
          const radiusZ = 140;
          const x = Math.sin(rad) * radiusX;
          const z = Math.cos(rad) * radiusZ;
          const y = Math.sin(rad * 2) * 24; // gentle spiral vertical wave
          const depthFactor = (z + radiusZ) / (2 * radiusZ); // 0 back, 1 front
          const scale = 0.78 + depthFactor * 0.28;
          const opacity = 0.45 + depthFactor * 0.55;

          return (
            <div
              key={item.title}
              style={{
                transform: `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${z.toFixed(1)}px) scale(${scale.toFixed(3)})`,
                opacity: Number(opacity.toFixed(2)),
                zIndex: Math.round(depthFactor * 40),
              }}
              className="liquid-glass absolute w-[220px] cursor-grab rounded-glass p-5 active:cursor-grabbing sm:w-[250px]"
            >
              <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-plum">
                {item.eyebrow}
              </span>
              <h3 className="mt-2 font-display text-lg font-semibold text-ink">{item.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">{item.description}</p>
              <Link
                href={item.href}
                className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-plum hover:underline"
              >
                Explore <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
              </Link>
            </div>
          );
        })}
      </div>

      {/* Quick Spin Buttons for Accessibility & Mobile */}
      <div className="mt-4 flex justify-center gap-2">
        <button
          type="button"
          onClick={() => setAngle((a) => a - 360 / items.length)}
          className={cn(
            'rounded-full border border-hairline bg-surface/85 px-4 py-1.5 text-xs font-medium text-ink transition-colors hover:border-plum/40 hover:text-plum'
          )}
        >
          ← Rotate
        </button>
        <button
          type="button"
          onClick={() => setAngle((a) => a + 360 / items.length)}
          className={cn(
            'rounded-full border border-hairline bg-surface/85 px-4 py-1.5 text-xs font-medium text-ink transition-colors hover:border-plum/40 hover:text-plum'
          )}
        >
          Rotate →
        </button>
      </div>
    </div>
  );
}
