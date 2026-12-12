'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Liquid } from 'liquid-gooey';
import { Mail, MessageCircle, Phone, Plus } from 'lucide-react';
import { SITE } from '@/data/site';
import { cn } from '@/lib/cn';

export function GooeyContactFab() {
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
      if (e.key === 'Escape') {
        setOpen(false);
      }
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
      className="pointer-events-none fixed bottom-24 right-4 z-50 lg:bottom-8 lg:right-8"
    >
      <Liquid
        blur={6}
        contrast={18}
        fill="#382A32"
        shadow="0 12px 30px rgba(56, 42, 50, 0.28), inset 0 1px 0 rgba(252, 249, 246, 0.22)"
        filterPadding={32}
        className="pointer-events-none relative h-[156px] w-[156px]"
      >
        {/* 1. Direct Call (Left arc) */}
        <Liquid.Item
          x={open ? -84 : -4}
          y={open ? -6 : -4}
          scale={open ? 1 : 0.72}
          transition="bouncy"
          delay={0}
          className="absolute bottom-0 right-0"
        >
          <a
            href={SITE.contact.telTeamUrl}
            aria-label={`Call Enterprise Team (${SITE.contact.teamPhoneRaw})`}
            title={`Call ${SITE.contact.teamPhoneDisplay}`}
            tabIndex={open ? 0 : -1}
            aria-hidden={!open}
            onClick={() => setOpen(false)}
            className={cn(
              'flex h-11 w-11 items-center justify-center rounded-full bg-transparent text-surface transition-opacity duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mauve',
              open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
            )}
          >
            <Phone className="h-[18px] w-[18px]" strokeWidth={1.75} />
          </a>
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
            aria-label="WhatsApp AXS Labs"
            title="WhatsApp AXS Labs"
            tabIndex={open ? 0 : -1}
            aria-hidden={!open}
            onClick={() => setOpen(false)}
            className={cn(
              'flex h-11 w-11 items-center justify-center rounded-full bg-transparent text-surface transition-opacity duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mauve',
              open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
            )}
          >
            <MessageCircle className="h-[18px] w-[18px]" strokeWidth={1.75} />
          </a>
        </Liquid.Item>

        {/* 3. Email (Top arc) */}
        <Liquid.Item
          x={open ? -6 : -4}
          y={open ? -84 : -4}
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
              'flex h-11 w-11 items-center justify-center rounded-full bg-transparent text-surface transition-opacity duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mauve',
              open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
            )}
          >
            <Mail className="h-[18px] w-[18px]" strokeWidth={1.75} />
          </a>
        </Liquid.Item>

        {/* Main + Trigger Orb */}
        <Liquid.Item className="absolute bottom-0 right-0 z-20">
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-label={open ? 'Close contact options' : 'Contact options'}
            aria-expanded={open}
            className="pointer-events-auto flex h-[52px] w-[52px] items-center justify-center rounded-full bg-transparent text-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-plum focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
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
