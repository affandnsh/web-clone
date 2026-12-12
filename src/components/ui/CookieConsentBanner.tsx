'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Cookie, X } from 'lucide-react';

const COOKIE_KEY = 'axs_cookie_preferences_v1';

export interface CookiePreferences {
  essential: true;
  analytics: boolean;
  marketing: boolean;
}

export function CookieConsentBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(COOKIE_KEY);
      if (!saved) {
        const timer = window.setTimeout(() => setVisible(true), 900);
        return () => window.clearTimeout(timer);
      }
    } catch {
      // Ignore storage restrictions
    }
  }, []);

  const savePrefs = (prefs: CookiePreferences) => {
    try {
      window.localStorage.setItem(COOKIE_KEY, JSON.stringify(prefs));
    } catch {
      // Ignore storage restrictions
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <aside
      aria-label="Cookie Preferences"
      className="fixed bottom-24 left-4 right-20 z-40 max-w-md lg:bottom-6 lg:left-6 lg:right-auto"
    >
      <div className="liquid-glass rounded-2xl p-4 shadow-glass-hover">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2">
            <Cookie className="h-4 w-4 text-plum" strokeWidth={1.75} />
            <p className="font-display text-xs font-semibold text-ink">Cookie Preferences</p>
          </div>
          <button
            type="button"
            aria-label="Dismiss cookie notice"
            onClick={() => savePrefs({ essential: true, analytics: false, marketing: false })}
            className="rounded-full p-1 text-muted hover:text-ink"
          >
            <X className="h-3.5 w-3.5" strokeWidth={1.75} />
          </button>
        </div>
        <p className="mt-1.5 text-xs leading-relaxed text-muted">
          Only essential cookies run by default. Optional analytics or marketing cookies remain off
          until consented.{' '}
          <Link href="/cookie-policy" className="underline decoration-mauve underline-offset-2 hover:text-plum">
            Manage preferences
          </Link>
          .
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => savePrefs({ essential: true, analytics: false, marketing: false })}
            className="rounded-full border border-hairline bg-surface/85 px-3 py-1.5 text-[11px] font-medium text-ink transition-colors hover:border-plum/40"
          >
            Essential Only
          </button>
          <button
            type="button"
            onClick={() => savePrefs({ essential: true, analytics: true, marketing: true })}
            className="rounded-full bg-plum px-3.5 py-1.5 text-[11px] font-medium text-surface transition-opacity hover:opacity-95"
          >
            Accept All
          </button>
        </div>
      </div>
    </aside>
  );
}
