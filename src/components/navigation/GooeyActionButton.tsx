'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Liquid } from 'liquid-gooey';
import { Headset, Mail, MessageCircle, Phone, X } from 'lucide-react';
import { SITE } from '@/data/site';
import { cn } from '@/lib/cn';

/**
 * Bottom-right floating gooey contact button using `liquid-gooey`.
 * Default state: Sales/Support Headset icon.
 * Expanded state: Cross (X) icon with exactly 3 gooey pop-out buttons:
 * 1. Call (+91 7003951988)
 * 2. WhatsApp (pre-filled demo message)
 * 3. Email (contact.axslabs@gmail.com)
 * Styled strictly in AXS Labs Deep Mauve (#8E4A4D) with Warm Ivory (#FAF0E6) icons.
 */
export function GooeyActionButton() {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (e: PointerEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };

    window.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none fixed bottom-3.5 right-3 z-40 sm:bottom-5 sm:right-6"
    >
      <Liquid
        blur={6}
        contrast={18}
        fill="#8E4A4D"
        shadow="0 14px 32px rgba(142, 74, 77, 0.36), inset 0 1px 0 rgba(250, 240, 230, 0.34)"
        filterPadding={30}
        className="pointer-events-none relative h-[236px] w-[108px]"
      >
        {/* 1. Call */}
        <Liquid.Item
          x={open ? -4 : -4}
          y={open ? -64 : -4}
          scale={open ? 1 : 0.72}
          transition="bouncy"
          delay={0}
          className="absolute bottom-0 right-0"
        >
          <a
            href={SITE.contact.telTeamUrl}
            aria-label={`Call AXS Labs (${SITE.contact.teamPhoneDisplay})`}
            title={`Call ${SITE.contact.teamPhoneDisplay}`}
            tabIndex={open ? 0 : -1}
            aria-hidden={!open}
            onClick={() => setOpen(false)}
            className={cn(
              'flex h-11 w-11 items-center justify-center rounded-full bg-transparent text-ivory transition-opacity duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ivory',
              open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
            )}
          >
            <Phone className="h-[18px] w-[18px]" strokeWidth={1.85} />
          </a>
        </Liquid.Item>

        {/* 2. WhatsApp */}
        <Liquid.Item
          x={open ? -26 : -4}
          y={open ? -120 : -4}
          scale={open ? 1 : 0.72}
          transition="bouncy"
          delay={35}
          className="absolute bottom-0 right-0"
        >
          <a
            href={SITE.contact.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Book a demo on WhatsApp"
            title="WhatsApp AXS Labs"
            tabIndex={open ? 0 : -1}
            aria-hidden={!open}
            onClick={() => setOpen(false)}
            className={cn(
              'flex h-11 w-11 items-center justify-center rounded-full bg-transparent text-ivory transition-opacity duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ivory',
              open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
            )}
          >
            <MessageCircle className="h-[18px] w-[18px]" strokeWidth={1.85} />
          </a>
        </Liquid.Item>

        {/* 3. Email */}
        <Liquid.Item
          x={open ? -4 : -4}
          y={open ? -176 : -4}
          scale={open ? 1 : 0.72}
          transition="bouncy"
          delay={70}
          className="absolute bottom-0 right-0"
        >
          <a
            href={SITE.contact.mailtoUrl}
            aria-label={`Email ${SITE.contact.emailPrimary}`}
            title={`Email ${SITE.contact.emailPrimary}`}
            tabIndex={open ? 0 : -1}
            aria-hidden={!open}
            onClick={() => setOpen(false)}
            className={cn(
              'flex h-11 w-11 items-center justify-center rounded-full bg-transparent text-ivory transition-opacity duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ivory',
              open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
            )}
          >
            <Mail className="h-[18px] w-[18px]" strokeWidth={1.85} />
          </a>
        </Liquid.Item>

        {/* Main Circular Trigger: Headset -> X */}
        <Liquid.Item className="absolute bottom-0 right-0 z-20">
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-label={open ? 'Close quick contact' : 'Quick contact options'}
            aria-expanded={open}
            className="pointer-events-auto relative flex h-[50px] w-[50px] items-center justify-center rounded-full bg-transparent text-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-mauve focus-visible:ring-offset-2 focus-visible:ring-offset-ivory"
          >
            <Headset
              className={cn(
                'absolute h-5 w-5 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]',
                open ? 'scale-50 rotate-90 opacity-0' : 'scale-100 rotate-0 opacity-100'
              )}
              strokeWidth={1.85}
            />
            <X
              className={cn(
                'absolute h-5 w-5 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]',
                open ? 'scale-100 rotate-0 opacity-100' : 'scale-50 -rotate-90 opacity-0'
              )}
              strokeWidth={1.95}
            />
          </button>
        </Liquid.Item>
      </Liquid>
    </div>
  );
}
