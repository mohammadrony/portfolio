import { NextResponse } from 'next/server';
import { insertInquiry, isDatabaseConfigured } from '@/lib/db';
import { sendInquiryNotification, isMailerConfigured } from '@/lib/mailer';
import { pushLeadToTwenty, isTwentyConfigured } from '@/lib/twenty';
import {
  getClientIp,
  hashIp,
  checkRateLimit,
  verifyTurnstileToken,
} from '@/lib/security';

interface InquiryPayload {
  name?: string;
  email?: string;
  company?: string;
  details?: string;
  website?: string; // Honeypot field (must stay empty)
  turnstileToken?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as InquiryPayload;

    // Silent honeypot trap for automated bots
    if (typeof body.website === 'string' && body.website.trim().length > 0) {
      return NextResponse.json({
        ok: true,
        message: 'Message received. Thank you for reaching out.',
      });
    }

    const clientIp = getClientIp(request);
    const ipHash = hashIp(clientIp);

    // Rate limit: 5 submissions per 15 minutes per IP
    const rate = checkRateLimit(`contact:${ipHash}`, 5, 15 * 60 * 1000);
    if (!rate.allowed) {
      return NextResponse.json(
        { error: 'Too many requests. Please wait a few minutes and try again.' },
        {
          status: 429,
          headers: { 'Retry-After': String(rate.retryAfterSec) },
        }
      );
    }

    // Verify Cloudflare Turnstile token when TURNSTILE_SECRET_KEY is configured
    const turnstile = await verifyTurnstileToken(body.turnstileToken ?? '', clientIp);
    if (!turnstile.ok) {
      return NextResponse.json(
        { error: turnstile.error || 'Bot verification failed.' },
        { status: 400 }
      );
    }

    const name = (body.name ?? '').trim().slice(0, 120);
    const email = (body.email ?? '').trim().slice(0, 160);
    const company = (body.company ?? '').trim().slice(0, 120);
    const details = (body.details ?? '').trim().slice(0, 3000);

    if (!name) {
      return NextResponse.json({ error: 'Please enter your name.' }, { status: 400 });
    }
    if (!EMAIL_RE.test(email)) {
      return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 });
    }
    if (details.length < 2) {
      return NextResponse.json({ error: 'Please enter a message.' }, { status: 400 });
    }

    let savedId: number | undefined;
    if (isDatabaseConfigured()) {
      const saved = await insertInquiry({
        name,
        email,
        company,
        message: details,
        ipHash,
      });
      savedId = saved.id;
    }

    if (isTwentyConfigured()) {
      try {
        await pushLeadToTwenty({
          name,
          email,
          company,
          message: details,
        });
      } catch (err) {
        console.error('Failed to sync lead to Twenty CRM:', err);
      }
    }

    if (isMailerConfigured()) {
      try {
        await sendInquiryNotification({
          id: savedId,
          name,
          email,
          company,
          message: details,
        });
      } catch (err) {
        console.error('Failed to send contact email notification:', err);
        // If DB saved it, still return success so user does not double-submit
        if (!savedId) {
          return NextResponse.json(
            { error: 'Could not deliver message right now. Please try again shortly.' },
            { status: 502 }
          );
        }
      }
    }

    return NextResponse.json({
      ok: true,
      message: 'Message received. Thank you for reaching out.',
    });
  } catch (err) {
    console.error('Contact API error:', err);
    return NextResponse.json(
      { error: 'Could not process request. Please try again.' },
      { status: 500 }
    );
  }
}
