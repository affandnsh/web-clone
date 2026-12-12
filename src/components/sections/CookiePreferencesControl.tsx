'use client';

import React, { useEffect, useState } from 'react';
import { CheckCircle2, Shield } from 'lucide-react';
import { cn } from '@/lib/cn';

const COOKIE_KEY = 'axs_cookie_preferences_v1';

export function CookiePreferencesControl() {
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(COOKIE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as { analytics?: boolean; marketing?: boolean };
        setAnalytics(Boolean(parsed.analytics));
        setMarketing(Boolean(parsed.marketing));
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const persist = (nextAnalytics: boolean, nextMarketing: boolean) => {
    try {
      window.localStorage.setItem(
        COOKIE_KEY,
        JSON.stringify({
          essential: true,
          analytics: nextAnalytics,
          marketing: nextMarketing,
        })
      );
      setSavedNotice(true);
      window.setTimeout(() => setSavedNotice(false), 3000);
    } catch {
      // Ignore storage access errors
    }
  };

  return (
    <div className="liquid-glass-mauve rounded-glass-lg p-6 sm:p-8">
      <div className="flex items-center gap-2 text-plum">
        <Shield className="h-5 w-5" strokeWidth={1.75} />
        <p className="eyebrow text-plum">INTERACTIVE CONSENT PREFERENCES</p>
      </div>
      <h2 className="mt-2 font-display text-2xl font-semibold text-ink">
        Manage Your Cookie Settings
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        Non-essential analytics or marketing scripts are never loaded before explicit consent.
      </p>

      <div className="mt-6 space-y-4">
        <div className="flex items-center justify-between gap-4 rounded-2xl border border-white/75 bg-surface/80 p-4">
          <div>
            <p className="font-display text-sm font-semibold text-ink">Essential Cookies</p>
            <p className="mt-0.5 text-xs text-muted">
              Required for navigation stability, security, and saving your consent preference.
            </p>
          </div>
          <span className="shrink-0 rounded-full bg-plum/10 px-3 py-1 text-[11px] font-semibold text-plum">
            Always Active
          </span>
        </div>

        <div className="flex items-center justify-between gap-4 rounded-2xl border border-white/75 bg-surface/80 p-4">
          <div>
            <p className="font-display text-sm font-semibold text-ink">Analytics Cookies</p>
            <p className="mt-0.5 text-xs text-muted">
              Optional aggregated performance telemetry when enabled in future phases.
            </p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={analytics}
            onClick={() => {
              const next = !analytics;
              setAnalytics(next);
              persist(next, marketing);
            }}
            className={cn(
              'relative h-7 w-12 shrink-0 rounded-full transition-colors',
              analytics ? 'bg-plum' : 'bg-mauve/50'
            )}
          >
            <span
              className={cn(
                'block h-5 w-5 translate-y-1 rounded-full bg-surface shadow-sm transition-transform',
                analytics ? 'translate-x-6' : 'translate-x-1'
              )}
            />
          </button>
        </div>

        <div className="flex items-center justify-between gap-4 rounded-2xl border border-white/75 bg-surface/80 p-4">
          <div>
            <p className="font-display text-sm font-semibold text-ink">Marketing Cookies</p>
            <p className="mt-0.5 text-xs text-muted">
              Optional campaign measurement tags, disabled by default.
            </p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={marketing}
            onClick={() => {
              const next = !marketing;
              setMarketing(next);
              persist(analytics, next);
            }}
            className={cn(
              'relative h-7 w-12 shrink-0 rounded-full transition-colors',
              marketing ? 'bg-plum' : 'bg-mauve/50'
            )}
          >
            <span
              className={cn(
                'block h-5 w-5 translate-y-1 rounded-full bg-surface shadow-sm transition-transform',
                marketing ? 'translate-x-6' : 'translate-x-1'
              )}
            />
          </button>
        </div>
      </div>

      {savedNotice ? (
        <p className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-plum">
          <CheckCircle2 className="h-4 w-4" strokeWidth={1.75} />
          Preferences saved locally in your browser.
        </p>
      ) : null}
    </div>
  );
}
