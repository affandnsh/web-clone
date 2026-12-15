'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Liquid } from 'liquid-gooey';
import { Calendar, Mail, MessageCircle, Phone, Plus } from 'lucide-react';
import { SITE } from '@/data/site';
import { useConsultation } from '@/components/ui/ConsultationModal';
import { cn } from '@/lib/cn';

/**
 * Bottom-right separate circular gooey-effect quick-contact control using `liquid-gooey`.
 * Styled exclusively in AXS Labs' mauve and warm ivory palette (no bright white).
 */
export function GooeyActionButton() {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { openConsultation } = useConsultation();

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
      className="pointer-events-none fixed bottom-4 right-3 z-40 sm:bottom-6 sm:right-6"
    >
      <Liquid
        blur={6}
        contrast={18}
        fill="#594958"
        shadow="0 14px 34px rgba(41, 38, 43, 0.28), inset 0 1px 0 rgba(247, 243, 239, 0.28)"
        filterPadding={32}
        className="pointer-events-none relative h-[156px] w-[156px]"
      >
        {/* 1. Consultation CTA (Left arc) */}
        <Liquid.Item
          x={open ? -84 : -4}
          y={open ? -8 : -4}
          scale={open ? 1 : 0.72}
          transition="bouncy"
          delay={0}
          className="absolute bottom-0 right-0"
        >
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              openConsultation();
            }}
            aria-label="Start a Consultation"
            title="Start a Consultation"
            tabIndex={open ? 0 : -1}
            aria-hidden={!open}
            className={cn(
              'flex h-11 w-11 items-center justify-center rounded-full bg-transparent text-ivory transition-opacity duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mauve',
              open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
            )}
          >
            <Calendar className="h-[18px] w-[18px]" strokeWidth={1.75} />
          </button>
        </Liquid.Item>

        {/* 2. WhatsApp (Diagonal arc) */}
        <Liquid.Item
          x={open ? -64 : -4}
          y={open ? -64 : -4}
          scale={open ? 1 : 0.72}
          transition="bouncy"
          delay={35}
          className="absolute bottom-0 right-0"
        >
          <a
            href={SITE.contact.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Message AXS Labs on WhatsApp"
            title="WhatsApp AXS Labs"
            tabIndex={open ? 0 : -1}
            aria-hidden={!open}
            onClick={() => setOpen(false)}
            className={cn(
              'flex h-11 w-11 items-center justify-center rounded-full bg-transparent text-ivory transition-opacity duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mauve',
              open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
            )}
          >
            <MessageCircle className="h-[18px] w-[18px]" strokeWidth={1.75} />
          </a>
        </Liquid.Item>

        {/* 3. Call / Email (Top arc) */}
        <Liquid.Item
          x={open ? -8 : -4}
          y={open ? -84 : -4}
          scale={open ? 1 : 0.72}
          transition="bouncy"
          delay={70}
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
              'flex h-11 w-11 items-center justify-center rounded-full bg-transparent text-ivory transition-opacity duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mauve',
              open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
            )}
          >
            <Phone className="h-[18px] w-[18px]" strokeWidth={1.75} />
          </a>
        </Liquid.Item>

        {/* 4. Secondary Email pop (High diagonal) */}
        <Liquid.Item
          x={open ? -40 : -4}
          y={open ? -116 : -4}
          scale={open ? 0.92 : 0.65}
          transition="bouncy"
          delay={95}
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
              'flex h-10 w-10 items-center justify-center rounded-full bg-transparent text-ivory transition-opacity duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mauve',
              open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
            )}
          >
            <Mail className="h-[16px] w-[16px]" strokeWidth={1.75} />
          </a>
        </Liquid.Item>

        {/* Main Circular Gooey Orb Trigger */}
        <Liquid.Item className="absolute bottom-0 right-0 z-20">
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-label={open ? 'Close quick contact' : 'Quick contact & consultation'}
            aria-expanded={open}
            className="pointer-events-auto flex h-[52px] w-[52px] items-center justify-center rounded-full bg-transparent text-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-mauve focus-visible:ring-offset-2 focus-visible:ring-offset-ivory"
          >
            <Plus
              className={cn(
                'h-5 w-5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]',
                open && 'rotate-45'
              )}
              strokeWidth={1.85}
            />
          </button>
        </Liquid.Item>
      </Liquid>
    </div>
  );
}
