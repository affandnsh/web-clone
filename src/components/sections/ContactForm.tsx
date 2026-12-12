'use client';

import React, { useState } from 'react';
import { CheckCircle2, Loader2, Send } from 'lucide-react';
import { cn } from '@/lib/cn';

const INTEREST_OPTIONS = [
  'AXS Lync',
  'AXS Studio',
  'AXSessories',
  'General Enquiry',
] as const;

export function ContactForm() {
  const [name, setName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [interestedIn, setInterestedIn] = useState<string>('AXS Lync');
  const [message, setMessage] = useState('');
  const [companyWebsite, setCompanyWebsite] = useState(''); // Honeypot

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');
  const [referenceId, setReferenceId] = useState('');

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
      setFeedback(data.message ?? 'Your enquiry has been received.');
      setReferenceId(data.referenceId ?? '');
      setName('');
      setBusinessName('');
      setEmail('');
      setPhone('');
      setLocation('');
      setMessage('');
    } catch {
      setStatus('error');
      setFeedback('Network error while sending your enquiry. Please try again or reach us via WhatsApp.');
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="liquid-glass-mauve rounded-glass-lg p-6 sm:p-8"
      noValidate
    >
      <div className="mb-6">
        <p className="eyebrow">PROJECT &amp; CONSULTATION ENQUIRY</p>
        <h2 className="mt-2 font-display text-2xl font-semibold text-ink">
          Share Your Requirements
        </h2>
      </div>

      {/* Honeypot Field (hidden from users and assistive tech) */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="companyWebsite">Company Website</label>
        <input
          id="companyWebsite"
          name="companyWebsite"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={companyWebsite}
          onChange={(e) => setCompanyWebsite(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="block text-xs font-semibold text-ink">
            Name <span className="text-plum">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="mt-1.5 w-full rounded-2xl border border-white/80 bg-surface/85 px-4 py-3 text-sm text-ink placeholder:text-muted/70 focus:border-plum focus:outline-none focus:ring-2 focus:ring-plum/20"
          />
        </div>

        <div>
          <label htmlFor="contact-business" className="block text-xs font-semibold text-ink">
            Business / Restaurant Name <span className="text-plum">*</span>
          </label>
          <input
            id="contact-business"
            name="businessName"
            type="text"
            required
            value={businessName}
            onChange={(e) => setBusinessName(e.target.value)}
            placeholder="e.g., Spice Courtyard / Café"
            className="mt-1.5 w-full rounded-2xl border border-white/80 bg-surface/85 px-4 py-3 text-sm text-ink placeholder:text-muted/70 focus:border-plum focus:outline-none focus:ring-2 focus:ring-plum/20"
          />
        </div>

        <div>
          <label htmlFor="contact-email" className="block text-xs font-semibold text-ink">
            Email <span className="text-plum">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@restaurant.in"
            className="mt-1.5 w-full rounded-2xl border border-white/80 bg-surface/85 px-4 py-3 text-sm text-ink placeholder:text-muted/70 focus:border-plum focus:outline-none focus:ring-2 focus:ring-plum/20"
          />
        </div>

        <div>
          <label htmlFor="contact-phone" className="block text-xs font-semibold text-ink">
            Phone Number <span className="text-plum">*</span>
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98XXX XXXXX"
            className="mt-1.5 w-full rounded-2xl border border-white/80 bg-surface/85 px-4 py-3 text-sm text-ink placeholder:text-muted/70 focus:border-plum focus:outline-none focus:ring-2 focus:ring-plum/20"
          />
        </div>

        <div>
          <label htmlFor="contact-location" className="block text-xs font-semibold text-ink">
            Location
          </label>
          <input
            id="contact-location"
            name="location"
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="e.g., Park Street, Kolkata"
            className="mt-1.5 w-full rounded-2xl border border-white/80 bg-surface/85 px-4 py-3 text-sm text-ink placeholder:text-muted/70 focus:border-plum focus:outline-none focus:ring-2 focus:ring-plum/20"
          />
        </div>

        <div>
          <label htmlFor="contact-interest" className="block text-xs font-semibold text-ink">
            Interested In
          </label>
          <select
            id="contact-interest"
            name="interestedIn"
            value={interestedIn}
            onChange={(e) => setInterestedIn(e.target.value)}
            className="mt-1.5 w-full rounded-2xl border border-white/80 bg-surface/85 px-4 py-3 text-sm text-ink focus:border-plum focus:outline-none focus:ring-2 focus:ring-plum/20"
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
        <label htmlFor="contact-message" className="block text-xs font-semibold text-ink">
          Message <span className="text-plum">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about your outlets, existing POS setup, and what you would like to build..."
          className="mt-1.5 w-full rounded-2xl border border-white/80 bg-surface/85 px-4 py-3 text-sm text-ink placeholder:text-muted/70 focus:border-plum focus:outline-none focus:ring-2 focus:ring-plum/20"
        />
      </div>

      {status === 'error' ? (
        <div
          role="alert"
          className="mt-4 rounded-2xl border border-plum/30 bg-plum/10 px-4 py-3 text-xs font-medium text-plum"
        >
          {feedback}
        </div>
      ) : null}

      {status === 'success' ? (
        <div
          role="status"
          className="mt-4 flex items-start gap-2.5 rounded-2xl border border-white/80 bg-surface/90 px-4 py-3.5 text-xs text-ink"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-plum" strokeWidth={1.75} />
          <div>
            <p className="font-semibold text-plum">{feedback}</p>
            {referenceId ? (
              <p className="mt-0.5 text-muted">Reference ID: {referenceId}</p>
            ) : null}
          </div>
        </div>
      ) : null}

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <p className="text-[11px] text-muted">
          Handled confidentially under our{' '}
          <a href="/privacy-policy" className="underline decoration-mauve underline-offset-2">
            Privacy Policy
          </a>
          .
        </p>
        <button
          type="submit"
          disabled={status === 'submitting'}
          className={cn('btn-plum', status === 'submitting' && 'opacity-75')}
        >
          {status === 'submitting' ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" strokeWidth={1.75} />
              <span>Sending...</span>
            </>
          ) : (
            <>
              <span>Submit Enquiry</span>
              <Send className="h-4 w-4" strokeWidth={1.75} />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
