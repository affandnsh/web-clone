import { NextRequest, NextResponse } from 'next/server';

const RATE_WINDOW_MS = 60_000;
const MAX_REQUESTS_PER_WINDOW = 5;
const rateBucket = new Map<string, { count: number; resetAt: number }>();

const ALLOWED_INTERESTS = new Set([
  'AXS Lync',
  'AXS Studio',
  'AXSessories',
  'General Enquiry',
]);

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function getClientIp(req: NextRequest) {
  const forwarded = req.headers.get('x-forwarded-for');
  if (forwarded) return forwarded.split(',')[0].trim();
  return 'unknown';
}

export async function POST(req: NextRequest) {
  try {
    const ip = getClientIp(req);
    const now = Date.now();
    const record = rateBucket.get(ip);

    if (record && now < record.resetAt) {
      if (record.count >= MAX_REQUESTS_PER_WINDOW) {
        return NextResponse.json(
          {
            ok: false,
            error: 'Too many enquiries sent briefly. Please wait a minute or reach us on WhatsApp.',
          },
          { status: 429 }
        );
      }
      record.count += 1;
    } else {
      rateBucket.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    }

    const body = (await req.json()) as Record<string, unknown>;

    // Hidden honeypot check (silently accept bots without processing)
    if (typeof body.companyWebsite === 'string' && body.companyWebsite.trim().length > 0) {
      return NextResponse.json({
        ok: true,
        message: 'Thank you. Your enquiry has been received.',
      });
    }

    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const businessName = typeof body.businessName === 'string' ? body.businessName.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
    const location = typeof body.location === 'string' ? body.location.trim() : '';
    const interestedIn =
      typeof body.interestedIn === 'string' ? body.interestedIn.trim() : 'General Enquiry';
    const message = typeof body.message === 'string' ? body.message.trim() : '';

    if (name.length < 2 || name.length > 120) {
      return NextResponse.json(
        { ok: false, error: 'Please enter your full name (at least 2 characters).' },
        { status: 400 }
      );
    }

    if (businessName.length < 2 || businessName.length > 160) {
      return NextResponse.json(
        { ok: false, error: 'Please enter your restaurant or business name.' },
        { status: 400 }
      );
    }

    if (!isValidEmail(email) || email.length > 160) {
      return NextResponse.json(
        { ok: false, error: 'Please provide a valid email address.' },
        { status: 400 }
      );
    }

    if (phone.replace(/\D/g, '').length < 8 || phone.length > 24) {
      return NextResponse.json(
        { ok: false, error: 'Please provide a valid phone or WhatsApp number.' },
        { status: 400 }
      );
    }

    if (!ALLOWED_INTERESTS.has(interestedIn)) {
      return NextResponse.json(
        { ok: false, error: 'Please select a valid solution category.' },
        { status: 400 }
      );
    }

    if (message.length < 10 || message.length > 3000) {
      return NextResponse.json(
        { ok: false, error: 'Please share a brief overview of your requirements (min 10 characters).' },
        { status: 400 }
      );
    }

    // Server-side receipt log without exposing private PII in HTTP responses
    const referenceId = `AXS-${Date.now().toString(36).toUpperCase()}`;
    console.info('[AXS Enquiry Received]', {
      referenceId,
      interestedIn,
      location: location || 'Not specified',
      receivedAt: new Date().toISOString(),
    });

    return NextResponse.json(
      {
        ok: true,
        referenceId,
        message:
          'Thank you for contacting AXS Labs. Our team has logged your enquiry and will respond shortly.',
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Unable to process your request right now. Please try again.' },
      { status: 400 }
    );
  }
}
