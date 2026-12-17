'use client';

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { CheckCircle2, Loader2, Mail, MapPin, MessageCircle, Phone, Send, X } from 'lucide-react';
import { SITE } from '@/data/site';
import { useSmoothScroll } from '@/components/motion/SmoothScrollProvider';
import { cn } from '@/lib/cn';

interface ConsultationContextValue {
  openConsultation: (presetInterest?: string) => void;
  closeConsultation: () => void;
}

const ConsultationContext = createContext<ConsultationContextValue>({
  openConsultation: () => {},
  closeConsultation: () => {},
});

export function useConsultation() {
  return useContext(ConsultationContext);
}

const INTEREST_OPTIONS = [
  'AXS Lync',
  'AXS Studio',
  'AXSessories',
  'General Enquiry',
] as const;

export function ConsultationProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [interestedIn, setInterestedIn] = useState<string>('AXS Lync');
  const [message, setMessage] = useState('');
  const [companyWebsite, setCompanyWebsite] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');
  const [referenceId, setReferenceId] = useState('');
  const { setScrollLocked } = useSmoothScroll();

  const openConsultation = useCallback((presetInterest?: string) => {
    if (presetInterest && (INTEREST_OPTIONS as readonly string[]).includes(presetInterest)) {
      setInterestedIn(presetInterest);
    }
    setStatus('idle');
    setFeedback('');
    setIsOpen(true);
  }, []);

  const closeConsultation = useCallback(() => {
    setIsOpen(false);
  }, []);

  useEffect(() => {
    setScrollLocked(isOpen);
    return () => setScrollLocked(false);
  }, [isOpen, setScrollLocked]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    setFeedback('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          businessName,
          email,
          phone,
          location,
          interestedIn,
          message,
          companyWebsite,
        }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
        message?: string;
        referenceId?: string;
      };

      if (!res.ok || !data.ok) {
        setStatus('error');
        setFeedback(data.error ?? 'Please review the required fields and try again.');
        return;
      }

      setStatus('success');
      setFeedback(
        data.message ?? 'Thank you for contacting AXS Labs. Our team will respond shortly.'
      );
      setReferenceId(data.referenceId ?? '');
      setName('');
      setBusinessName('');
      setEmail('');
      setPhone('');
      setLocation('');
      setMessage('');
    } catch {
      setStatus('error');
      setFeedback(
        'Unable to submit right now. You can reach us directly via WhatsApp or email below.'
      );
    }
  };

  return (
    <ConsultationContext.Provider value={{ openConsultation, closeConsultation }}>
      {children}

      {isOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Start a Conversation with AXS Labs"
          className="fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-6"
        >
          <div
            className="absolute inset-0 bg-charcoal/35 backdrop-blur-md transition-opacity"
            onClick={closeConsultation}
          />

          <div className="liquid-glass relative z-10 flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-glass-xl bg-ivory/95 shadow-2xl">
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-hairline px-6 py-5 sm:px-8">
              <div>
                <p className="eyebrow">AXS LABS CONSULTATION</p>
                <h2 className="mt-1 font-display text-xl font-semibold text-charcoal sm:text-2xl">
                  Let&apos;s Talk About Your Restaurant Infrastructure
                </h2>
              </div>
              <button
                type="button"
                onClick={closeConsultation}
                aria-label="Close consultation dialog"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-hairline bg-surface text-charcoal transition-colors hover:bg-charcoal hover:text-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-mauve"
              >
                <X className="h-4 w-4" strokeWidth={1.75} />
              </button>
            </div>

            {/* Scrollable Body */}
            <div
              data-lenis-prevent
              data-lenis-prevent-wheel
              data-lenis-prevent-touch
              className="axs-drawer-scroll flex-1 min-h-0 overflow-y-auto overscroll-contain touch-pan-y px-6 py-6 sm:px-8"
            >
              {/* Direct Verified Channels */}
              <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
                <a
                  href={SITE.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-2xl border border-white/80 bg-surface/85 px-4 py-3 text-left transition-all hover:-translate-y-0.5 hover:border-deep-mauve/40"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-beige text-plum">
                    <MessageCircle className="h-4 w-4" strokeWidth={1.75} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-deep-mauve">
                      WhatsApp
                    </p>
                    <p className="truncate text-xs font-medium text-charcoal">
                      {SITE.contact.teamPhoneDisplay}
                    </p>
                  </div>
                </a>

                <a
                  href={SITE.contact.telTeamUrl}
                  className="flex items-center gap-3 rounded-2xl border border-white/80 bg-surface/85 px-4 py-3 text-left transition-all hover:-translate-y-0.5 hover:border-deep-mauve/40"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-beige text-plum">
                    <Phone className="h-4 w-4" strokeWidth={1.75} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-deep-mauve">
                      Direct Call
                    </p>
                    <p className="truncate text-xs font-medium text-charcoal">
                      {SITE.contact.teamPhoneDisplay}
                    </p>
                  </div>
                </a>

                <a
                  href={SITE.contact.mailtoUrl}
                  className="flex items-center gap-3 rounded-2xl border border-white/80 bg-surface/85 px-4 py-3 text-left transition-all hover:-translate-y-0.5 hover:border-deep-mauve/40"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-beige text-plum">
                    <Mail className="h-4 w-4" strokeWidth={1.75} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-deep-mauve">
                      Email
                    </p>
                    <p className="truncate text-xs font-medium text-charcoal">
                      {SITE.contact.emailPrimary}
                    </p>
                  </div>
                </a>
              </div>

              <form onSubmit={handleSubmit} noValidate>
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="modal-company-website">Company Website</label>
                  <input
                    id="modal-company-website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={companyWebsite}
                    onChange={(e) => setCompanyWebsite(e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="modal-name" className="block text-xs font-semibold text-charcoal">
                      Name <span className="text-deep-mauve">*</span>
                    </label>
                    <input
                      id="modal-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      className="mt-1.5 w-full rounded-2xl border border-hairline bg-surface/90 px-4 py-2.5 text-sm text-charcoal placeholder:text-muted/70 focus:border-deep-mauve focus:outline-none focus:ring-2 focus:ring-mauve/30"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="modal-business"
                      className="block text-xs font-semibold text-charcoal"
                    >
                      Restaurant / Brand Name <span className="text-deep-mauve">*</span>
                    </label>
                    <input
                      id="modal-business"
                      type="text"
                      required
                      value={businessName}
                      onChange={(e) => setBusinessName(e.target.value)}
                      placeholder="Your restaurant or café"
                      className="mt-1.5 w-full rounded-2xl border border-hairline bg-surface/90 px-4 py-2.5 text-sm text-charcoal placeholder:text-muted/70 focus:border-deep-mauve focus:outline-none focus:ring-2 focus:ring-mauve/30"
                    />
                  </div>

                  <div>
                    <label htmlFor="modal-email" className="block text-xs font-semibold text-charcoal">
                      Email <span className="text-deep-mauve">*</span>
                    </label>
                    <input
                      id="modal-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@restaurant.in"
                      className="mt-1.5 w-full rounded-2xl border border-hairline bg-surface/90 px-4 py-2.5 text-sm text-charcoal placeholder:text-muted/70 focus:border-deep-mauve focus:outline-none focus:ring-2 focus:ring-mauve/30"
                    />
                  </div>

                  <div>
                    <label htmlFor="modal-phone" className="block text-xs font-semibold text-charcoal">
                      Phone / WhatsApp <span className="text-deep-mauve">*</span>
                    </label>
                    <input
                      id="modal-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXX XXXXX"
                      className="mt-1.5 w-full rounded-2xl border border-hairline bg-surface/90 px-4 py-2.5 text-sm text-charcoal placeholder:text-muted/70 focus:border-deep-mauve focus:outline-none focus:ring-2 focus:ring-mauve/30"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="modal-location"
                      className="block text-xs font-semibold text-charcoal"
                    >
                      City / Neighbourhood
                    </label>
                    <input
                      id="modal-location"
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="e.g., Park Street, Kolkata"
                      className="mt-1.5 w-full rounded-2xl border border-hairline bg-surface/90 px-4 py-2.5 text-sm text-charcoal placeholder:text-muted/70 focus:border-deep-mauve focus:outline-none focus:ring-2 focus:ring-mauve/30"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="modal-interest"
                      className="block text-xs font-semibold text-charcoal"
                    >
                      Primary Focus
                    </label>
                    <select
                      id="modal-interest"
                      value={interestedIn}
                      onChange={(e) => setInterestedIn(e.target.value)}
                      className="mt-1.5 w-full rounded-2xl border border-hairline bg-surface/90 px-4 py-2.5 text-sm text-charcoal focus:border-deep-mauve focus:outline-none focus:ring-2 focus:ring-mauve/30"
                    >
                      {INTEREST_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="modal-message"
                    className="block text-xs font-semibold text-charcoal"
                  >
                    Tell Us About Your Requirements <span className="text-deep-mauve">*</span>
                  </label>
                  <textarea
                    id="modal-message"
                    rows={3}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your outlets, current POS or ordering setup, and what you would like us to architect..."
                    className="mt-1.5 w-full rounded-2xl border border-hairline bg-surface/90 px-4 py-2.5 text-sm text-charcoal placeholder:text-muted/70 focus:border-deep-mauve focus:outline-none focus:ring-2 focus:ring-mauve/30"
                  />
                </div>

                {status === 'error' ? (
                  <div
                    role="alert"
                    className="mt-4 rounded-2xl border border-deep-mauve/35 bg-mauve/20 px-4 py-3 text-xs font-medium text-charcoal"
                  >
                    {feedback}
                  </div>
                ) : null}

                {status === 'success' ? (
                  <div
                    role="status"
                    className="mt-4 flex items-start gap-2.5 rounded-2xl border border-white/80 bg-surface px-4 py-3.5 text-xs text-charcoal"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-deep-mauve" />
                    <div>
                      <p className="font-semibold text-charcoal">{feedback}</p>
                      {referenceId ? (
                        <p className="mt-0.5 text-muted">Reference ID: {referenceId}</p>
                      ) : null}
                    </div>
                  </div>
                ) : null}

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-4">
                  <span className="inline-flex items-center gap-1.5 text-[11px] text-muted">
                    <MapPin className="h-3.5 w-3.5 text-deep-mauve" strokeWidth={1.75} />
                    {SITE.contact.address}
                  </span>
                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className={cn('btn-primary py-2.5 text-xs', status === 'submitting' && 'opacity-75')}
                  >
                    {status === 'submitting' ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Enquiry</span>
                        <Send className="h-3.5 w-3.5" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      ) : null}
    </ConsultationContext.Provider>
  );
}
